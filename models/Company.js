'use strict';

/**
 * Die 4 kaufbaren Unternehmen der Alpha-Version.
 * incomePerMinute wird von jobs/incomeTick.js gutgeschrieben.
 */
const COMPANY_DEFINITIONS = [
	{ id: 'kiosk', name: 'Kiosk', price: 500, incomePerMinute: 5 },
	{ id: 'cafe', name: 'Café', price: 2000, incomePerMinute: 20 },
	{ id: 'restaurant', name: 'Restaurant', price: 10000, incomePerMinute: 100 },
	{ id: 'investment_firm', name: 'Investmentfirma', price: 100000, incomePerMinute: 1000 },
];

function getById(id) {
	return COMPANY_DEFINITIONS.find(c => c.id === id) || null;
}

module.exports = {
	COMPANY_DEFINITIONS,
	getById,
};
