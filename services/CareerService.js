'use strict';

const PlayerService = require('./PlayerService');
const careerStages = require('../modules/career/careerStages');

function getAllStages() {
	return careerStages.STAGES;
}

async function getCurrentStage(uid) {
	const player = await PlayerService.getOrCreate(uid);
	return careerStages.getStage(player.career);
}

function hasUnlock(stage, unlock) {
	return stage.unlocks.includes(unlock);
}

/**
 * Prueft nach einer Vermoegens-/Level-Aenderung, ob eine Beforderung
 * ansteht, und wendet sie ggf. an. Gibt { promoted, stage } zurueck.
 */
async function checkAndApplyPromotion(uid) {
	const player = await PlayerService.getOrCreate(uid);
	// eslint-disable-next-line global-require
	const EconomyService = require('./EconomyService');
	const netWorth = await EconomyService.getNetWorth(uid);

	const next = careerStages.checkPromotion(player.career, player.level, netWorth);
	if (next) {
		await PlayerService.setCareer(uid, next.id);
		return { promoted: true, stage: next };
	}
	return { promoted: false, stage: careerStages.getStage(player.career) };
}

module.exports = {
	getAllStages,
	getCurrentStage,
	hasUnlock,
	checkAndApplyPromotion,
};
