'use strict';

const PlayerService = require('../services/PlayerService');
const EconomyService = require('../services/EconomyService');
const CareerService = require('../services/CareerService');
const MissionService = require('../services/MissionService');
const LeaderboardService = require('../services/LeaderboardService');

const Dashboard = {};

Dashboard.render = async function (req, res) {
	const uid = req.uid;

	await EconomyService.applyPassiveIncome(uid);
	const player = await PlayerService.getOrCreate(uid);
	const netWorth = await EconomyService.getNetWorth(uid);
	await EconomyService.updateLeaderboard(uid);

	const stage = await CareerService.getCurrentStage(uid);
	const promotion = await CareerService.checkAndApplyPromotion(uid);
	const missions = (await MissionService.getProgress(uid)).filter(m => !m.completed).slice(0, 3);
	const rank = await LeaderboardService.getRank(uid);

	const xpForNextLevel = player.level * 100;

	res.render('kapitalia/dashboard', {
		title: 'Kapitalia – Dashboard',
		player,
		netWorth: Math.round(netWorth * 100) / 100,
		stage: promotion.stage,
		promoted: promotion.promoted,
		missions,
		rank,
		xpForNextLevel,
		xpPercent: Math.min(100, Math.round((player.xp / xpForNextLevel) * 100)),
		breadcrumbs: [{ text: 'Kapitalia' }, { text: 'Dashboard' }],
	});
};

module.exports = Dashboard;
