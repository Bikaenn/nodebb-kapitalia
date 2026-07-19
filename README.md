# Kapitalia – NodeBB Finanz-MMO (Alpha 0.1)

Ein browserbasiertes Finanz-MMO als NodeBB-Plugin: Karriere machen, an der
Börse handeln, Unternehmen aufbauen, Missionen abschließen und in der
Rangliste aufsteigen — klassisches Full-Page-Browsergame-Gefühl statt SPA.

## Installation

Zielumgebung: NodeBB v4.14.0 (bestehende Installation).

```bash
# im Plugin-Ordner
cd nodebb-plugin-kapitalia
npm install

# im NodeBB-Root
./nodebb build
./nodebb restart
```

Alternativ das Plugin über das Admin Control Panel (ACP) aktivieren, sobald
es unter `node_modules/nodebb-plugin-kapitalia` liegt.

Nach der Aktivierung sind alle Seiten unter `/kapitalia/*` erreichbar
(Login erforderlich).

## Architektur

- **SSR statt SPA**: Alle Navigationslinks nutzen `data-ajaxify="false"`
  (siehe `templates/kapitalia/partials/nav.tpl`) und erzwingen Full-Page-Reloads.
- **Keine eigene Auth**: Spieleridentität ausschließlich über `req.uid`
  (NodeBB-Session).
- **Service-Layer**: Controller rufen ausschließlich Services auf; alle
  Geldbewegungen und Berechnungen laufen serverseitig (siehe `services/`).
- **DB-Namespace**: alle Keys unter `kapitalia:*`, niemals NodeBB-Core-Hashes
  erweitern.

Details zu Routing, Datenmodell, Services und Modulen siehe Code-Kommentare
in `library.js`, `routes/index.js` und den jeweiligen `services/*.js`.

## Umfang Alpha 0.1

| Bereich | Status |
|---|---|
| Grundgerüst, Routing, Auth-Gate | ✅ |
| Spieler & Dashboard | ✅ |
| Arbeitssystem (KGV-Vergleichsaufgabe) | ✅ |
| Unternehmen (4 Alpha-Firmen, passives Einkommen) | ✅ |
| Börse (8 fiktive Aktien, 5-Min-Tick, Kauf/Verkauf) | ✅ |
| Missionen (4 Seed-Missionen) | ✅ |
| Rangliste (Top 100) | ✅ |
| Profilintegration (Hook + Partial) | ✅ (Theme-Einbindung erforderlich, siehe `templates/plugins/kapitalia-profile.tpl`) |
| Forum-XP-Anbindung | Stub für v0.2 (`modules/events/EventBus.js`) |
| Echte Marktdaten-Anbindung | Stub für v0.2 (`modules/stocks/providers/MarketDataProvider.js`) |

## Testplan (manuell, pro Phase)

1. `./nodebb build && ./nodebb restart` ohne Fehler
2. Als eingeloggter User alle `/kapitalia/*`-Routen per Full-Page-Load prüfen
3. Als Gast: Redirect/Login-Aufforderung prüfen
4. DB-Keys korrekt unter `kapitalia:*` prüfen
5. Nach Restart: Spielstand und Cron-Jobs intakt

## Sicherheit

- Alle Geldbewegungen ausschließlich serverseitig in `services/*`
- Preis-/Belohnungsberechnung nie vom Client übernommen
- CSRF auf allen POST-Routen (NodeBB v4 `setupApiRoute`)
- Rate-Limiting auf Work-Submit (max. 1 Aufgabe / 10s pro UID)
- Keine negativen Cash-Werte (atomare Updates in den Services)
