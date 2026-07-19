'use strict';

const PlayerService = require('../services/PlayerService');
const StockService = require('../services/StockService');
const CareerService = require('../services/CareerService');

const Market = {};

Market.render = async function (req, res) {
	const uid = req.uid;
	const player = await PlayerService.getOrCreate(uid);
	const stage = await CareerService.getCurrentStage(uid);
	const quotes = await StockService.getQuotes();
	const portfolio = await StockService.getPortfolio(uid);

	res.render('kapitalia/market', {
		title: 'Kapitalia – Börse',
		player,
		stage,
		unlocked: CareerService.hasUnlock(stage, 'stocks'),
		quotes,
		portfolio,
		breadcrumbs: [{ text: 'Kapitalia', url: '/kapitalia/dashboard' }, { text: 'Börse' }],
	});
};

/**
 * POST /api/kapitalia/market/buy
 * body: { symbol, quantity }
 */
Market.buy = async function (req, res) {
	const uid = req.uid;
	const { symbol, quantity } = req.body;
	const result = await StockService.buy(uid, symbol, quantity);
	return res.json(result);
};

/**
 * POST /api/kapitalia/market/sell
 * body: { symbol, quantity }
 */
Market.sell = async function (req, res) {
	const uid = req.uid;
	const { symbol, quantity } = req.body;
	const result = await StockService.sell(uid, symbol, quantity);
	return res.json(result);
};

module.exports = Market;
