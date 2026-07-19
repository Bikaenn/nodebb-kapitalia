'use strict';

const StockEngine = require('../modules/stocks/StockEngine');
const PlayerService = require('./PlayerService');
const EventBus = require('../modules/events/EventBus');

async function getQuotes() {
	return StockEngine.getQuotes();
}

async function getQuote(symbol) {
	return StockEngine.getQuote(symbol);
}

async function getHistory(symbol, limit) {
	return StockEngine.getHistory(symbol, limit);
}

/**
 * Liefert das Portfolio eines Spielers (Menge + aktueller Wert je Position).
 */
async function getPortfolio(uid) {
	const player = await PlayerService.getOrCreate(uid);
	const quotes = await getQuotes();
	const priceBySymbol = {};
	quotes.forEach((q) => { priceBySymbol[q.symbol] = q; });

	return Object.keys(player.holdings || {}).map((symbol) => {
		const quantity = player.holdings[symbol];
		const quote = priceBySymbol[symbol];
		return {
			symbol,
			quantity,
			price: quote ? quote.price : 0,
			name: quote ? quote.name : symbol,
			value: quantity * (quote ? quote.price : 0),
		};
	});
}

/**
 * Kauft `quantity` Aktien von `symbol` fuer `uid`. Preis wird IMMER
 * serverseitig aus dem aktuellen Kurs bestimmt, nie vom Client uebernommen.
 */
async function buy(uid, symbol, quantity) {
	quantity = parseInt(quantity, 10);
	if (!Number.isFinite(quantity) || quantity <= 0) {
		return { success: false, reason: 'invalid_quantity' };
	}

	const quote = await getQuote(symbol);
	if (!quote) {
		return { success: false, reason: 'unknown_symbol' };
	}

	// eslint-disable-next-line global-require
	const EconomyService = require('./EconomyService');
	const cost = Math.round(quote.price * quantity * 100) / 100;
	const affordable = await EconomyService.canAfford(uid, cost);
	if (!affordable) {
		return { success: false, reason: 'insufficient_funds' };
	}

	await PlayerService.addCash(uid, -cost);
	await PlayerService.addHolding(uid, symbol, quantity);
	await EconomyService.updateLeaderboard(uid);

	EventBus.emit('stock_bought', { uid, symbol, quantity, cost });

	return { success: true, symbol, quantity, cost, price: quote.price };
}

/**
 * Verkauft `quantity` Aktien von `symbol`. Prueft Besitz serverseitig.
 */
async function sell(uid, symbol, quantity) {
	quantity = parseInt(quantity, 10);
	if (!Number.isFinite(quantity) || quantity <= 0) {
		return { success: false, reason: 'invalid_quantity' };
	}

	const player = await PlayerService.getOrCreate(uid);
	const owned = player.holdings[symbol] || 0;
	if (owned < quantity) {
		return { success: false, reason: 'insufficient_holdings' };
	}

	const quote = await getQuote(symbol);
	if (!quote) {
		return { success: false, reason: 'unknown_symbol' };
	}

	// eslint-disable-next-line global-require
	const EconomyService = require('./EconomyService');
	const proceeds = Math.round(quote.price * quantity * 100) / 100;

	await PlayerService.addHolding(uid, symbol, -quantity);
	await PlayerService.addCash(uid, proceeds);
	await EconomyService.updateLeaderboard(uid);

	return { success: true, symbol, quantity, proceeds, price: quote.price };
}

module.exports = {
	getQuotes,
	getQuote,
	getHistory,
	getPortfolio,
	buy,
	sell,
};
