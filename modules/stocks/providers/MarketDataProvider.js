'use strict';

/**
 * Stub fuer v0.2+: soll echte Marktdaten (z.B. ueber eine externe API)
 * liefern. Implementiert dasselbe Interface wie FictionalProvider, damit
 * StockEngine die Provider austauschen kann, ohne Aufrufer anzupassen.
 *
 * Nicht in Alpha 0.1 verdrahtet (StockEngine nutzt FictionalProvider).
 */
class MarketDataProvider {
	async getQuotes() {
		throw new Error('MarketDataProvider ist noch nicht implementiert (geplant fuer v0.2+).');
	}

	async tick() {
		throw new Error('MarketDataProvider ist noch nicht implementiert (geplant fuer v0.2+).');
	}
}

module.exports = MarketDataProvider;
