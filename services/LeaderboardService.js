'use strict';

const db = require.main.require('./src/database');
const user = require.main.require('./src/user');

const KEY = 'kapitalia:players';

/**
 * Liefert die Top-N Spieler (Standard 100) nach Gesamtvermoegen,
 * inkl. Username fuer die Anzeige.
 */
async function getTop(limit = 100) {
	const entries = await db.getSortedSetRevRangeWithScores(KEY, 0, limit - 1);
	const uids = entries.map(e => parseInt(e.value, 10));
	if (!uids.length) return [];

	const userData = await user.getUsersFields(uids, ['uid', 'username', 'userslug', 'picture']);
	const byUid = {};
	userData.forEach((u) => { byUid[u.uid] = u; });

	return entries.map((entry, index) => ({
		rank: index + 1,
		uid: parseInt(entry.value, 10),
		netWorth: entry.score,
		username: byUid[entry.value] ? byUid[entry.value].username : 'Unbekannt',
		userslug: byUid[entry.value] ? byUid[entry.value].userslug : '',
		picture: byUid[entry.value] ? byUid[entry.value].picture : '',
	}));
}

/**
 * Liefert den 1-basierten Rang eines einzelnen Spielers (oder null).
 */
async function getRank(uid) {
	const rank = await db.sortedSetRevRank(KEY, uid);
	return typeof rank === 'number' ? rank + 1 : null;
}

module.exports = {
	KEY,
	getTop,
	getRank,
};
