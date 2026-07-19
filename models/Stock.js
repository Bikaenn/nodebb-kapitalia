'use strict';

/**
 * Die 8 fiktiven Aktien der Alpha-Version.
 * basePrice = Startkurs, volatility = max. relative Aenderung pro Tick.
 */
const STOCK_DEFINITIONS = [
	{ symbol: 'TNVA', name: 'TechNova', category: 'Technologie', basePrice: 120, volatility: 0.04 },
	{ symbol: 'GRVT', name: 'GreenVolt', category: 'Energie', basePrice: 45, volatility: 0.05 },
	{ symbol: 'EURB', name: 'EuroBank', category: 'Finanzen', basePrice: 80, volatility: 0.02 },
	{ symbol: 'CLSF', name: 'CloudSoft', category: 'Technologie', basePrice: 200, volatility: 0.05 },
	{ symbol: 'ATLX', name: 'AutoLux', category: 'Industrie', basePrice: 60, volatility: 0.03 },
	{ symbol: 'HLTO', name: 'HealthOne', category: 'Gesundheit', basePrice: 95, volatility: 0.025 },
	{ symbol: 'FNAI', name: 'FinAI', category: 'Technologie', basePrice: 30, volatility: 0.06 },
	{ symbol: 'ENGX', name: 'EnergyX', category: 'Energie', basePrice: 55, volatility: 0.035 },
];

function fromHash(symbol, hash) {
	if (!hash || !Object.keys(hash).length) return null;
	return {
		symbol,
		name: hash.name,
		category: hash.category,
		price: parseFloat(hash.price),
		change: parseFloat(hash.change) || 0,
		updatedAt: parseInt(hash.updatedAt, 10) || Date.now(),
	};
}

function toHash(stock) {
	return {
		name: stock.name,
		category: stock.category,
		price: stock.price,
		change: stock.change,
		updatedAt: stock.updatedAt,
	};
}

module.exports = {
	STOCK_DEFINITIONS,
	fromHash,
	toHash,
};
