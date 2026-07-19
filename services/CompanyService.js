'use strict';

const PlayerService = require('./PlayerService');
const Companies = require('../modules/companies');
const EventBus = require('../modules/events/EventBus');

function getAll() {
	return Companies.getAll();
}

async function getOwned(uid) {
	const player = await PlayerService.getOrCreate(uid);
	return player.companies.map(id => Companies.getById(id)).filter(Boolean);
}

/**
 * Kauft ein Unternehmen fuer `uid`. Preis kommt ausschliesslich aus der
 * serverseitigen Definition (models/Company.js), niemals vom Client.
 */
async function buy(uid, companyId) {
	const def = Companies.getById(companyId);
	if (!def) {
		return { success: false, reason: 'unknown_company' };
	}

	const alreadyOwned = await PlayerService.ownsCompany(uid, companyId);
	if (alreadyOwned) {
		return { success: false, reason: 'already_owned' };
	}

	// eslint-disable-next-line global-require
	const EconomyService = require('./EconomyService');
	const affordable = await EconomyService.canAfford(uid, def.price);
	if (!affordable) {
		return { success: false, reason: 'insufficient_funds' };
	}

	await PlayerService.addCash(uid, -def.price);
	await PlayerService.addCompany(uid, companyId);
	await EconomyService.updateLeaderboard(uid);

	EventBus.emit('company_bought', { uid, companyId, price: def.price });

	return { success: true, companyId, price: def.price };
}

module.exports = {
	getAll,
	getOwned,
	buy,
};
