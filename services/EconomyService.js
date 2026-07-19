'use strict';

const db = require.main.require('./src/database');
const PlayerService = require('./PlayerService');
const Company = require('../models/Company');
const EventBus = require('../modules/events/EventBus');

/**
 * Berechnet den Aktienwert eines Spielers (Summe holdings[symbol] * currentPrice).
 */
async function getStockValue(uid) {
	const player = await PlayerService.getOrCreate(uid);
	const symbols = Object.keys(player.holdings || {});
	if (!symbols.length) return 0;
	// eslint-disable-next-line global-require
	const StockService = require('./StockService');
	const quotes = await StockService.getQuotes();
	const priceBySymbol = {};
	quotes.forEach((q) => { priceBySymbol[q.symbol] = q.price; });
	return symbols.reduce((sum, symbol) => {
		const qty = player.holdings[symbol] || 0;
		const price = priceBySymbol[symbol] || 0;
		return sum + (qty * price);
	}, 0);
}

/**
 * Berechnet den Unternehmenswert (Kaufpreis-Summe der Alpha-Unternehmen).
 */
function getCompanyValue(player) {
	return (player.companies || []).reduce((sum, id) => {
		const def = Company.getById(id);
		return sum + (def ? def.price : 0);
	}, 0);
}

/**
 * Passive Einnahmen pro Minute aus allen besessenen Unternehmen.
 */
function getPassiveIncome(player) {
	return (player.companies || []).reduce((sum, id) => {
		const def = Company.getById(id);
		return sum + (def ? def.incomePerMinute : 0);
	}, 0);
}

/**
 * netWorth = cash + Aktienwert + Unternehmenswert
 */
async function getNetWorth(uid) {
	const player = await PlayerService.getOrCreate(uid);
	const stockValue = await getStockValue(uid);
	const companyValue = getCompanyValue(player);
	return player.cash + stockValue + companyValue;
}

/**
 * Wendet seit dem letzten Tick verstrichenes passives Einkommen an
 * (Lazy-Apply, ergaenzend zum incomeTick-Job). Verhindert, dass Spieler
 * durch langes Offline-Sein Einkommen verlieren.
 */
async function applyPassiveIncome(uid) {
	const player = await PlayerService.getOrCreate(uid);
	const now = Date.now();
	const minutesElapsed = Math.floor((now - (player.lastIncomeTick || now)) / 60000);
	if (minutesElapsed <= 0) {
		return player;
	}
	const incomePerMinute = getPassiveIncome(player);
	if (incomePerMinute > 0) {
		await PlayerService.addCash(uid, incomePerMinute * minutesElapsed);
	}
	player.lastIncomeTick = now;
	await PlayerService.save(player);
	return PlayerService.getOrCreate(uid);
}

/**
 * Aktualisiert den Rangwert des Spielers im Leaderboard-Sorted-Set.
 * Sollte nach jeder Vermoegensaenderung aufgerufen werden.
 */
async function updateLeaderboard(uid) {
	const netWorth = await getNetWorth(uid);
	await db.sortedSetAdd('kapitalia:players', netWorth, uid);
	EventBus.emit('net_worth_changed', { uid, netWorth });
	return netWorth;
}

/**
 * Prueft, ob ein Spieler eine Ausgabe in Hoehe von `amount` taetigen kann.
 * Zentrale Stelle fuer Transaktionsvalidierung (nie clientseitig vertrauen).
 */
async function canAfford(uid, amount) {
	if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
		return false;
	}
	const player = await PlayerService.getOrCreate(uid);
	return player.cash >= amount;
}

module.exports = {
	getStockValue,
	getCompanyValue,
	getPassiveIncome,
	getNetWorth,
	applyPassiveIncome,
	updateLeaderboard,
	canAfford,
};
