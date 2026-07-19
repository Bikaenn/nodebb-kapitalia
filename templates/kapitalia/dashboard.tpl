<div class="kapitalia-page kapitalia-dashboard">
	{{{ each breadcrumbs }}}{{{ end }}}

	<!-- IMPORT kapitalia/partials/nav.tpl -->

	<!-- IF promoted -->
	<div class="alert alert-success mt-3">
		<i class="fa fa-arrow-up"></i> Herzlichen Glückwunsch! Du wurdest befördert zu <strong>{stage.label}</strong>.
	</div>
	<!-- ENDIF promoted -->

	<!-- IMPORT kapitalia/partials/stats-bar.tpl -->

	<div class="row mt-4">
		<div class="col-md-6">
			<div class="card kapitalia-card">
				<div class="card-header">Fortschritt</div>
				<div class="card-body">
					<p>Erfahrung: {player.xp} / {xpForNextLevel} XP</p>
					<div class="progress" style="height: 10px;">
						<div class="progress-bar bg-success" role="progressbar" style="width: {xpPercent}%;"></div>
					</div>
					<p class="mt-3 mb-0">
						Aktuelle Karrierestufe: <strong>{stage.label}</strong>
					</p>
				</div>
			</div>
		</div>

		<div class="col-md-6">
			<div class="card kapitalia-card">
				<div class="card-header">
					Offene Missionen
					<a href="{config.relative_path}/kapitalia/missions" data-ajaxify="false" class="float-end small">Alle ansehen</a>
				</div>
				<div class="card-body">
					<!-- IF !missions.length -->
					<p class="text-muted mb-0">Keine offenen Missionen – gut gemacht!</p>
					<!-- ENDIF !missions.length -->
					<ul class="list-group list-group-flush">
						<!-- BEGIN missions -->
						<li class="list-group-item d-flex justify-content-between align-items-center">
							<span>{missions.title}</span>
							<span class="badge bg-secondary">{missions.progress}/{missions.goal}</span>
						</li>
						<!-- END missions -->
					</ul>
				</div>
			</div>
		</div>
	</div>

	<div class="row mt-3">
		<div class="col-12">
			<div class="card kapitalia-card">
				<div class="card-header">Schnellzugriff</div>
				<div class="card-body d-flex flex-wrap gap-2">
					<a class="btn btn-primary" href="{config.relative_path}/kapitalia/career" data-ajaxify="false">Zur Arbeit</a>
					<a class="btn btn-outline-primary" href="{config.relative_path}/kapitalia/market" data-ajaxify="false">Börse öffnen</a>
					<a class="btn btn-outline-primary" href="{config.relative_path}/kapitalia/business" data-ajaxify="false">Unternehmen verwalten</a>
					<a class="btn btn-outline-secondary" href="{config.relative_path}/kapitalia/ranking" data-ajaxify="false">Rangliste</a>
				</div>
			</div>
		</div>
	</div>
</div>
