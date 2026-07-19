<div class="kapitalia-page kapitalia-market">
	<!-- IMPORT kapitalia/partials/nav.tpl -->
	<!-- IMPORT kapitalia/partials/alerts.tpl -->

	<!-- IF !unlocked -->
	<div class="alert alert-warning mt-3">
		Die Börse wird ab der Karrierestufe „Selbstständig“ freigeschaltet.
	</div>
	<!-- ENDIF !unlocked -->

	<div class="card kapitalia-card mt-3">
		<div class="card-header">Aktienmarkt</div>
		<div class="card-body table-responsive">
			<table class="table table-sm align-middle">
				<thead>
					<tr>
						<th>Symbol</th>
						<th>Name</th>
						<th>Kategorie</th>
						<th>Kurs</th>
						<th>Änderung</th>
						<th>Aktion</th>
					</tr>
				</thead>
				<tbody>
					<!-- BEGIN quotes -->
					<tr>
						<td><strong>{quotes.symbol}</strong></td>
						<td>{quotes.name}</td>
						<td>{quotes.category}</td>
						<td>{quotes.price} €</td>
						<td>
							<!-- IF quotes.change -->
							<span>{quotes.change}%</span>
							<!-- ELSE -->
							<span>0%</span>
							<!-- ENDIF quotes.change -->
						</td>
						<td>
							<form class="kapitalia-buy-form d-inline" data-symbol="{quotes.symbol}">
								<input type="number" min="1" value="1" name="quantity" class="form-control form-control-sm d-inline-block" style="width:70px;">
								<button type="submit" class="btn btn-sm btn-success">Kaufen</button>
							</form>
							<form class="kapitalia-sell-form d-inline" data-symbol="{quotes.symbol}">
								<button type="submit" class="btn btn-sm btn-outline-danger">Verkaufen</button>
							</form>
						</td>
					</tr>
					<!-- END quotes -->
				</tbody>
			</table>
		</div>
	</div>

	<div class="card kapitalia-card mt-3">
		<div class="card-header">Mein Portfolio</div>
		<div class="card-body">
			<!-- IF !portfolio.length -->
			<p class="text-muted mb-0">Du besitzt noch keine Aktien.</p>
			<!-- ELSE -->
			<table class="table table-sm">
				<thead><tr><th>Symbol</th><th>Menge</th><th>Kurs</th><th>Wert</th></tr></thead>
				<tbody>
					<!-- BEGIN portfolio -->
					<tr>
						<td>{portfolio.symbol}</td>
						<td>{portfolio.quantity}</td>
						<td>{portfolio.price} €</td>
						<td>{portfolio.value} €</td>
					</tr>
					<!-- END portfolio -->
				</tbody>
			</table>
			<!-- ENDIF !portfolio.length -->
		</div>
	</div>
</div>

<script src="{config.relative_path}/plugins/nodebb-plugin-kapitalia/kapitalia/js/kapitalia.js"></script>

