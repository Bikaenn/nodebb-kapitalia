<div class="kapitalia-page kapitalia-missions">
	<!-- IMPORT kapitalia/partials/nav.tpl -->

	<div class="alert alert-info mt-3">
		{completedCount} von {totalCount} Missionen abgeschlossen
	</div>

	<div class="row mt-3">
		<!-- BEGIN missions -->
		<div class="col-md-6 mb-3">
			<div class="card kapitalia-card h-100">
				<div class="card-header d-flex justify-content-between">
					<span>{missions.title}</span>
					<!-- IF missions.completed -->
					<span class="badge bg-success"><i class="fa fa-check"></i> Abgeschlossen</span>
					<!-- ENDIF missions.completed -->
				</div>
				<div class="card-body">
					<p class="mb-2">{missions.description}</p>
					<div class="progress" style="height: 8px;">
						<div class="progress-bar bg-primary" role="progressbar" style="width: {missions.percent}%;"></div>
					</div>
					<p class="small text-muted mt-2 mb-0">
						Fortschritt: {missions.progress} / {missions.goal} — Belohnung: {missions.rewardCash} € + {missions.rewardXp} XP
					</p>
				</div>
			</div>
		</div>
		<!-- END missions -->
	</div>
</div>
