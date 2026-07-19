'use strict';

const db = require.main.require('./src/database');
const winston = require.main.require('winston');

const Missions = require('../modules/missions');
const PlayerService = require('./PlayerService');
const EventBus = require('../modules/events/EventBus');

function keyFor(uid) {
	return `kapitalia:mission:progress:${uid}`;
}

/**
 * Liefert den Fortschritt aller Missionen fuer einen Spieler, inkl.
 * Definition, aktuellem Fortschritt und Abschluss-Status.
 */
async function getProgress(uid) {
	const hash = await db.getObject(keyFor(uid));
	const progress = hash || {};
	return Missions.getAll().map((def) => {
		const raw = progress[def.id];
		let entry = { progress: 0, completed: false };
		if (raw) {
			try {
				entry = JSON.parse(raw);
			} catch (e) {
				entry = { progress: 0, completed: false };
			}
		}
		return {
			...def,
			progress: entry.progress || 0,
			completed: !!entry.completed,
			percent: Math.min(100, Math.round(((entry.progress || 0) / def.goal) * 100)),
		};
	});
}

async function saveEntry(uid, missionId, entry) {
	await db.setObjectField(keyFor(uid), missionId, JSON.stringify(entry));
}

/**
 * Wird von Event-Triggern (work_complete, stock_bought, company_bought,
 * net_worth_changed) aufgerufen. `value` ist bei kumulativen Zielen
 * (z.B. net_worth) der absolute aktuelle Wert, sonst ein Inkrement (meist 1).
 */
async function check(uid, trigger, value = 1) {
	const candidates = Missions.getByTrigger(trigger);
	if (!candidates.length) return [];

	const completedNow = [];
	for (const def of candidates) {
		// eslint-disable-next-line no-await-in-loop
		const all = await getProgress(uid);
		const current = all.find(m => m.id === def.id);
		if (!current || current.completed) continue;

		const newProgress = trigger === 'net_worth_changed' ? value : current.progress + value;

		if (newProgress >= def.goal) {
			// eslint-disable-next-line no-await-in-loop
			await saveEntry(uid, def.id, { progress: def.goal, completed: true });
			// eslint-disable-next-line no-await-in-loop
			await PlayerService.addCash(uid, def.rewardCash);
			// eslint-disable-next-line no-await-in-loop
			await PlayerService.addXp(uid, def.rewardXp);
			completedNow.push(def);
			winston.verbose(`[plugin/kapitalia] Mission abgeschlossen: uid=${uid} mission=${def.id}`);
		} else {
			// eslint-disable-next-line no-await-in-loop
			await saveEntry(uid, def.id, { progress: newProgress, completed: false });
		}
	}
	return completedNow;
}

// --- EventBus-Listener: verbinden Spielaktionen mit Missionsfortschritt ---

EventBus.on('work_complete', ({ uid }) => {
	check(uid, 'work_complete', 1).catch(err => winston.error(err.stack));
});

EventBus.on('stock_bought', ({ uid }) => {
	check(uid, 'stock_bought', 1).catch(err => winston.error(err.stack));
});

EventBus.on('company_bought', ({ uid }) => {
	check(uid, 'company_bought', 1).catch(err => winston.error(err.stack));
});

EventBus.on('net_worth_changed', ({ uid, netWorth }) => {
	check(uid, 'net_worth_changed', netWorth).catch(err => winston.error(err.stack));
});

module.exports = {
	getProgress,
	check,
};
