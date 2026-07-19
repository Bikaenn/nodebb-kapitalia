'use strict';

const nconf = require.main.require('nconf');
const winston = require.main.require('winston');

const routes = require('./routes/index');
const seed = require('./modules/seed');
const stockTick = require('./jobs/stockTick');
const incomeTick = require('./jobs/incomeTick');

const Kapitalia = {};

let jobsStarted = false;

/**
 * static:app.load
 * Registriert alle Seiten-Routen und startet die Cron-Jobs.
 */
Kapitalia.init = async function (params) {
	const { router /* app, middleware */ } = params;

	await seed.run();

	routes.setupPageRoutes(params);

	if (nconf.get('runJobs') !== false && !jobsStarted) {
		jobsStarted = true;
		stockTick.start();
		incomeTick.start();
		winston.info('[plugin/kapitalia] Cron-Jobs gestartet (stockTick, incomeTick)');
	}

	winston.info('[plugin/kapitalia] Kapitalia Alpha 0.1 initialisiert');
};

/**
 * static:api.routes
 * Registriert die POST-API-Routen fuer Aktionen (Arbeit, Kauf, Verkauf, ...).
 */
Kapitalia.addApiRoutes = async function (params) {
	routes.setupApiRoutes(params);
};

/**
 * filter:account/profile.build
 * Reichert das NodeBB-Profil eines Users mit Kapitalia-Stats an.
 */
Kapitalia.addProfileData = async function (data) {
	try {
		const PlayerService = require('./services/PlayerService');
		const EconomyService = require('./services/EconomyService');
		const LeaderboardService = require('./services/LeaderboardService');

		const uid = data.userData && data.userData.uid;
		if (!uid) {
			return data;
		}

		const player = await PlayerService.getOrCreate(uid);
		const netWorth = await EconomyService.getNetWorth(uid);
		const rank = await LeaderboardService.getRank(uid);

		data.userData.kapitalia = {
			level: player.level,
			career: player.career,
			netWorth,
			companies: (player.companies || []).length,
			stockValue: await EconomyService.getStockValue(uid),
			rank,
		};
		data.templateData = data.templateData || {};
		data.templateData.kapitalia = data.userData.kapitalia;
	} catch (err) {
		winston.error(`[plugin/kapitalia] Fehler in addProfileData: ${err.stack}`);
	}
	return data;
};

/**
 * filter:admin.header.build
 * Fuegt einen optionalen ACP-Menuepunkt hinzu (Konfiguration folgt in spaeterer Phase).
 */
Kapitalia.addAdminNavigation = async function (header) {
	header.plugins.push({
		route: '/plugins/kapitalia',
		icon: 'fa-line-chart',
		name: 'Kapitalia',
	});
	return header;
};

/**
 * filter:post.save
 * Stub fuer spaetere Forum-XP-Anbindung (v0.2). Aktuell keine Wirkung.
 */
Kapitalia.onPostSave = async function (data) {
	try {
		const EventBus = require('./modules/events/EventBus');
		EventBus.emit('forum.post.created', {
			uid: data.post && data.post.uid,
			postId: data.post && data.post.pid,
			quality: null, // TODO(v0.2): Qualitaetsbewertung fuer Forum-XP
		});
	} catch (err) {
		winston.error(`[plugin/kapitalia] Fehler in onPostSave: ${err.stack}`);
	}
	return data;
};

module.exports = Kapitalia;
