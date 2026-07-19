<!--
	Kapitalia-Profil-Partial (Phase 8).

	filter:account/profile.build injiziert `kapitalia` (level, career, netWorth,
	companies, stockValue, rank) in templateData.kapitalia. Damit diese Karte
	tatsaechlich auf der Profilseite erscheint, muss sie ins Theme eingebunden
	werden, z.B. per Theme-Override von account/profile.tpl mit:

		<!-- IMPORT partials/kapitalia-profile.tpl -->

	oder durch ein Theme, das filter:account/profile.build auswertet.
	Alpha 0.1 liefert das Partial vorbereitet aus; die Theme-Einbindung ist
	Sache der jeweiligen NodeBB-Installation.
-->
<!-- IF kapitalia -->
<div class="card kapitalia-card kapitalia-profile-card mt-3">
	<div class="card-header">
		<i class="fa fa-line-chart"></i> Kapitalia-Profil
	</div>
	<div class="card-body">
		<div class="row text-center">
			<div class="col-6 col-md-3 mb-2">
				<div class="kapitalia-stat-label">Level</div>
				<div class="kapitalia-stat-value">{kapitalia.level}</div>
			</div>
			<div class="col-6 col-md-3 mb-2">
				<div class="kapitalia-stat-label">Beruf</div>
				<div class="kapitalia-stat-value">{kapitalia.career}</div>
			</div>
			<div class="col-6 col-md-3 mb-2">
				<div class="kapitalia-stat-label">Vermögen</div>
				<div class="kapitalia-stat-value">{kapitalia.netWorth} €</div>
			</div>
			<div class="col-6 col-md-3 mb-2">
				<div class="kapitalia-stat-label">Rang</div>
				<div class="kapitalia-stat-value">
					<!-- IF kapitalia.rank -->#{kapitalia.rank}<!-- ELSE -->–<!-- ENDIF kapitalia.rank -->
				</div>
			</div>
		</div>
		<a class="btn btn-sm btn-outline-primary mt-2" href="{config.relative_path}/kapitalia/dashboard" data-ajaxify="false">
			Zu Kapitalia
		</a>
	</div>
</div>
<!-- ENDIF kapitalia -->
