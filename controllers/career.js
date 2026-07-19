'use strict';

const PlayerService = require('../services/PlayerService');
const CareerService = require('../services/CareerService');
const WorkEngine = require('../modules/work/WorkEngine');
const EventBus = require('../modules/events/EventBus');

const Career = {};

// Sehr einfaches In-Memory Rate-Limiting fuer Work-Submit (max. 1 / 10s pro uid).
// Fuer Multi-Instance-Betrieb koennte dies spaeter auf einen DB-Key umgestellt werden.
const lastSubmitAt = new Map();
const RATE_LIMIT_MS = 10 * 1000;

Career.render = async function (req, res) {
	const uid = req.uid;
	const player = await PlayerService.getOrCreate(uid);
	const stage = await CareerService.getCurrentStage(uid);
	const allStages = CareerService.getAllStages();

	const task = WorkEngine.generateTask(uid, player.career);

	res.render('kapitalia/career', {
		title: 'Kapitalia – Karriere',
		player,
		stage,
		allStages,
		task,
		taskJson: JSON.stringify(task),
		breadcrumbs: [{ text: 'Kapitalia', url: '/kapitalia/dashboard' }, { text: 'Karriere' }],
	});
};

/**
 * POST /api/kapitalia/work/submit
 * body: { task: <vom Client unveraendert zurueckgesendete Aufgaben-Rohdaten>, answer }
 */
Career.submitWork = async function (req, res) {
	const uid = req.uid;

	const now = Date.now();
	const last = lastSubmitAt.get(uid) || 0;
	if (now - last < RATE_LIMIT_MS) {
		return res.status(429).json({ success: false, reason: 'rate_limited' });
	}
	lastSubmitAt.set(uid, now);

	const { task, answer } = req.body;
	const result = WorkEngine.validateAnswer(task, answer);

	if (!result.correct) {
		return res.json({ success: true, correct: false, result });
	}

	const rewardCash = (task && task.rewardCash) || 0;
	const rewardXp = (task && task.rewardXp) || 0;

	await PlayerService.addCash(uid, rewardCash);
	const xpResult = await PlayerService.addXp(uid, rewardXp);

	EventBus.emit('work_complete', { uid });

	return res.json({
		success: true,
		correct: true,
		rewardCash,
		rewardXp,
		leveledUp: xpResult.leveledUp,
		newLevel: xpResult.player.level,
	});
};

module.exports = Career;
