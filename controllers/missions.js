'use strict';

const PlayerService = require('../services/PlayerService');
const MissionService = require('../services/MissionService');

const Missions = {};

Missions.render = async function (req, res) {
	const uid = req.uid;
	const player = await PlayerService.getOrCreate(uid);
	const missions = await MissionService.getProgress(uid);

	res.render('kapitalia/missions', {
		title: 'Kapitalia – Missionen',
		player,
		missions,
		completedCount: missions.filter(m => m.completed).length,
		totalCount: missions.length,
		breadcrumbs: [{ text: 'Kapitalia', url: '/kapitalia/dashboard' }, { text: 'Missionen' }],
	});
};

module.exports = Missions;
