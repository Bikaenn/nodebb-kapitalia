'use strict';

const valuation = require('./tasks/valuation');
// Weitere Task-Typen (accounting, market_analysis, purchase_decision, management)
// werden in v0.2+ ergaenzt, sobald die jeweilige Karrierestufe Content dafuer braucht.

/**
 * Registry: taskType -> Modul mit { generate(uid), validate(task, answer) }
 * Aktuell ist nur 'valuation' (KGV-Vergleich) implementiert (Alpha 0.1 Scope).
 */
const REGISTRY = {
	valuation,
};

function get(taskType) {
	return REGISTRY[taskType] || null;
}

function getAvailableTypes() {
	return Object.keys(REGISTRY);
}

module.exports = {
	get,
	getAvailableTypes,
};
