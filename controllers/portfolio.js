'use strict';

const PlayerService = require('../services/PlayerService');
const StockService = require('../services/StockService');
const EconomyService = require('../services/EconomyService');

const Portfolio = {};

Portfolio.render = async function (req, res) {
	const uid = req.uid;
	const player = await PlayerService.getOrCreate(uid);
	const portfolio = await StockService.getPortfolio(uid);
	const stockValue = await EconomyService.getStockValue(uid);
	const netWorth = await EconomyService.getNetWorth(uid);

	const totalCost = portfolio.reduce((sum, p) => sum + p.value, 0);

	res.render('kapitalia/portfolio', {
		title: 'Kapitalia – Portfolio',
		player,
		portfolio,
		stockValue: Math.round(stockValue * 100) / 100,
		netWorth: Math.round(netWorth * 100) / 100,
		hasHoldings: portfolio.length > 0,
		breadcrumbs: [{ text: 'Kapitalia', url: '/kapitalia/dashboard' }, { text: 'Portfolio' }],
	});
};

module.exports = Portfolio;
