# R-KOM Privatkunden – Konzept zur Absatzsteigerung (Website)

**Stand:** 10.12.2026 · **Umfang:** Startseite + Tarif-Funnel für Privatkunden (Internet, Internet + Telefon, TV als Zusatz) · **Grundlage:** `DESIGN.md` sowie eine eigene Auswertung von `r-kom.de/` und `r-kom.de/internet` am 10.12.2026

Begleitend gibt es einen klickbaren Prototyp: [`startseite-prototyp.html`](startseite-prototyp.html). Er ist ein Konzeptentwurf. Er nutzt keine Originalbilder von R-KOM, und alle Preise darin sind vor einem Livegang zu prüfen.

---

## 0. Management Summary

R-KOM hat **ein starkes Angebot, kommuniziert es aber nicht gut.** Die Preise liegen auf Marktniveau. Die Vorteile, die große Anbieter nicht bieten können, sind echt: Erreichbarkeit in 20 Sekunden, 4,7 Sterne bei 874 Google-Bewertungen, Techniker und Shops vor Ort, echte Glasfaser, 0 € Router-Miete. Diese Vorteile gehen aber zwischen 13 Sektionen, doppelten Blöcken, sechs Tarifen, abgelaufenen Aktionen und sich widersprechenden Angaben unter.

Die drei größten Hebel:

1. **Die Adresseingabe muss der Einstieg werden.** Ein Telko-Kauf beginnt mit der Frage „Bekomme ich das bei mir?“. Das Adressfeld gehört deshalb in den Hero, über den Seitenfalz, mit Autovervollständigung. Danach sieht der Kunde nur noch die Tarife, die an seiner Adresse buchbar sind.
2. **Weniger Auswahl, klare Empfehlung.** Im Standard zeigen wir vier statt sechs Tarife. 300 Mbit/s wird als Bestseller hervorgehoben (für nur +5 € gegenüber 150 inklusive Premium-FRITZ!Box). Ein Tarifberater mit drei Fragen hilft Unentschlossenen.
3. **Vertrauen in Abschluss umwandeln.** „Lokal statt Hotline-Schleife“ wird zur Kernbotschaft. Sterne, Erreichbarkeit, persönlicher Wechselservice und Installationstermin stehen direkt neben Preis und CTA, nicht erst am Seitenende.

**Erwartung (Richtwert, durch A/B-Tests zu belegen):** +15–30 % mehr gestartete Verfügbarkeitsprüfungen und +10–20 % mehr Bestellabschlüsse pro Besucher. Dazu ein höherer Warenkorbwert durch den Shift zu 300/600 Mbit/s und eine höhere Telefon-Option-Quote.

---

## 1. Diagnose: Was heute Abschlüsse kostet

### 1.1 Funnel-Brüche

| # | Befund (beobachtet) | Wirkung auf den Absatz |
|---|---|---|
| F1 | Der CTA im Hero („Verfügbarkeit prüfen“) springt nur per Anker zu `#shop`. Die Adresseingabe liegt erst unter Slider und Countdown. | Ein zusätzlicher Schritt und Scrollen vor der wichtigsten Interaktion. Höhere Absprungrate mobil. |
| F2 | Der Hero ist ein **Slider mit 5 Slides** und drei verschiedenen Kernbotschaften (Preis, Router, Service, Winter). | Slider-Folgeslides werden erfahrungsgemäß kaum gesehen. Die stärkste Botschaft wechselt zufällig. |
| F3 | **Sechs Tarife gleichzeitig** (50 bis 2000). | Entscheidungslähmung (Choice Overload). Der 2000er für 99,95 € wirkt wie ein Ausreißer. |
| F4 | **50 Mbit/s kostet dauerhaft 34,95 €, 150 Mbit/s in der Aktion 24,95 €.** | Der kleinste Tarif wirkt teurer als der größere. Das erzeugt Misstrauen („Wo ist der Haken?“). |
| F5 | Nur der Monatspreis der ersten 12 Monate ist groß. Den Preis danach findet man im Kleingedruckten. | Vergleichsportal-Nutzer rechnen ohnehin. Wer den Durchschnittspreis nicht nennt, verschenkt Vertrauen. |
| F6 | Die Adressprüfung ist **doppelt** im Markup, dazu kommen eine Karte und zwei Angebots-Raster. | Wiederholungen verlängern die Seite. Mehrere Einstiege konkurrieren. |
| F7 | Der Wechselservice (der größte Kaufhemmer: „Kündigung beim Altanbieter“) steht erst an Position 11. | Bedenken entstehen vor dem Kauf. Die Antwort muss beim Preis stehen. |
| F8 | Kein Tarifberater und kein „Welche Geschwindigkeit brauche ich?“. | Unentschlossene haben nur das Telefon. Das ist gut, skaliert aber nicht und ist nur Mo–Fr 07:30–17:00 besetzt. |

### 1.2 Widersprüche und Vertrauensbrecher

| Befund | Fundstelle |
|---|---|
| „IPTV **3 Monate** gratis“ (Tarifkarten) vs. „TV **6 Monate** gratis“ (Badge auf `/internet`) | Startseite / `/internet` |
| Meta-Beschreibung: „✓ **24 Monate** günstig surfen“, der Aktionspreis gilt aber **12 Monate** | `<meta description>` |
| „Highspeed bis zu **2 Gbit/s**“ und im doppelten Block „bis zu **1 Gbit/s**“ | Region-Sektion (doppelt) |
| Tarifkarte 2000: ↑ 1000 Mbit/s. FAQ: FTTH „bis zu 2000 Mbit/s Downstream und **400** Mbit/s Upstream“ | Karte / FAQ `/internet` |
| GTA-6-Gewinnspiel mit Teilnahmeschluss 18.11.2026 steht noch auf der Startseite | Startseite |
| Platzhaltertext „Titelbanner-Slide-Fragmente hier einfügen…“ ist im ausgelieferten HTML sichtbar (mindestens für Crawler) | Startseite |
| Review-Widget zeigt bei „Beste zuerst“ auch 1-Stern-Rezensionen („Tagtäglich ausfälle“, „null Sterne“) und 5 Jahre alte Bewertungen | Startseite |
| Telefon-Flat beim 50er nur „ins dt. Festnetz“, bei allen anderen „Fest- und Mobilfunknetz“, ohne Erklärung | Tarifkarten |

Jeder dieser Punkte ist einzeln klein. In der Summe wirken sie auf einen preissensiblen Interessenten wie „hier stimmt etwas nicht“. Gerade beim Anbieterwechsel ist das tödlich. **Quick Win: Alle Punkte in einer Woche bereinigen.**

### 1.3 Barrierefreiheit = Conversion

- Weiße Schrift auf Orange `#EF7D00` hat **2,76 : 1** und fällt bei WCAG AA durch. Im Hover (`#FFBF57`) sind es nur **1,64 : 1**. Betroffen sind ausgerechnet die Kauf-Buttons.
- Preis-Badges sind Bilder: nicht skalierbar, nicht A/B-testbar, nicht schnell änderbar.
- Ab **28.06.2025** gilt das **Barrierefreiheitsstärkungsgesetz (BFSG)** für Telekommunikationsdienste und E-Commerce. Das ist also nicht nur eine Frage der Conversion, sondern auch ein Rechtsrisiko.

**Lösung (im Prototyp umgesetzt):** Orange bleibt Aktionsfarbe, die Schrift darauf wird schwarz (**7,6 : 1**). Alternativ: weiße Schrift auf `#B35900` (4,83 : 1).

---

## 2. Zielgruppen und Ansprache

| Segment | Auslöser | Was sie überzeugt | Tarif-Fokus |
|---|---|---|---|
| **Wechsler mit DSL/Kabel-Frust** (größtes Volumen) | Störungen, Hotline-Schleifen, Preiserhöhung | Persönlicher Service in 20 s, Wechselservice übernimmt alles, Stabilität | 300 / 600 |
| **Umzügler / Neu in Regensburg** (Studenten, Fachkräfte, internationale Zuzügler) | Neue Wohnung, braucht schnell Internet | Schneller Schalttermin, Shop vor Ort, **englischsprachige Beratung** (Reviews belegen die Nachfrage) | 150 / 300 |
| **Familien / Homeoffice** | Viele Geräte, Videocalls | Upload-Stärke, Premium-WLAN, Mesh/Repeater | 600 / 1000 |
| **Gamer / Young** | Latenz, Downloads, Preis | Ping, symmetrischer Upload, Young-Tarif | 1000 / 2000 / Young |
| **Best Ager** | Unsicherheit mit Technik | Techniker kommt, Einrichtung inklusive, Shop vor Ort, Telefon | 150 + Telefon |
| **Eigentümer (Glasfaser-Ausbau)** | Ausbau in der Straße | Wertsteigerung, kostenloser Hausanschluss (falls zutreffend) | Vorvermarktung |

**Kernbotschaft (Positionierung):**
> **„Echte Glasfaser. Echte Menschen. Aus Regensburg.“**
> Untertitel: *Highspeed bis 2 Gbit/s, FRITZ!Box für 0 € und ein Service, der in 20 Sekunden abhebt.*

Damit verlassen wir den reinen Preiswettbewerb, den ein Regionalanbieter gegen Telekom, Vodafone und 1&1 nicht gewinnen kann, und spielen das aus, was die 874 Bewertungen tatsächlich loben: **Menschen mit Namen** (Hr. Ehrich, Hr. Dragusha, Techniker Marek), Geschwindigkeit, Erreichbarkeit.

---

## 3. Maßnahmen

### 3.1 Neue Informationsarchitektur der Startseite (Privatkunden)

Von 13 auf **9 Sektionen**. Jede hat genau ein Ziel.

| # | Sektion | Ziel | Hauptaktion |
|---|---|---|---|
| 1 | **Hero mit Adressfeld** (statisch, kein Slider). Kampagnen-Headline, Preis als HTML-Text, Trust-Zeile | Verfügbarkeitsprüfung starten | Adresse eingeben |
| 2 | **Trust-Leiste**: ★ 4,7 (874) · 20 s Erreichbarkeit · 0 € Router · Echte Glasfaser · Shops vor Ort | Zweifel früh nehmen | – |
| 3 | **Tarife**: 4 Karten (150 · **300 Bestseller** · 600 · 1000), Toggle „+ Telefon-Flat“, Link „Alle Tarife inkl. 50 & 2000“ | Tarif wählen | Tarif wählen → Adresse |
| 4 | **Tarifberater** (3 Fragen: Personen, Nutzung, Telefon) | Unentschlossene aktivieren | Empfehlung übernehmen |
| 5 | **So einfach wechseln Sie** (4 Schritte + „Wir kündigen für Sie“) | Wechselangst nehmen | Verfügbarkeit prüfen |
| 6 | **Menschen statt Hotline**: Teamfoto, 3 kuratierte Reviews mit Namen der Mitarbeiter, Telefon, Rückruf-Formular | Vertrauen → Kontakt | Anrufen / Rückruf |
| 7 | **Extras**: TV / IPTV, Telefon, WLAN-Mesh als Upsell-Kacheln | Warenkorb erhöhen | Zum Tarif hinzufügen |
| 8 | **FAQ** (Wechsel, Laufzeit, Kosten, Glasfaser vs. DSL, Installation) | SEO + Einwände | – |
| 9 | Footer mit Siegeln | – | – |

**Gestrichen bzw. verschoben:** zweite Adressprüfung, zweites Angebots-Raster, doppelte Region-Sektion, OpenLayers-Karte (wandert auf `/verfuegbarkeit` und `/ausbau`, wird von der Adressprüfung ersetzt), abgelaufene Kampagnen, News-Teaser (wandern in den Footer).

**Countdown:** Ein Countdown erhöht Dringlichkeit nur, wenn die Frist **echt** ist. Er bleibt nur, wenn die Aktion zum angezeigten Zeitpunkt tatsächlich endet. Er wird kompakt als Zeile im Hero gezeigt („Aktion endet am 06.01.2027“) statt als eigene Sektion. Ein Countdown, der nach Ablauf neu startet, ist wettbewerbsrechtlich riskant (UWG) und schadet dem Vertrauen.

### 3.2 Hero

- **Ein** Motiv statt Slider: ein echter Mitarbeiter bzw. eine echte Kundin im Regensburger Wohnumfeld.
- **Adressfeld direkt im Hero** (Straße + Hausnummer + PLZ, Autocomplete). CTA „Verfügbarkeit prüfen“.
- Das Ergebnis erscheint **inline**: „✓ Glasfaser (FTTH) bis 2000 Mbit/s an Ihrer Adresse verfügbar“. Danach werden die Tarifkarten auf diese Adresse gefiltert. Ist keine Glasfaser verfügbar, sehen Kunden die DSL-Alternativen **und** „Glasfaser-Ausbau vormerken“. So entsteht ein Lead statt eines Absprungs.
- Preis als **HTML-Text** statt Badge-Bild: „ab **24,95 €**/Monat · in den ersten 12 Monaten, danach 41,95 €“.
- Sekundär-CTA: „Lieber persönlich? **0941 6985-545** – in 20 Sekunden ist jemand da“.

### 3.3 Tarifkarten

| Regel | Umsetzung |
|---|---|
| **Vier Tarife im Standard** | 150 · 300 · 600 · 1000. Die Tarife 50 und 2000 erscheinen über „Alle Tarife anzeigen“ und automatisch, wenn die Adresse sie nahelegt. |
| **Empfehlung mit Begründung** | 300 = „Beliebteste Wahl“ mit dem Grund **„+5 € gegenüber 150 und Premium-FRITZ!Box inklusive“** (Premium ist laut FAQ ab 250 Mbit/s gratis, darunter kostet sie 5 €/Monat). Das ist der stärkste Upsell-Hebel und wird heute nicht erwähnt. |
| **Nutzenbeschreibung statt nur Mbit/s** | 150: „Für 1–2 Personen, Streaming in HD“. 300: „Für Familien, Homeoffice + 4K“. 600: „Viele Geräte, große Uploads“. 1000: „Gaming, Creator, Smart Home“. |
| **Ehrlicher Preis** | Große Zahl = Aktionspreis. Direkt darunter, nicht klein: „danach 41,95 €“ und „**Ø 33,45 €/Monat über 24 Monate**“. Das schafft Vertrauen und ist bei Vergleichsportal-Nutzern ein Vorteil. |
| **Telefon als Toggle** | Ein globaler Schalter „+ Telefon-Flat (2 €)“ statt Checkbox je Karte. Die Preise aktualisieren sich live. Die Bündelquote steigt, weil die Entscheidung einmal und mit wenig Aufwand fällt. |
| **Ein CTA pro Karte** | „Tarif wählen“. Ohne Adresse öffnet sich die Adressprüfung im Modal. Mit Adresse geht es direkt in den Bestellprozess. |
| **Barrierefreie Störer** | Ersparnis als Text („Sie sparen 240 €“), nicht als Bild. |

**Empfehlung an das Produktmanagement (außerhalb der Website):**
- **50 Mbit/s für dauerhaft 34,95 €** neben 150 Mbit/s für 24,95 € beschädigt die Glaubwürdigkeit der Preisleiter. Optionen: (a) den 50er nur noch als Fallback-Tarif anzeigen, wo Glasfaser nicht verfügbar ist, oder (b) ihn preislich unter den 150er-Dauerpreis setzen, z. B. 29,95 € dauerhaft als „Sorglos-Festpreis“.
- **2000 Mbit/s für 99,95 €** ist ein Preissprung um +30 € zum 1000er-Dauerpreis. Als Anker funktioniert er nur, wenn er sichtbar ist. Besser wäre ein Aktionspreis (z. B. 59,95 € für 12 Monate). Dann wird er für Gamer und Creator realistisch und zieht den 1000er als „vernünftige Wahl“ nach oben.
- Den **Young-Tarif** prominent auf eine eigene Landingpage legen (Hochschulen in Regensburg) statt ihn als Claim ohne Preis zu zeigen.

### 3.4 Tarifberater („Welcher Tarif passt zu mir?“)

Drei Fragen mit je 3–4 Antworten als Kacheln:
1. Wie viele Personen nutzen das Internet? (1 · 2–3 · 4+)
2. Was machen Sie am meisten? (Surfen & Mail · Streaming & Homeoffice · Gaming & große Uploads)
3. Brauchen Sie einen Festnetzanschluss? (Ja · Nein)

Ergebnis: **ein** empfohlener Tarif mit Begründung, Preis und CTA. Darunter folgt die Option „eine Stufe darunter / darüber“. Im Prototyp ist das voll funktionsfähig.

### 3.5 Wechsel- und Installationsangst abbauen

Eigene Sektion „**In 4 Schritten zu R-KOM – wir erledigen den Rest**“:
1. Adresse prüfen & Tarif wählen (3 Min.)
2. **Wir kündigen bei Ihrem alten Anbieter** und nehmen Ihre Rufnummer mit
3. Wunschtermin für den Techniker, auch zu arbeitnehmerfreundlichen Zeiten
4. Lossurfen, FRITZ!Box ist vorkonfiguriert

Darunter: „**Kein doppeltes Zahlen**: Ihr R-KOM-Vertrag startet erst, wenn der alte endet.“ (*Nur verwenden, wenn das betrieblich zutrifft, bitte prüfen.*)

### 3.6 Bewertungen richtig nutzen

- Bewertungen **kuratiert** im Format „Was Kunden über unser Team sagen“: drei aktuelle Bewertungen, die konkrete Mitarbeiter nennen. Daneben das Gesamtrating als Zahl mit Link „Alle 874 Bewertungen auf Google“ (Transparenz bleibt).
- **Nicht** das Live-Widget mit gemischten 1-Stern-Einträgen direkt auf der Startseite zeigen. Das Problem ist nicht die Ehrlichkeit, sondern das Widget: Es sortiert trotz „Beste zuerst“ falsch und zeigt jahrealte Bewertungen.
- Mitarbeitergesichter mit Namen (mit Einwilligung) machen R-KOM unverwechselbar. Kein Konzern kann sagen: „Fragen Sie nach Jürgen.“

### 3.7 Mobile First (vermutlich über 60 % des Traffics, in der Analyse zu prüfen)

- **Sticky Bottom-Bar** mobil: „Verfügbarkeit prüfen“ (primär) + Telefon-Icon (sekundär).
- Tarifkarten als **horizontaler Swipe-Slider** mit Anrisskante. Der 300er ist initial zentriert.
- Das Adressfeld nutzt `autocomplete="street-address"` und `inputmode`, außerdem 48-px-Touch-Ziele.
- Hero mobil max. 70 vh, damit die Adressprüfung sofort sichtbar ist.

### 3.8 Lead-Sicherung (Nicht-Käufer nicht verlieren)

| Situation | Angebot |
|---|---|
| Keine Glasfaser an der Adresse | „Glasfaser vormerken – wir informieren Sie, sobald es losgeht“ + DSL-Alternativtarif |
| Außerhalb der Servicezeiten | **Rückruf-Wunsch** (Name, Telefon, Zeitfenster) statt nur Telefonnummer |
| Exit-Intent (Desktop) / Inaktivität im Checkout | „Angebot per E-Mail sichern“ (Tarif + Adresse; Double-Opt-in) |
| Bestellung abgebrochen | Reminder-Mail nach 1 h und 24 h (nur mit Einwilligung) |

### 3.9 Bestellprozess (Checkout) – Leitplanken

Der Checkout wurde nicht analysiert. Diese Prinzipien gelten trotzdem:
- Fortschrittsanzeige mit maximal 4 Schritten. Die Adresse aus der Prüfung wird übernommen, **nie doppelt abfragen**.
- Persistente Warenkorb-Box mit Monatspreis, Preis ab Monat 13, einmaligen Kosten und Ø-Preis.
- Den Wechselservice als **Standard-Option** vorauswählen („Ja, R-KOM kündigt für mich“).
- Telefon-Option und TV als Kacheln mit Vorteil zeigen, nicht als versteckte Checkboxen.
- Gast-Checkout ohne Konto. Login nur für Bestandskunden.
- Vertragszusammenfassung (§ 54 TKG) als PDF vor dem Klick auf „Zahlungspflichtig bestellen“.

---

## 4. Texte (Copy-Vorschläge)

| Ort | Heute | Vorschlag |
|---|---|---|
| Hero-Headline | „Ihr Vorsatz für 2027? Mehr Internet. Weniger zahlen.“ | **„Echte Glasfaser aus Regensburg – ab 24,95 €.“** (Kampagnenvariante: „Neues Jahr, schnelleres Internet: Glasfaser ab 24,95 €“) |
| Hero-Sub | – | „FRITZ!Box für 0 €, Wechsel ohne Aufwand und ein Service, der in 20 Sekunden abhebt.“ |
| Haupt-CTA | „Verfügbarkeit prüfen“ | „**Jetzt Adresse prüfen**“ (konkreter, zeigt den Aufwand) |
| Tarif-CTA | „Verfügbarkeit prüfen“ (auf jeder Karte) | „**Diesen Tarif wählen**“ |
| Preiszeile | „Aktion! statt 49,95 €“ | „12 Monate 29,95 €, danach 49,95 € · Ø 39,95 €/Monat“ |
| Empfehlung | „Unsere Empfehlung!“ | „**Beliebteste Wahl** – Premium-FRITZ!Box inklusive“ |
| Service | „Noch unsicher? Wir helfen gerne weiter.“ | „**Lieber mit einem Menschen sprechen?** Unser Team in Regensburg ist in 20 Sekunden für Sie da.“ |
| Wechsel | „Schnell und einfach zur R-KOM“ | „**Wir kündigen für Sie.** Ihr Wechsel zu R-KOM in 4 einfachen Schritten.“ |

Durchgängig gilt: **Kundennutzen vor Technik** („Streamen ohne Ruckeln“ statt „600 Mbit/s“), Sie-Ansprache konsistent. Der Young-Tarif darf duzen, aber nur auf seiner Landingpage.

---

## 5. Messung & Experimente

### 5.1 KPIs

| Ebene | KPI |
|---|---|
| Nordstern | **Bestellungen Privatkunden / Woche** und **Online-Conversion-Rate (Bestellung / Sitzung)** |
| Funnel | Start Adressprüfung · Ergebnis „verfügbar“ · Tarif gewählt · Checkout gestartet · Bestellung |
| Wert | Ø Monatsumsatz je Neuvertrag (Mix 150/300/600/1000), Telefon-Attach-Rate, TV-Attach-Rate |
| Leads | Rückruf-Wünsche, Glasfaser-Vormerkungen, Anrufe über Tracking-Nummer |
| Qualität | Storno-/Widerrufsquote, „Nicht verfügbar“-Rate nach Bestellung |

**Tracking:** Events für jeden Funnel-Schritt (consentbasiert, z. B. Matomo oder ein Server-Side-Setup). Die Telefonnummer auf der Website bekommt eine eigene Durchwahl bzw. ein Call-Tracking, damit Website-getriebene Telefonverkäufe sichtbar werden. Bei einem Regionalanbieter sind das vermutlich ein großer Teil der Abschlüsse.

### 5.2 A/B-Test-Roadmap (nach Priorität)

| # | Hypothese | Variante | Primäre Metrik |
|---|---|---|---|
| T1 | Adressfeld im Hero erhöht die Prüfungen | Hero mit Feld vs. Slider mit Anker-CTA | Starts Adressprüfung |
| T2 | 4 statt 6 Tarife + Begründung beim 300er erhöhen die Abschlüsse und den Warenkorbwert | 4 Karten vs. 6 Karten | Bestellungen, Ø Umsatz |
| T3 | Ø-Preis über 24 Monate erhöht das Vertrauen | mit vs. ohne Ø-Zeile | Tarif gewählt → Bestellung |
| T4 | Globaler Telefon-Toggle erhöht die Attach-Rate | Toggle vs. Checkbox je Karte | Telefon-Attach-Rate |
| T5 | Tarifberater aktiviert Unentschlossene | mit vs. ohne Berater | Conversion der Berater-Nutzer |
| T6 | Schwarze CTA-Schrift auf Orange schadet der Klickrate nicht (und hilft bei der Barrierefreiheit) | schwarz vs. weiß | CTR Haupt-CTA |

Testdauer: mindestens 2 volle Wochen bzw. bis zur statistischen Signifikanz. Nicht in den Weihnachtstagen starten, weil der Traffic dort atypisch ist.

---

## 6. Umsetzungsplan

| Phase | Zeitraum | Inhalte | Aufwand |
|---|---|---|---|
| **Sofort (Woche 1)** | bis 18.12.2026 | Widersprüche bereinigen (1.2), GTA-Teaser entfernen, Platzhaltertext löschen, Meta-Beschreibung korrigieren, doppelte Sektionen ausblenden, CTA-Kontrast fixen, Review-Widget ersetzen | gering (CMS) |
| **Quick Wins (Woche 2–4)** | Jan. 2027 | Hero statisch mit Adressfeld, Trust-Leiste, Preis-Badges als HTML, Ø-Preis, 300er-Begründung, Wechsel-Sektion, Sticky-CTA mobil, Tracking-Events | mittel |
| **Ausbau (Monat 2–3)** | Feb.–März 2027 | Tarifberater, Filterung der Tarife nach Adresse, globaler Telefon-Toggle, Rückruf-Formular, Glasfaser-Vormerkung, A/B-Tests T1–T4 | mittel–hoch (Vue-Komponenten) |
| **Strategisch (ab Q2)** | 2027 | Checkout-Optimierung, Angebots-Mail/Reminder, Segment-Landingpages (Umzug, Young, Englisch, Best Ager), Tarifstruktur 50/2000 überarbeiten | hoch |

---

## 7. Annahmen & offene Punkte

- **Vertragslaufzeit 24 Monate:** Abgeleitet aus der Meta-Beschreibung und dem Marktstandard. Die Ø-Preise im Konzept rechnen ohne einmalige Bereitstellungskosten, weil diese nicht ermittelt wurden. Bitte ergänzen, falls vorhanden.
- **Ø-Preise über 24 Monate** (berechnet): 150 → 33,45 € · 300 → 39,95 € · 600 → 47,45 € · 1000 → 54,95 €.
- **Traffic-, Funnel- und Gerätedaten** liegen nicht vor. Alle Uplift-Angaben sind Erfahrungswerte aus Telko-Projekten und müssen durch Tests belegt werden.
- Der **Checkout** und die Unterseiten `/internet-telefon`, `/tv` und `/young` wurden nicht im Detail analysiert.
- „**Kein doppeltes Zahlen**“, Englisch-Beratung und Rückruf-Service setzen interne Prozesse voraus. Bitte vor Veröffentlichung prüfen.
- Bild- und Namensrechte (Mitarbeiter in Reviews und auf Fotos) vor der Nutzung einholen.
