'use strict';

const EventEmitter = require('events');
const winston = require.main.require('winston');

/**
 * Zentraler EventBus fuer Kapitalia-interne Events (Missionen, Forum-Anbindung).
 * v0.1: MissionService lauscht auf work_complete / stock_bought / company_bought /
 * net_worth_changed. Die Forum-XP-Listener (forum.post.created) sind fuer v0.2
 * vorgesehen und aktuell unbeschaltet.
 */
class KapitaliaEventBus extends EventEmitter {}

const bus = new KapitaliaEventBus();

// Fehler in Listenern sollen den Prozess nicht crashen.
bus.on('error', (err) => {
	winston.error(`[plugin/kapitalia] EventBus-Fehler: ${err.stack}`);
});

module.exports = bus;
