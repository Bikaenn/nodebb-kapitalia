'use strict';

const db = require.main.require('./src/database');
const Player = require('../models/Player');

const XP_PER_LEVEL = 100; // simple linear curve fuer Alpha 0.1

function keyFor(uid) {
	return `kapitalia:player:${uid}`;
}

/**
 * Laedt den Spieler oder legt ihn mit Default-Werten neu an.
 * Wendet dabei KEINE passive Einkommensberechnung an
 * (siehe EconomyService.applyPassiveIncome fuer den Lazy-Apply-Pfad).
 */
async function getOrCreate(uid) {
	uid = parseInt(uid, 10);
	const hash = await db.getObject(keyFor(uid));
	if (hash && Object.keys(hash).length) {
		return Player.fromHash(uid, hash);
	}
	const player = Player.createDefault(uid);
	await save(player);
	await db.sortedSetAdd('kapitalia:players', player.cash, uid);
	return player;
}

async function save(player) {
	await db.setObject(keyFor(player.uid), Player.toHash(player));
	return player;
}

/**
 * Vergibt XP und fuehrt bei Ueberschreiten der Schwelle einen Level-Up
 * (inkl. Skillpunkt) durch. Gibt { player, leveledUp, levelsGained } zurueck.
 */
async function addXp(uid, amount) {
	const player = await getOrCreate(uid);
	player.xp += amount;

	let levelsGained = 0;
	while (player.xp >= player.level * XP_PER_LEVEL) {
		player.xp -= player.level * XP_PER_LEVEL;
		player.level += 1;
		player.skillPoints += 1;
		levelsGained += 1;
	}

	await save(player);
	return { player, leveledUp: levelsGained > 0, levelsGained };
}

async function addCash(uid, amount) {
	const player = await getOrCreate(uid);
	player.cash = Math.max(0, player.cash + amount);
	await save(player);
	return player;
}

async function setCareer(uid, careerId) {
	const player = await getOrCreate(uid);
	player.career = careerId;
	await save(player);
	return player;
}

async function addCompany(uid, companyId) {
	const player = await getOrCreate(uid);
	if (!player.companies.includes(companyId)) {
		player.companies.push(companyId);
		await save(player);
	}
	return player;
}

async function ownsCompany(uid, companyId) {
	const player = await getOrCreate(uid);
	return player.companies.includes(companyId);
}

async function addHolding(uid, symbol, quantity) {
	const player = await getOrCreate(uid);
	player.holdings[symbol] = (player.holdings[symbol] || 0) + quantity;
	if (player.holdings[symbol] <= 0) {
		delete player.holdings[symbol];
	}
	await save(player);
	return player;
}

module.exports = {
	keyFor,
	getOrCreate,
	save,
	addXp,
	addCash,
	setCareer,
	addCompany,
	ownsCompany,
	addHolding,
};
