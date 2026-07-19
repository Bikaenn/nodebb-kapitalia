'use strict';

const db = require.main.require('./src/database');
const FictionalProvider = require('./providers/FictionalProvider');

// Alpha 0.1: fest verdrahteter Provider. v0.2+ koennte dies konfigurierbar
// machen (ACP-Setting), sobald MarketDataProvider implementiert ist.
const provider = new FictionalProvider();

async function getQuotes() {
	return provider.getQuotes();
}

async function getQuote(symbol) {
	const quotes = await getQuotes();
	return quotes.find(q => q.symbol === symbol) || null;
}

async function tick() {
	return provider.tick();
}

/**
 * Liefert die letzten `limit` Kurspunkte aus dem Sorted Set (fuer Charts).
 */
async function getHistory(symbol, limit = 50) {
	const key = `kapitalia:stock:history:${symbol}`;
	const entries = await db.getSortedSetRangeWithScores(key, -limit, -1);
	return entries.map(e => ({ price: parseFloat(e.value), timestamp: e.score }));
}

module.exports = {
	getQuotes,
	getQuote,
	tick,
	getHistory,
};
