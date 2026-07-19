'use strict';

const taskRegistry = require('./taskRegistry');
const careerStages = require('../career/careerStages');

/**
 * Erzeugt eine zufaellige, zur Karrierestufe passende Aufgabe.
 * Alpha 0.1: nur 'valuation' implementiert, daher faellt die Auswahl
 * immer darauf zurueck, sobald die Stufe den Typ freigeschaltet hat.
 */
function generateTask(uid, careerId) {
	const stage = careerStages.getStage(careerId);
	const availableTypes = stage.taskTypes.filter(t => taskRegistry.getAvailableTypes().includes(t));
	const types = availableTypes.length ? availableTypes : taskRegistry.getAvailableTypes();
	const type = types[Math.floor(Math.random() * types.length)];
	const engine = taskRegistry.get(type);
	if (!engine) {
		return null;
	}
	return engine.generate(uid);
}

/**
 * Validiert eine eingereichte Antwort serverseitig gegen die Rohdaten der
 * Aufgabe (der Client kann Belohnungen/Ergebnis nicht selbst bestimmen).
 */
function validateAnswer(task, answer) {
	const engine = taskRegistry.get(task && task.type);
	if (!engine) {
		return { correct: false, reason: 'unknown_task_type' };
	}
	return engine.validate(task, answer);
}

module.exports = {
	generateTask,
	validateAnswer,
};
