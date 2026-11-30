<#
  Verschluesselt die Inhalte des Adventskalenders - einmal pro Zugangscode.

  Liest:    inhalt.json        (Klartext - wird NICHT ins Repo hochgeladen)
            zugangscodes.json  (die Codes - wird NICHT ins Repo hochgeladen)
  Schreibt: content.enc.js     (verschluesselt - das kommt ins Repo / auf die Webseite)

  Jeder Code oeffnet eine eigene "Instanz": eigener Speicher fuer geoeffnete Tuerchen.
  Codes mit "testmodus": true bekommen zusaetzlich die Test-Leiste (Datum simulieren).

  Aufruf:   powershell -ExecutionPolicy Bypass -File verschluesseln.ps1
#>
$ErrorActionPreference = "Stop"
$dir = $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)

$codesFile = Join-Path $dir "zugangscodes.json"
$jsonFile  = Join-Path $dir "inhalt.json"
if (-not (Test-Path $codesFile)) { throw "zugangscodes.json fehlt (Vorlage: zugangscodes.beispiel.json)." }
if (-not (Test-Path $jsonFile))  { throw "inhalt.json fehlt (Vorlage: inhalt.beispiel.json)." }

$json = [IO.File]::ReadAllText($jsonFile, $utf8)
$null = $json | ConvertFrom-Json   # prueft, ob die JSON-Datei gueltig ist

# Bilder aus szenen/ und bilder/ direkt einbetten (damit sie mitverschluesselt werden)
$mime = @{ ".svg"="image/svg+xml"; ".png"="image/png"; ".jpg"="image/jpeg"; ".jpeg"="image/jpeg"; ".webp"="image/webp"; ".gif"="image/gif" }
$json = [regex]::Replace($json, '"((?:szenen|bilder)/[^"]+)"', {
  param($m)
  $rel = $m.Groups[1].Value
  $file = Join-Path $dir $rel
  if (-not (Test-Path $file -PathType Leaf)) { throw "Bild nicht gefunden: $rel" }
  $type = $mime[[IO.Path]::GetExtension($file).ToLower()]
  if (-not $type) { throw "Unbekanntes Bildformat: $rel" }
  "`"data:$type;base64,$([Convert]::ToBase64String([IO.File]::ReadAllBytes($file)))`""
})
$codes = @((ConvertFrom-Json ([IO.File]::ReadAllText($codesFile, $utf8))) | ForEach-Object { $_ })
if ($codes.Count -eq 0) { throw "zugangscodes.json enthaelt keine Codes." }

$iterations = 250000
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$seen = @{}
$entries = @()

foreach ($c in $codes) {
  $id = [string]$c.id
  if ($id -notmatch '^[a-z0-9-]+$') { throw "Ungueltige id '$id' (nur a-z, 0-9 und -)." }
  # Code normalisieren (Leerzeichen am Rand egal, Gross-/Kleinschreibung egal) - muss zu app.js passen
  $code = ([string]$c.code).Trim().ToLowerInvariant()
  if ($code.Length -lt 4) { throw "Der Code fuer '$id' sollte mindestens 4 Zeichen haben." }
  if ($seen.ContainsKey($code)) { throw "Der Code fuer '$id' ist doppelt vergeben." }
  $seen[$code] = $true
  $testmode = if ($c.testmodus) { "true" } else { "false" }

  $payload = "ADVENT2:{`"instance`":`"$id`",`"testmode`":$testmode,`"config`":$json}"

  $salt = New-Object byte[] 16; $rng.GetBytes($salt)
  $iv   = New-Object byte[] 16; $rng.GetBytes($iv)
  $kdf = New-Object Security.Cryptography.Rfc2898DeriveBytes($code, $salt, $iterations, [Security.Cryptography.HashAlgorithmName]::SHA256)
  $aes = [Security.Cryptography.Aes]::Create()
  $aes.Mode = "CBC"; $aes.Padding = "PKCS7"; $aes.Key = $kdf.GetBytes(32); $aes.IV = $iv
  $plain = $utf8.GetBytes($payload)
  $cipher = $aes.CreateEncryptor().TransformFinalBlock($plain, 0, $plain.Length)

  $entries += "    { salt: `"$([Convert]::ToBase64String($salt))`", iv: `"$([Convert]::ToBase64String($iv))`", data: `"$([Convert]::ToBase64String($cipher))`" }"
  Write-Host "  - Code fuer '$id' verschluesselt$(if ($c.testmodus) { ' (Testmodus)' })"
}

$out = @"
// Automatisch erzeugt von verschluesseln.ps1 - nicht von Hand bearbeiten.
window.ADVENT_ENCRYPTED = {
  iterations: $iterations,
  entries: [
$($entries -join ",`n")
  ]
};
"@
[IO.File]::WriteAllText((Join-Path $dir "content.enc.js"), $out, $utf8)
Write-Host "content.enc.js wurde aktualisiert ($($codes.Count) Codes)."
