'use strict';

const cron = require('node-cron');
const winston = require.main.require('winston');
const StockEngine = require('../modules/stocks/StockEngine');

let task = null;

function start() {
	if (task) return; // bereits gestartet (Multi-Instance-Schutz erfolgt via nconf.get('runJobs'))
	task = cron.schedule('*/5 * * * *', async () => {
		try {
			await StockEngine.tick();
			winston.verbose('[plugin/kapitalia] stockTick ausgefuehrt');
		} catch (err) {
			winston.error(`[plugin/kapitalia] Fehler in stockTick: ${err.stack}`);
		}
	});
}

function stop() {
	if (task) {
		task.stop();
		task = null;
	}
}

module.exports = { start, stop };
