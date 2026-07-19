<div class="kapitalia-page kapitalia-portfolio">
	<!-- IMPORT kapitalia/partials/nav.tpl -->

	<div class="row mt-4">
		<div class="col-md-4">
			<div class="card kapitalia-card">
				<div class="card-header">Übersicht</div>
				<div class="card-body">
					<p class="mb-1">Bargeld: <strong>{player.cash} €</strong></p>
					<p class="mb-1">Aktienwert: <strong>{stockValue} €</strong></p>
					<p class="mb-0">Gesamtvermögen: <strong>{netWorth} €</strong></p>
				</div>
			</div>
		</div>

		<div class="col-md-8">
			<div class="card kapitalia-card">
				<div class="card-header">
					Meine Positionen
					<a href="{config.relative_path}/kapitalia/market" data-ajaxify="false" class="float-end small">Zur Börse</a>
				</div>
				<div class="card-body">
					<!-- IF !hasHoldings -->
					<p class="text-muted mb-0">Du hast noch keine Aktien im Depot. Besuche die Börse, um loszulegen.</p>
					<!-- ELSE -->
					<table class="table table-sm align-middle">
						<thead>
							<tr>
								<th>Symbol</th>
								<th>Name</th>
								<th>Menge</th>
								<th>Aktueller Kurs</th>
								<th>Positionswert</th>
							</tr>
						</thead>
						<tbody>
							<!-- BEGIN portfolio -->
							<tr>
								<td><strong>{portfolio.symbol}</strong></td>
								<td>{portfolio.name}</td>
								<td>{portfolio.quantity}</td>
								<td>{portfolio.price} €</td>
								<td>{portfolio.value} €</td>
							</tr>
							<!-- END portfolio -->
						</tbody>
					</table>
					<!-- ENDIF !hasHoldings -->
				</div>
			</div>
		</div>
	</div>
</div>
