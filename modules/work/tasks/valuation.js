'use strict';

/**
 * Aufgabentyp "valuation": Der Spieler bekommt zwei fiktive Unternehmen mit
 * Kurs und Gewinn/Aktie praesentiert und muss das guenstiger bewertete
 * (niedrigeres KGV) auswaehlen. Alpha-Start-Aufgabe des Work-Systems.
 */

const NAMES = ['Nordwind AG', 'Silberkorn GmbH', 'Rheinmetall Solar', 'Blaufeder Logistik', 'Alpenkapital', 'Delta Systeme'];

function randomBetween(min, max) {
	return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function pick(arr) {
	return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Erzeugt eine neue Aufgabeninstanz (wird nicht persistiert, sondern
 * client-seitig im Formular gehalten und serverseitig re-validiert
 * anhand der uebermittelten Rohdaten, um Manipulation zu verhindern).
 */
function generate() {
	const names = [...NAMES].sort(() => Math.random() - 0.5).slice(0, 2);
	const companies = names.map(name => {
		const price = randomBetween(10, 300);
		const eps = randomBetween(0.5, 15);
		return {
			name,
			price,
			eps,
			pe: Math.round((price / eps) * 100) / 100,
		};
	});

	// Sicherstellen, dass die KGVs sich klar unterscheiden (kein Gleichstand).
	if (Math.abs(companies[0].pe - companies[1].pe) < 0.5) {
		companies[1].eps = Math.max(0.5, companies[1].eps + 3);
		companies[1].pe = Math.round((companies[1].price / companies[1].eps) * 100) / 100;
	}

	return {
		type: 'valuation',
		prompt: 'Welches Unternehmen ist anhand des Kurs-Gewinn-Verhältnisses (KGV) aktuell günstiger bewertet?',
		companies,
		rewardCash: 50,
		rewardXp: 15,
	};
}

/**
 * Validiert die Antwort serverseitig. `task` sind die Rohdaten, die dem
 * Client beim Generieren mitgegeben wurden (Client sendet sie unveraendert
 * zurueck); `answerIndex` ist die vom Spieler gewaehlte Firmen-Position (0/1).
 */
function validate(task, answerIndex) {
	if (!task || !Array.isArray(task.companies) || task.companies.length !== 2) {
		return { correct: false, reason: 'invalid_task' };
	}
	const idx = parseInt(answerIndex, 10);
	if (idx !== 0 && idx !== 1) {
		return { correct: false, reason: 'invalid_answer' };
	}
	const [a, b] = task.companies;
	const correctIndex = a.pe <= b.pe ? 0 : 1;
	return {
		correct: idx === correctIndex,
		correctIndex,
	};
}

module.exports = {
	generate,
	validate,
};
