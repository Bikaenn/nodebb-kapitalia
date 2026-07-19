'use strict';

const LeaderboardService = require('../services/LeaderboardService');

const Ranking = {};

Ranking.render = async function (req, res) {
	const uid = req.uid;
	const top = await LeaderboardService.getTop(100);
	const myRank = await LeaderboardService.getRank(uid);

	res.render('kapitalia/ranking', {
		title: 'Kapitalia – Rangliste',
		top,
		myRank,
		myUid: uid,
		breadcrumbs: [{ text: 'Kapitalia', url: '/kapitalia/dashboard' }, { text: 'Rangliste' }],
	});
};

module.exports = Ranking;
