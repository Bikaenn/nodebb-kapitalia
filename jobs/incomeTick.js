'use strict';

const cron = require('node-cron');
const winston = require.main.require('winston');
const db = require.main.require('./src/database');
const EconomyService = require('../services/EconomyService');

let task = null;

/**
 * Wendet passives Einkommen fuer alle bekannten Spieler an. Ergaenzt den
 * Lazy-Apply-Pfad in EconomyService.applyPassiveIncome (der bei jedem
 * PlayerService.getOrCreate/Seitenaufruf greift), damit auch inaktive
 * Spieler regelmaessig aktualisiert werden (z.B. fuers Leaderboard).
 */
function start() {
	if (task) return;
	task = cron.schedule('* * * * *', async () => {
		try {
			const uids = await db.getSortedSetRange('kapitalia:players', 0, -1);
			for (const uid of uids) {
				// eslint-disable-next-line no-await-in-loop
				await EconomyService.applyPassiveIncome(uid);
				// eslint-disable-next-line no-await-in-loop
				await EconomyService.updateLeaderboard(uid);
			}
			winston.verbose(`[plugin/kapitalia] incomeTick ausgefuehrt fuer ${uids.length} Spieler`);
		} catch (err) {
			winston.error(`[plugin/kapitalia] Fehler in incomeTick: ${err.stack}`);
		}
	});
}

function stop() {
	if (task) {
		task.stop();
		task = null;
	}
}

module.exports = { start, stop };
