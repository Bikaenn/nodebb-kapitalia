'use strict';

const db = require.main.require('./src/database');
const winston = require.main.require('winston');

const Stock = require('../models/Stock');
const Mission = require('../models/Mission');

/**
 * Seedet Aktien- und Missions-Definitionen, falls noch nicht vorhanden.
 * Wird idempotent bei jedem static:app.load ausgefuehrt (billige Reads,
 * schreibt nur fehlende Keys).
 */
async function run() {
	await seedStocks();
	await seedMissions();
	await db.setObject('kapitalia:meta', { version: '0.1.0' });
}

async function seedStocks() {
	for (const def of Stock.STOCK_DEFINITIONS) {
		const key = `kapitalia:stock:${def.symbol}`;
		// eslint-disable-next-line no-await-in-loop
		const exists = await db.exists(key);
		if (!exists) {
			const stock = {
				symbol: def.symbol,
				name: def.name,
				category: def.category,
				price: def.basePrice,
				change: 0,
				updatedAt: Date.now(),
			};
			// eslint-disable-next-line no-await-in-loop
			await db.setObject(key, Stock.toHash(stock));
			// eslint-disable-next-line no-await-in-loop
			await db.sortedSetAdd(`kapitalia:stock:history:${def.symbol}`, Date.now(), stock.price);
			winston.verbose(`[plugin/kapitalia] Aktie geseedet: ${def.symbol}`);
		}
	}
}

async function seedMissions() {
	for (const def of Mission.MISSION_DEFINITIONS) {
		const key = `kapitalia:mission:def:${def.id}`;
		// eslint-disable-next-line no-await-in-loop
		const exists = await db.exists(key);
		if (!exists) {
			// eslint-disable-next-line no-await-in-loop
			await db.setObject(key, def);
			winston.verbose(`[plugin/kapitalia] Mission geseedet: ${def.id}`);
		}
	}
}

module.exports = { run };
