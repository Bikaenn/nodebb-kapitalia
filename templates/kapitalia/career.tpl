<div class="kapitalia-page kapitalia-career">
	<!-- IMPORT kapitalia/partials/nav.tpl -->
	<!-- IMPORT kapitalia/partials/alerts.tpl -->

	<div class="row mt-4">
		<div class="col-md-7">
			<div class="card kapitalia-card">
				<div class="card-header">Arbeitsaufgabe: Unternehmensbewertung (KGV)</div>
				<div class="card-body">
					<!-- IF task -->
					<p>{task.prompt}</p>
					<form id="kapitalia-work-form" data-task='{taskJson}'>
						<div class="row">
							<!-- BEGIN task.companies -->
							<div class="col-md-6 mb-3">
								<div class="border rounded p-3 kapitalia-company-option" data-index="{task.companies.@index}">
									<h5>{task.companies.name}</h5>
									<p class="mb-1">Kurs: {task.companies.price} €</p>
									<p class="mb-1">Gewinn/Aktie: {task.companies.eps} €</p>
									<div class="form-check mt-2">
										<input class="form-check-input" type="radio" name="answer" value="{task.companies.@index}" id="company-{task.companies.@index}">
										<label class="form-check-label" for="company-{task.companies.@index}">Diese Aktie wählen</label>
									</div>
								</div>
							</div>
							<!-- END task.companies -->
						</div>
						<button type="submit" class="btn btn-primary mt-2">Antwort abschicken</button>
					</form>
					<!-- ELSE -->
					<p class="text-muted mb-0">Aktuell keine Aufgabe verfügbar. Lade die Seite neu.</p>
					<!-- ENDIF task -->
				</div>
			</div>
		</div>

		<div class="col-md-5">
			<div class="card kapitalia-card">
				<div class="card-header">Karrierepfad</div>
				<div class="card-body">
					<ul class="list-group list-group-flush">
						<!-- BEGIN allStages -->
						<li class="list-group-item">
							<strong>{allStages.label}</strong>
							<div class="small text-muted">ab Level {allStages.minLevel}, Vermögen {allStages.minNetWorth} €</div>
						</li>
						<!-- END allStages -->
					</ul>
				</div>
			</div>
		</div>
	</div>
</div>

<script src="{config.relative_path}/plugins/nodebb-plugin-kapitalia/kapitalia/js/kapitalia.js"></script>

