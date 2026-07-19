'use strict';

/**
 * Karrierestufen. Reihenfolge = Aufstiegsreihenfolge.
 * taskTypes = in dieser Stufe verfuegbare Arbeitsaufgaben-Typen (WorkEngine).
 */
const STAGES = [
	{
		id: 'employee',
		label: 'Angestellter',
		minLevel: 1,
		minNetWorth: 0,
		taskTypes: ['valuation'],
		unlocks: ['work'],
	},
	{
		id: 'self_employed',
		label: 'Selbstständig',
		minLevel: 5,
		minNetWorth: 2000,
		taskTypes: ['valuation', 'accounting'],
		unlocks: ['work', 'stocks'],
	},
	{
		id: 'entrepreneur',
		label: 'Unternehmer',
		minLevel: 10,
		minNetWorth: 10000,
		taskTypes: ['valuation', 'accounting', 'purchase_decision'],
		unlocks: ['work', 'stocks', 'companies'],
	},
	{
		id: 'investor',
		label: 'Investor',
		minLevel: 20,
		minNetWorth: 50000,
		taskTypes: ['valuation', 'accounting', 'purchase_decision', 'market_analysis'],
		unlocks: ['work', 'stocks', 'companies', 'advanced_market'],
	},
	{
		id: 'financial_mogul',
		label: 'Finanzmogul',
		minLevel: 35,
		minNetWorth: 250000,
		taskTypes: ['valuation', 'accounting', 'purchase_decision', 'market_analysis', 'management'],
		unlocks: ['work', 'stocks', 'companies', 'advanced_market', 'leaderboard_top'],
	},
];

function getStage(id) {
	return STAGES.find(s => s.id === id) || STAGES[0];
}

function getStageIndex(id) {
	return STAGES.findIndex(s => s.id === id);
}

/**
 * Prueft, ob ein Spieler (level, netWorth) fuer die naechste Stufe qualifiziert ist.
 * Gibt die naechste Stage zurueck oder null, wenn keine Aufstiegsstufe erreicht wurde.
 */
function checkPromotion(currentCareerId, level, netWorth) {
	const currentIndex = getStageIndex(currentCareerId);
	const next = STAGES[currentIndex + 1];
	if (next && level >= next.minLevel && netWorth >= next.minNetWorth) {
		return next;
	}
	return null;
}

module.exports = {
	STAGES,
	getStage,
	getStageIndex,
	checkPromotion,
};
