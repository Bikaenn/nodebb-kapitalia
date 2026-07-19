'use strict';

/**
 * Seed-Missionen Alpha 0.1.
 * trigger korrespondiert mit EventBus/MissionService.check(uid, trigger, payload)
 */
const MISSION_DEFINITIONS = [
	{
		id: 'first_work',
		title: 'Erste Arbeitsaufgabe lösen',
		description: 'Löse deine erste Arbeitsaufgabe in deiner Karriere.',
		trigger: 'work_complete',
		goal: 1,
		rewardCash: 200,
		rewardXp: 50,
	},
	{
		id: 'first_stock',
		title: 'Erste Aktie kaufen',
		description: 'Kaufe deine erste Aktie an der Börse.',
		trigger: 'stock_bought',
		goal: 1,
		rewardCash: 300,
		rewardXp: 75,
	},
	{
		id: 'first_company',
		title: 'Erstes Unternehmen kaufen',
		description: 'Erwirb dein erstes Unternehmen.',
		trigger: 'company_bought',
		goal: 1,
		rewardCash: 500,
		rewardXp: 100,
	},
	{
		id: 'net_worth_5000',
		title: '5.000 € Vermögen erreichen',
		description: 'Erreiche ein Gesamtvermögen von 5.000 €.',
		trigger: 'net_worth_changed',
		goal: 5000,
		rewardCash: 1000,
		rewardXp: 200,
	},
];

function getById(id) {
	return MISSION_DEFINITIONS.find(m => m.id === id) || null;
}

function getByTrigger(trigger) {
	return MISSION_DEFINITIONS.filter(m => m.trigger === trigger);
}

module.exports = {
	MISSION_DEFINITIONS,
	getById,
	getByTrigger,
};
