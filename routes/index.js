'use strict';

const dashboardController = require('../controllers/dashboard');
const careerController = require('../controllers/career');
const marketController = require('../controllers/market');
const portfolioController = require('../controllers/portfolio');
const businessController = require('../controllers/business');
const missionsController = require('../controllers/missions');
const rankingController = require('../controllers/ranking');

const Routes = {};

/**
 * Registriert alle klassischen Seiten-Routen (Full-Page-GET).
 * Nutzt die NodeBB-Core Helper aus src/routes/helpers, damit Layout,
 * Breadcrumbs und Auth-Handling konsistent mit dem Rest des Forums bleiben.
 */
Routes.setupPageRoutes = function (params) {
	const { router, middleware } = params;
	// eslint-disable-next-line global-require
	const routeHelpers = require.main.require('./src/routes/helpers');

	const authenticated = [middleware.ensureLoggedIn];

	routeHelpers.setupPageRoute(router, '/kapitalia', authenticated, (req, res) => {
		res.redirect(`${(require.main.require('nconf')).get('relative_path')}/kapitalia/dashboard`);
	});

	routeHelpers.setupPageRoute(router, '/kapitalia/dashboard', authenticated, dashboardController.render);
	routeHelpers.setupPageRoute(router, '/kapitalia/career', authenticated, careerController.render);
	routeHelpers.setupPageRoute(router, '/kapitalia/market', authenticated, marketController.render);
	routeHelpers.setupPageRoute(router, '/kapitalia/portfolio', authenticated, portfolioController.render);
	routeHelpers.setupPageRoute(router, '/kapitalia/business', authenticated, businessController.render);
	routeHelpers.setupPageRoute(router, '/kapitalia/missions', authenticated, missionsController.render);
	routeHelpers.setupPageRoute(router, '/kapitalia/ranking', authenticated, rankingController.render);
};

/**
 * Registriert die POST-API-Routen unter /api/kapitalia/*.
 * setupApiRoute sorgt automatisch fuer CSRF-Pruefung (NodeBB v4 Core-Verhalten).
 */
Routes.setupApiRoutes = function (params) {
	const { router, middleware } = params;
	// eslint-disable-next-line global-require
	const routeHelpers = require.main.require('./src/routes/helpers');

	const authenticated = [middleware.ensureLoggedIn];

	routeHelpers.setupApiRoute(router, 'post', '/kapitalia/work/submit', authenticated, careerController.submitWork);
	routeHelpers.setupApiRoute(router, 'post', '/kapitalia/market/buy', authenticated, marketController.buy);
	routeHelpers.setupApiRoute(router, 'post', '/kapitalia/market/sell', authenticated, marketController.sell);
	routeHelpers.setupApiRoute(router, 'post', '/kapitalia/business/buy', authenticated, businessController.buy);
};

module.exports = Routes;
