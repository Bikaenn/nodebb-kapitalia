'use strict';

const db = require.main.require('./src/database');
const Stock = require('../../../models/Stock');

/**
 * Provider-Interface (siehe MarketDataProvider.js fuer den v0.2-Stub):
 *   async getQuotes() -> Stock[]
 *   async tick()       -> Stock[] (nach Preisaktualisierung)
 *
 * FictionalProvider simuliert Kursbewegungen per Random Walk, begrenzt
 * durch die je Aktie definierte volatility. Wird periodisch von
 * jobs/stockTick.js aufgerufen.
 */
class FictionalProvider {
	async getQuotes() {
		const quotes = [];
		for (const def of Stock.STOCK_DEFINITIONS) {
			// eslint-disable-next-line no-await-in-loop
			const hash = await db.getObject(`kapitalia:stock:${def.symbol}`);
			const stock = Stock.fromHash(def.symbol, hash);
			quotes.push(stock || {
				symbol: def.symbol,
				name: def.name,
				category: def.category,
				price: def.basePrice,
				change: 0,
				updatedAt: Date.now(),
			});
		}
		return quotes;
	}

	async tick() {
		const updated = [];
		for (const def of Stock.STOCK_DEFINITIONS) {
			const key = `kapitalia:stock:${def.symbol}`;
			// eslint-disable-next-line no-await-in-loop
			const hash = await db.getObject(key);
			const current = Stock.fromHash(def.symbol, hash) || {
				symbol: def.symbol,
				name: def.name,
				category: def.category,
				price: def.basePrice,
			};

			const delta = (Math.random() * 2 - 1) * def.volatility;
			const newPrice = Math.max(0.5, Math.round(current.price * (1 + delta) * 100) / 100);
			const changePercent = Math.round(((newPrice - current.price) / current.price) * 10000) / 100;

			const next = {
				symbol: def.symbol,
				name: def.name,
				category: def.category,
				price: newPrice,
				change: changePercent,
				updatedAt: Date.now(),
			};

			// eslint-disable-next-line no-await-in-loop
			await db.setObject(key, Stock.toHash(next));
			// eslint-disable-next-line no-await-in-loop
			await db.sortedSetAdd(`kapitalia:stock:history:${def.symbol}`, next.updatedAt, newPrice);

			updated.push(next);
		}
		return updated;
	}
}

module.exports = FictionalProvider;
