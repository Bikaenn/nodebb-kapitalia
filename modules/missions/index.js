'use strict';

const Mission = require('../../models/Mission');

function getAll() {
	return Mission.MISSION_DEFINITIONS;
}

function getById(id) {
	return Mission.getById(id);
}

function getByTrigger(trigger) {
	return Mission.getByTrigger(trigger);
}

module.exports = {
	getAll,
	getById,
	getByTrigger,
};
