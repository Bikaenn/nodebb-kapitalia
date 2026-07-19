<div class="kapitalia-page kapitalia-business">
	<!-- IMPORT kapitalia/partials/nav.tpl -->
	<!-- IMPORT kapitalia/partials/alerts.tpl -->

	<!-- IF !unlocked -->
	<div class="alert alert-warning mt-3">
		Unternehmen können ab der Karrierestufe „Unternehmer“ erworben werden.
	</div>
	<!-- ENDIF !unlocked -->

	<div class="alert alert-info mt-3">
		Aktuelles passives Einkommen: <strong>{passiveIncome} € / Minute</strong>
	</div>

	<div class="row mt-3">
		<!-- BEGIN companies -->
		<div class="col-md-6 col-lg-3 mb-3">
			<div class="card kapitalia-card h-100">
				<div class="card-header">{companies.name}</div>
				<div class="card-body d-flex flex-column">
					<p class="mb-1">Preis: <strong>{companies.price} €</strong></p>
					<p class="mb-3">Einkommen: <strong>{companies.incomePerMinute} € / Minute</strong></p>
					<div class="mt-auto">
						<!-- IF companies.owned -->
						<button class="btn btn-secondary w-100" disabled>Bereits im Besitz</button>
						<!-- ELSE -->
							<!-- IF companies.affordable -->
							<form class="kapitalia-buy-company-form" data-company-id="{companies.id}">
								<button type="submit" class="btn btn-primary w-100">Kaufen</button>
							</form>
							<!-- ELSE -->
							<button class="btn btn-outline-secondary w-100" disabled>Nicht genug Bargeld</button>
							<!-- ENDIF companies.affordable -->
						<!-- ENDIF companies.owned -->
					</div>
				</div>
			</div>
		</div>
		<!-- END companies -->
	</div>
</div>

<script src="{config.relative_path}/plugins/nodebb-plugin-kapitalia/kapitalia/js/kapitalia.js"></script>

