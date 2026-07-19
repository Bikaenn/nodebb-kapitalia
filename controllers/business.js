'use strict';

const PlayerService = require('../services/PlayerService');
const CompanyService = require('../services/CompanyService');
const CareerService = require('../services/CareerService');
const EconomyService = require('../services/EconomyService');

const Business = {};

Business.render = async function (req, res) {
	const uid = req.uid;
	const player = await PlayerService.getOrCreate(uid);
	const stage = await CareerService.getCurrentStage(uid);
	const all = CompanyService.getAll();
	const owned = await CompanyService.getOwned(uid);
	const ownedIds = owned.map(c => c.id);
	const passiveIncome = EconomyService.getPassiveIncome(player);

	const companies = all.map(c => ({
		...c,
		owned: ownedIds.includes(c.id),
		affordable: player.cash >= c.price,
	}));

	res.render('kapitalia/business', {
		title: 'Kapitalia – Unternehmen',
		player,
		stage,
		unlocked: CareerService.hasUnlock(stage, 'companies'),
		companies,
		passiveIncome,
		breadcrumbs: [{ text: 'Kapitalia', url: '/kapitalia/dashboard' }, { text: 'Unternehmen' }],
	});
};

/**
 * POST /api/kapitalia/business/buy
 * body: { companyId }
 */
Business.buy = async function (req, res) {
	const uid = req.uid;
	const { companyId } = req.body;
	const result = await CompanyService.buy(uid, companyId);
	return res.json(result);
};

module.exports = Business;
