<div class="kapitalia-page kapitalia-ranking">
	<!-- IMPORT kapitalia/partials/nav.tpl -->

	<!-- IF myRank -->
	<div class="alert alert-info mt-3">Dein aktueller Rang: <strong>#{myRank}</strong></div>
	<!-- ENDIF myRank -->

	<div class="card kapitalia-card mt-3">
		<div class="card-header">Top 100 – Gesamtvermögen</div>
		<div class="card-body table-responsive">
			<table class="table table-sm align-middle">
				<thead>
					<tr>
						<th>Rang</th>
						<th>Spieler</th>
						<th>Vermögen</th>
					</tr>
				</thead>
				<tbody>
					<!-- BEGIN top -->
					<tr>
						<td>#{top.rank}</td>
						<td>
							<a href="{config.relative_path}/user/{top.userslug}" data-ajaxify="false">{top.username}</a>
						</td>
						<td>{top.netWorth} €</td>
					</tr>
					<!-- END top -->
				</tbody>
			</table>
		</div>
	</div>
</div>
