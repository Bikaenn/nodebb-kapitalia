'use strict';

const Company = require('../../models/Company');

function getAll() {
	return Company.COMPANY_DEFINITIONS;
}

function getById(id) {
	return Company.getById(id);
}

function isValidId(id) {
	return !!Company.getById(id);
}

module.exports = {
	getAll,
	getById,
	isValidId,
};
