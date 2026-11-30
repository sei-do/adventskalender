# Unser Adventskalender ♥

Ein romantischer, digitaler Adventskalender – 24 Türchen vom 1. bis 24. Dezember.

## Funktionsweise

- Beim ersten Aufruf muss ein **Zugangscode** eingegeben werden. Das Gerät merkt sich den Code (Abmelden unten auf der Seite).
- **Jeder Code ist eine eigene Instanz** mit eigenem Speicher für geöffnete Türchen – Testen verändert nichts am Kalender der anderen.
- Codes mit `"testmodus": true` bekommen eine **Test-Leiste**: Datum simulieren, alle Türchen zuklappen. Auch `?vorschau=2026-12-05` funktioniert nur dort.
- Die Inhalte sind pro Code **verschlüsselt** (AES-256, PBKDF2). Ohne gültigen Code sind sie nicht lesbar – auch nicht im Quelltext.
- Jedes Türchen lässt sich erst **ab seinem Tag** öffnen, danach jederzeit. Ein offenes Türchen klappt beim Antippen wieder zu.
- Der Stand (offen/zu) wird im Browser gespeichert (`localStorage`, pro Gerät).

## Dateien

| Datei | Zweck | Im Repo? |
|---|---|---|
| `index.html`, `style.css`, `app.js` | Seite, Design, Logik | ja |
| `content.enc.js` | verschlüsselte Inhalte | ja |
| `verschluesseln.ps1` | erzeugt `content.enc.js` | ja |
| `inhalt.beispiel.json`, `zugangscodes.beispiel.json` | Vorlagen | ja |
| `inhalt.json` | **Inhalte im Klartext** | nein (nur lokal) |
| `zugangscodes.json` | **die Zugangscodes** | nein (nur lokal) |
| `szenen/`, `bilder/` | Bilder für die Türchen (werden verschlüsselt eingebettet) | nein (nur lokal) |

## Inhalte oder Codes ändern

1. `inhalt.json` bzw. `zugangscodes.json` bearbeiten.
2. Verschlüsseln:
   ```powershell
   powershell -ExecutionPolicy Bypass -File verschluesseln.ps1
   ```
3. `content.enc.js` committen und pushen.

Groß-/Kleinschreibung und Leerzeichen am Rand spielen beim Code keine Rolle.
Die `id` eines Codes bestimmt den Speicher – bleibt sie gleich, bleibt der Stand erhalten, auch wenn sich der Code ändert.

## Szenen & Bilder

Pro Tag kann `scene` eine Liste von Bildern enthalten. Beim Öffnen fliegen sie nacheinander aus dem Türchen:
das **erste** Bild ist der Hintergrund (z. B. ein Weihnachtsbaum), alle **weiteren** landen davor.
Danach erscheint der Text, die Szene steht oben darüber.

```json
"1": { "title": "…", "scene": ["szenen/weihnachtsbaum.svg", "szenen/massageliege.svg"], "text": "…" }
```

Alle Pfade auf `szenen/…` oder `bilder/…` (auch bei `image`) werden vom Skript eingebettet und mitverschlüsselt.
Im Text erzeugt `<span class="voucher">…</span>` einen Gutschein-Kasten.

> `inhalt.json`, `zugangscodes.json`, `szenen/` und `bilder/` existieren nur auf diesem PC – bitte sichern.
