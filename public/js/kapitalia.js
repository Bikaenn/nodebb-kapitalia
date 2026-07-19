'use strict';

/* global $, config */

// Kapitalia Client-JS - Alpha 0.1
// WICHTIG: Dieses Skript uebernimmt KEINE Seiten-Navigation. Alle Links im
// Plugin nutzen data-ajaxify="false" fuer klassische Full-Page-Reloads.
// Hier werden ausschliesslich die POST-API-Aktionen (Arbeit, Kauf, Verkauf)
// per fetch() an /api/kapitalia/* geschickt und das Ergebnis als Alert
// angezeigt; danach wird die Seite neu geladen, um den Serverstand
// zuverlaessig widerzuspiegeln (kein optimistisches Client-State-Management).

(function () {
	function getCsrfToken() {
		return (window.config && window.config.csrf_token) || '';
	}

	function relativePath() {
		return (window.config && window.config.relative_path) || '';
	}

	function showAlert(type, message) {
		var container = document.querySelector('[data-role="kapitalia-alerts"]');
		if (!container) return;
		var div = document.createElement('div');
		div.className = 'alert alert-' + type;
		div.textContent = message;
		container.innerHTML = '';
		container.appendChild(div);
	}

	async function postJson(path, body) {
		const res = await fetch(relativePath() + path, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'x-csrf-token': getCsrfToken(),
			},
			body: JSON.stringify(body),
		});
		return res.json();
	}

	function reloadShortly() {
		setTimeout(function () {
			window.location.reload();
		}, 900);
	}

	// --- Arbeitsaufgabe (Karriere-Seite) ---
	function initWorkForm() {
		const form = document.getElementById('kapitalia-work-form');
		if (!form) return;

		form.addEventListener('submit', async function (ev) {
			ev.preventDefault();
			const task = JSON.parse(form.getAttribute('data-task') || '{}');
			const checked = form.querySelector('input[name="answer"]:checked');
			if (!checked) {
				showAlert('warning', 'Bitte wähle eine Aktie aus.');
				return;
			}

			try {
				const result = await postJson('/api/kapitalia/work/submit', {
					task,
					answer: checked.value,
				});

				if (!result.success) {
					showAlert('danger', 'Fehler: ' + (result.reason || 'unbekannt'));
					return;
				}

				if (result.correct) {
					showAlert('success', 'Richtig! +' + result.rewardCash + ' € und +' + result.rewardXp + ' XP.' +
						(result.leveledUp ? ' Level Up! Neues Level: ' + result.newLevel : ''));
				} else {
					showAlert('danger', 'Leider falsch. Versuch es bei der nächsten Aufgabe erneut.');
				}
				reloadShortly();
			} catch (err) {
				showAlert('danger', 'Netzwerkfehler beim Absenden der Aufgabe.');
			}
		});
	}

	// --- Aktien kaufen/verkaufen (Boersen-Seite) ---
	function initMarketForms() {
		document.querySelectorAll('.kapitalia-buy-form').forEach(function (form) {
			form.addEventListener('submit', async function (ev) {
				ev.preventDefault();
				const symbol = form.getAttribute('data-symbol');
				const quantity = form.querySelector('input[name="quantity"]').value;
				const result = await postJson('/api/kapitalia/market/buy', { symbol, quantity });
				if (result.success) {
					showAlert('success', symbol + ' gekauft: ' + result.quantity + ' Stück für ' + result.cost + ' €.');
					reloadShortly();
				} else {
					showAlert('danger', 'Kauf fehlgeschlagen: ' + (result.reason || 'unbekannt'));
				}
			});
		});

		document.querySelectorAll('.kapitalia-sell-form').forEach(function (form) {
			form.addEventListener('submit', async function (ev) {
				ev.preventDefault();
				const symbol = form.getAttribute('data-symbol');
				const result = await postJson('/api/kapitalia/market/sell', { symbol, quantity: 1 });
				if (result.success) {
					showAlert('success', symbol + ' verkauft: ' + result.quantity + ' Stück für ' + result.proceeds + ' €.');
					reloadShortly();
				} else {
					showAlert('danger', 'Verkauf fehlgeschlagen: ' + (result.reason || 'unbekannt'));
				}
			});
		});
	}

	// --- Unternehmen kaufen (Business-Seite) ---
	function initBusinessForms() {
		document.querySelectorAll('.kapitalia-buy-company-form').forEach(function (form) {
			form.addEventListener('submit', async function (ev) {
				ev.preventDefault();
				const companyId = form.getAttribute('data-company-id');
				const result = await postJson('/api/kapitalia/business/buy', { companyId });
				if (result.success) {
					showAlert('success', 'Unternehmen gekauft für ' + result.price + ' €.');
					reloadShortly();
				} else {
					showAlert('danger', 'Kauf fehlgeschlagen: ' + (result.reason || 'unbekannt'));
				}
			});
		});
	}

	function init() {
		initWorkForm();
		initMarketForms();
		initBusinessForms();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
}());
