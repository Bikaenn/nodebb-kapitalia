'use strict';

const DEFAULT_CAREER = 'employee';

/**
 * Liefert die Default-Werte fuer einen neu erstellten Spieler.
 * @param {number} uid
 */
function createDefault(uid) {
	return {
		uid,
		cash: 1000,
		level: 1,
		xp: 0,
		career: DEFAULT_CAREER,
		skillPoints: 0,
		companies: [], // Array von Company-IDs (Alpha: keine Mehrfach-Instanzen)
		holdings: {}, // { [symbol]: quantity }
		lastIncomeTick: Date.now(),
		createdAt: Date.now(),
	};
}

/**
 * Wandelt einen rohen NodeBB-DB-Hash (Strings) in ein Player-Objekt mit
 * korrekten Typen um. NodeBB speichert Hash-Felder als Strings.
 */
function fromHash(uid, hash) {
	if (!hash || !Object.keys(hash).length) {
		return createDefault(uid);
	}
	return {
		uid: parseInt(uid, 10),
		cash: parseFloat(hash.cash) || 0,
		level: parseInt(hash.level, 10) || 1,
		xp: parseInt(hash.xp, 10) || 0,
		career: hash.career || DEFAULT_CAREER,
		skillPoints: parseInt(hash.skillPoints, 10) || 0,
		companies: safeParseArray(hash.companies),
		holdings: safeParseObject(hash.holdings),
		lastIncomeTick: parseInt(hash.lastIncomeTick, 10) || Date.now(),
		createdAt: parseInt(hash.createdAt, 10) || Date.now(),
	};
}

/**
 * Wandelt ein Player-Objekt in ein DB-taugliches Hash-Objekt um
 * (Arrays/Objekte werden serialisiert, da NodeBB-Hashes nur Skalare speichern).
 */
function toHash(player) {
	return {
		cash: player.cash,
		level: player.level,
		xp: player.xp,
		career: player.career,
		skillPoints: player.skillPoints,
		companies: JSON.stringify(player.companies || []),
		holdings: JSON.stringify(player.holdings || {}),
		lastIncomeTick: player.lastIncomeTick,
		createdAt: player.createdAt,
	};
}

function safeParseArray(value) {
	if (Array.isArray(value)) return value;
	try {
		const parsed = JSON.parse(value);
		return Array.isArray(parsed) ? parsed : [];
	} catch (e) {
		return [];
	}
}

function safeParseObject(value) {
	if (value && typeof value === 'object' && !Array.isArray(value)) return value;
	try {
		const parsed = JSON.parse(value);
		return parsed && typeof parsed === 'object' ? parsed : {};
	} catch (e) {
		return {};
	}
}

module.exports = {
	createDefault,
	fromHash,
	toHash,
};
