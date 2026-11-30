(() => {
  // --- Zugangscode & Entschlüsselung -----------------------------------
  const CODE_KEY = "advent-zugangscode";
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const normalize = (code) => code.trim().toLowerCase(); // muss zu verschluesseln.ps1 passen

  // Jeder Zugangscode hat einen eigenen verschlüsselten Eintrag.
  // Ergebnis: { instance, testmode, config } – oder null bei falschem Code.
  async function decryptContent(code) {
    const { iterations, entries } = window.ADVENT_ENCRYPTED;
    const base = await crypto.subtle.importKey(
      "raw", new TextEncoder().encode(normalize(code)), "PBKDF2", false, ["deriveKey"]);
    for (const e of entries) {
      const key = await crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: b64(e.salt), iterations, hash: "SHA-256" },
        base, { name: "AES-CBC", length: 256 }, false, ["decrypt"]);
      try {
        const plain = await crypto.subtle.decrypt({ name: "AES-CBC", iv: b64(e.iv) }, key, b64(e.data));
        const text = new TextDecoder().decode(plain);
        if (text.startsWith("ADVENT2:")) return JSON.parse(text.slice(8));
      } catch { /* falscher Code für diesen Eintrag */ }
    }
    return null;
  }

  const gate = document.getElementById("gate");
  const gateForm = document.getElementById("gate-form");
  const gateInput = document.getElementById("gate-input");
  const gateError = document.getElementById("gate-error");
  const gateButton = document.getElementById("gate-button");

  async function unlock(code, remember) {
    const session = await decryptContent(code);
    if (!session) return false;
    if (remember) localStorage.setItem(CODE_KEY, code);
    gate.classList.add("is-leaving");
    setTimeout(() => gate.remove(), 800);
    document.getElementById("app").hidden = false;
    startCalendar(session);
    return true;
  }

  // Abmelden / anderen Code eingeben
  document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem(CODE_KEY);
    location.href = location.pathname;
  });

  gateForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    gateError.textContent = "";
    gateButton.disabled = true;
    gateButton.textContent = "…";
    const ok = await unlock(gateInput.value, true);
    if (!ok) {
      gateError.textContent = "Das war leider nicht der richtige Code ♥";
      gateForm.classList.remove("shake");
      void gateForm.offsetWidth;
      gateForm.classList.add("shake");
      gateInput.select();
    }
    gateButton.disabled = false;
    gateButton.textContent = "Öffnen";
  });

  // Auf diesem Gerät schon einmal entsperrt? Dann direkt weiter.
  const saved = localStorage.getItem(CODE_KEY);
  if (saved) {
    gate.classList.add("is-checking");
    unlock(saved, false).then((ok) => {
      gate.classList.remove("is-checking");
      if (!ok) { localStorage.removeItem(CODE_KEY); gateInput.focus(); }
    });
  } else {
    gateInput.focus();
  }

  startSnow();

  function startCalendar({ instance, testmode, config: CONFIG }) {
  const YEAR = CONFIG.year;
  // Jeder Code hat seinen eigenen Speicher – Testen verändert nichts an ihrem Kalender
  const STORAGE_KEY = `advent-${YEAR}-${instance}-opened`;

  // Feste, "zufällig" wirkende Anordnung der Türchen (wie bei einem echten Kalender)
  const ORDER = [7, 15, 3, 24, 11, 19, 1, 22, 9, 13, 5, 17, 20, 2, 14, 8, 23, 6, 12, 18, 4, 10, 21, 16];
  const WIDE = new Set([6, 13, 18]);   // doppelt breite Türchen
  const BIG = 24;                      // Heiligabend: groß
  const VARIANTS = ["wine", "rose", "cream", "plum"];

  // --- Datum -------------------------------------------------------------
  // Nur im Testmodus: simuliertes Datum (Test-Leiste oder ?vorschau=2026-12-05)
  let simulated = null;
  if (testmode) {
    const p = new URLSearchParams(location.search).get("vorschau");
    const d = p && new Date(`${p}T12:00:00`);
    if (d && !isNaN(d)) simulated = d;
  }
  const now = () => simulated || new Date();

  const unlockDate = (day) => new Date(YEAR, 11, day); // 11 = Dezember, lokale Mitternacht
  const isUnlocked = (day) => now() >= unlockDate(day);
  const isToday = (day) => {
    const n = now();
    return n.getFullYear() === YEAR && n.getMonth() === 11 && n.getDate() === day;
  };

  // --- Speicher (welche Türchen schon offen sind) -----------------------
  const loadOpened = () => {
    try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []); }
    catch { return new Set(); }
  };
  const opened = loadOpened();
  const saveOpened = () => localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));

  // --- Kopfbereich -------------------------------------------------------
  document.getElementById("year").textContent = YEAR;
  document.getElementById("title").textContent = CONFIG.title;
  document.title = `${CONFIG.title} ♥`;
  document.getElementById("subtitle").textContent = CONFIG.subtitle;

  function renderStatus() {
    const el = document.getElementById("status");
    const n = now();
    const first = unlockDate(1);
    if (n < first) {
      const days = Math.ceil((first - n) / 86400000);
      el.textContent = days === 1
        ? "Morgen öffnet sich das erste Türchen …"
        : `Noch ${days} Tage, bis sich das erste Türchen öffnet …`;
    } else if (n.getFullYear() === YEAR && n.getMonth() === 11 && n.getDate() <= 24) {
      el.textContent = n.getDate() === 24
        ? "Frohe Weihnachten, mein Schatz ♥"
        : `Heute ist der ${n.getDate()}. Dezember – dein Türchen wartet ♥`;
    } else {
      el.textContent = "Alle Türchen sind für dich da – danke für diese Zeit mit dir ♥";
    }
  }

  // --- Kalender ----------------------------------------------------------
  const calendar = document.getElementById("calendar");

  function buildDoor(day, index) {
    const btn = document.createElement("button");
    btn.className = `door door--${VARIANTS[index % VARIANTS.length]}`;
    if (WIDE.has(day)) btn.classList.add("door--wide");
    if (day === BIG) btn.classList.add("door--big");
    btn.dataset.day = day;
    btn.setAttribute("role", "listitem");
    btn.style.setProperty("--delay", `${index * 40}ms`);

    btn.innerHTML = `
      <span class="door-inside"><span class="door-inside-heart">♥</span></span>
      <span class="door-panel">
        <span class="door-frame"></span>
        <span class="door-number">${day}</span>
        <span class="door-knob"></span>
      </span>`;

    // Hinter dem Türchen: die ganze Szene in klein (Baum mit Liege davor), sonst ein Herz
    const scene = CONFIG.days[day]?.scene;
    if (scene?.length) {
      const mini = buildSceneLayout(scene);
      mini.classList.add("door-inside-scene");
      btn.querySelector(".door-inside").replaceChildren(mini);
    }
    // Nummer auch bei geöffnetem Türchen sichtbar (oben rechts im Inneren)
    const num = document.createElement("span");
    num.className = "door-inside-num";
    num.textContent = day;
    btn.querySelector(".door-inside").appendChild(num);

    updateDoorState(btn);
    btn.addEventListener("click", () => onDoorClick(btn));
    return btn;
  }

  function updateDoorState(btn) {
    const day = Number(btn.dataset.day);
    const unlocked = isUnlocked(day);
    btn.classList.toggle("is-locked", !unlocked);
    btn.classList.toggle("is-open", unlocked && opened.has(day));
    btn.classList.toggle("is-today", isToday(day) && !opened.has(day));
    btn.setAttribute("aria-label", unlocked
      ? `Türchen ${day}${opened.has(day) ? " (geöffnet)" : ""}`
      : `Türchen ${day} – öffnet sich am ${day}. Dezember`);
  }

  function onDoorClick(btn) {
    const day = Number(btn.dataset.day);

    // Hat der Wichtel hier die Zahl vertauscht oder hält er die Tür zu?
    if (!busy && wichtel?.intercept(btn)) return;

    if (!isUnlocked(day)) {
      btn.classList.remove("shake");
      void btn.offsetWidth; // Animation neu starten
      btn.classList.add("shake");
      const n = now();
      const diff = Math.ceil((unlockDate(day) - n) / 86400000);
      // Wer mehrmals hintereinander an verschlossenen Türchen rüttelt, bekommt Sprüche
      wrongClicks = Date.now() - lastWrong < 12000 ? wrongClicks + 1 : 1;
      lastWrong = Date.now();
      const falsch = CONFIG.wichtel?.falsch || [];
      let msg = diff <= 1
        ? `Nur noch ein bisschen Geduld, mein Herz – morgen ist es so weit ♥`
        : `Geduld, mein Herz … dieses Türchen öffnet sich erst am ${day}. Dezember ♥`;
      if (wrongClicks === 4 && wichtel) {
        wichtel.guard(btn);
        msg = "Halt, stopp! Ab jetzt bewacht der Wichtel dieses Türchen höchstpersönlich.";
      } else if (wrongClicks > 1 && falsch.length) {
        msg = falsch[Math.floor(Math.random() * falsch.length)]
          .replaceAll("{tage}", diff).replaceAll("{tag}", day);
      }
      showToast(msg);
      return;
    }

    if (busy) return;
    if (opened.has(day)) {
      // Offenes Türchen antippen → wieder zuklappen
      opened.delete(day);
      saveOpened();
      updateDoorState(btn);
      wichtel?.update();
    } else {
      opened.add(day);
      saveOpened();
      updateDoorState(btn);
      wichtel?.update();
      const scene = CONFIG.days[day]?.scene;
      if (scene?.length) {
        busy = true;
        setTimeout(async () => {
          const stage = await playScene(btn, scene);
          openModal(day);
          stage.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" })
            .finished.then(() => stage.remove());
          busy = false;
        }, 450);
      } else {
        burstHearts(btn);
        setTimeout(() => openModal(day), 900);
      }
    }
  }
  let busy = false;
  let wrongClicks = 0, lastWrong = 0; // Klicks auf verschlossene Türchen

  // --- Szene: Bilder fliegen nacheinander aus dem Türchen ---------------
  // Das erste Bild ist der Hintergrund (z. B. der Baum), alle weiteren stehen davor.
  function buildSceneLayout(scene) {
    const box = document.createElement("div");
    // Einträge sind entweder ein Bildpfad (automatisch platziert) oder
    // { src, left, bottom, width } für frei platzierte Bilder (z. B. den Wichtel).
    // fronts-N: bei mehreren automatischen Vordergrund-Bildern stehen sie links und rechts
    const autoFronts = scene.filter((s, i) => i > 0 && typeof s === "string").length;
    box.className = `scene-box fronts-${autoFronts}`;
    let f = 0;
    scene.forEach((item, i) => {
      const free = typeof item === "object";
      const img = document.createElement("img");
      img.src = free ? item.src : item;
      img.alt = "";
      if (i === 0 && !free) {
        img.className = "scene-item scene-back";
      } else if (free) {
        img.className = "scene-item scene-free";
        Object.assign(img.style, { left: item.left, bottom: item.bottom, width: item.width });
      } else {
        img.className = `scene-item scene-front scene-front-${++f}`;
      }
      box.appendChild(img);
    });
    return box;
  }

  async function playScene(btn, scene) {
    const stage = document.createElement("div");
    stage.className = "scene-stage";
    const box = buildSceneLayout(scene);
    stage.appendChild(box);
    document.body.appendChild(stage);
    const imgs = [...box.querySelectorAll("img")];
    await Promise.all(imgs.map((img) => img.decode().catch(() => {})));

    stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
    const door = btn.getBoundingClientRect();
    const fromX = door.left + door.width / 2;
    const fromY = door.top + door.height / 2;

    const flights = imgs.map((img, i) => {
      const r = img.getBoundingClientRect();
      const dx = fromX - (r.left + r.width / 2);
      const dy = fromY - (r.top + r.height / 2);
      const s = Math.min(0.25, door.width / r.width);
      const anim = img.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(${i ? 10 : -10}deg)`, opacity: 0 },
        { opacity: 1, offset: 0.15 },
        { transform: `translate(0, -28px) scale(1.06) rotate(${i ? -2 : 2}deg)`, offset: 0.72 },
        { transform: "none", opacity: 1 }
      ], { duration: 1200, delay: i * 900, easing: "cubic-bezier(.25,.8,.3,1)", fill: "both" });
      anim.finished.then(() => sparkle(r.left + r.width / 2, r.top + r.height * (i ? 0.6 : 0.4)));
      return anim.finished;
    });

    await Promise.all(flights);
    await new Promise((res) => setTimeout(res, 1100)); // kurz die Szene genießen
    return stage;
  }

  function sparkle(x, y) {
    for (let i = 0; i < 12; i++) {
      const s = document.createElement("span");
      s.className = "burst-heart burst-sparkle";
      s.textContent = i % 3 ? "✦" : "♥";
      const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70;
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      s.style.setProperty("--dx", `${Math.cos(a) * d}px`);
      s.style.setProperty("--dy", `${Math.sin(a) * d - 20}px`);
      s.style.fontSize = `${10 + Math.random() * 12}px`;
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1400);
    }
  }

  ORDER.forEach((day, i) => calendar.appendChild(buildDoor(day, i)));
  renderStatus();
  const wichtel = setupWichtel();

  function refresh() {
    calendar.querySelectorAll(".door").forEach(updateDoorState);
    renderStatus();
    wichtel?.update();
  }

  // --- Der Wichtel treibt auf dem Kalender Unfug --------------------------
  // Alle 15–25 Sekunden ein neuer Streich: sitzen, schlafen, hängen,
  // Mistelzweig, Lupe, Schneeball werfen, Zahlen vertauschen – und ab und zu
  // hält er das heutige Türchen zu (erst beim dritten Versuch gibt er auf).
  function setupWichtel() {
    const W = CONFIG.wichtel;
    if (!W) return null;

    const RATIO = {
      halten: 160 / 204, sitzen: 150 / 200, schlafen: 220 / 130, haengen: 150 / 210,
      tragen: 150 / 210, werfen: 160 / 210, mistel: 150 / 210, lupe: 150 / 210,
      kusshand: 160 / 210, klopfen: 150 / 210, tanzen: 160 / 210, streuen: 160 / 210,
      schlitten: 200 / 160
    };
    const sized = (d, pose, k) => { const h = d.h * k; return { h, w: h * RATIO[pose] }; };
    // Position relativ zum Türchen d = { x, y, w, h }
    const LAYOUT = {
      // Hände an der rechten Türkante (Knauf), Füße auf Höhe der Unterkante
      halten:   (d) => { const { w, h } = sized(d, "halten", 1.15); return { w, left: d.x + d.w - w * 0.16, top: d.y + d.h - h * 0.94 }; },
      // sitzt auf der Oberkante, Beine baumeln vor der Tür
      sitzen:   (d) => { const { w, h } = sized(d, "sitzen", 0.95); return { w, left: d.x + d.w / 2 - w / 2, top: d.y - h * 0.72 }; },
      // liegt quer auf der Oberkante
      schlafen: (d) => { const w = Math.min(d.w, d.h) * 1.2, h = w / RATIO.schlafen; return { w, left: d.x + d.w / 2 - w / 2, top: d.y - h * 0.86 }; },
      // hängt mit beiden Händen an der Oberkante
      haengen:  (d) => { const { w, h } = sized(d, "haengen", 0.95); return { w, left: d.x + d.w / 2 - w / 2, top: d.y - h * 0.05 }; },
      // steht vor dem Türchen (zum Zahl-Klauen)
      tragen:   (d) => { const { w, h } = sized(d, "tragen", 1.0); return { w, left: d.x + d.w / 2 - w / 2, top: d.y + d.h - h * 0.97 }; },
      // stehen oben auf dem Türchen
      werfen:   (d) => { const { w, h } = sized(d, "werfen", 0.95); return { w, left: d.x + d.w / 2 - w / 2, top: d.y - h * 0.9 }; },
      mistel:   (d) => { const { w, h } = sized(d, "mistel", 0.95); return { w, left: d.x + d.w / 2 - w / 2, top: d.y - h * 0.9 }; },
      // steht rechts neben dem Türchen und untersucht es mit der Lupe
      lupe:     (d) => { const { w, h } = sized(d, "lupe", 1.0); return { w, left: d.x + d.w - w * 0.3, top: d.y + d.h - h * 0.97 }; },
      // stehen oben auf dem Türchen
      kusshand: (d) => { const { w, h } = sized(d, "kusshand", 0.95); return { w, left: d.x + d.w / 2 - w / 2, top: d.y - h * 0.9 }; },
      tanzen:   (d) => { const { w, h } = sized(d, "tanzen", 0.95); return { w, left: d.x + d.w / 2 - w / 2, top: d.y - h * 0.9 }; },
      streuen:  (d) => { const { w, h } = sized(d, "streuen", 0.95); return { w, left: d.x + d.w / 2 - w / 2, top: d.y - h * 0.9 }; },
      // steht rechts neben dem Türchen und klopft an
      klopfen:  (d) => { const { w, h } = sized(d, "klopfen", 1.0); return { w, left: d.x + d.w - w * 0.08, top: d.y + d.h - h * 0.97 }; },
      // rodelt auf Höhe der Unterkante quer über den Kalender
      schlitten:(d) => { const w = Math.min(d.w, d.h) * 1.5, h = w / RATIO.schlitten; return { w, left: d.x + d.w / 2 - w / 2, top: d.y + d.h - h * 0.96 }; }
    };

    const LINES = W.sprueche?.length ? W.sprueche : ["Hihi!"];
    const POSE_LINES = {
      schlafen: ["Hmpf … nur noch fünf Minuten …", "Pssst, ich träum gerade von Plätzchen."],
      mistel:   ["Unterm Mistelzweig wird geküsst – Regeln sind Regeln!", "Na, wie wär's mit einem Küsschen? ♥"],
      lupe:     ["Ich prüf nur, ob morgen auch was Schönes drin ist … streng geheim!", "Hmm … sehr verdächtig, dieses Türchen."],
      werfen:   ["Schneeballschlacht! Du hast angefangen!", "Ich ziel nur ganz vorsichtig …"],
      haengen:  ["Hilfe, ich häng fest! Ein Kuss würde mich retten …", "Nur ein bisschen Frühsport!"],
      sitzen:   ["Willst du auch mal schlecken?", "Bester Aussichtsplatz im ganzen Kalender!"],
      kusshand: ["Der war für dich! Fang ihn auf!", "Muah! Und noch einer hinterher!"],
      klopfen:  ["Klopf, klopf! … Mist, niemand zu Hause.", "Ich wollt nur mal hören, ob da schon was drin ist."],
      tanzen:   ["Tanzt du mit mir?", "Das ist mein Weihnachts-Hüftschwung!"],
      streuen:  ["Schneeflocken gratis – nur heute!", "Frau Holle hat mir das beigebracht."],
      schlitten:["Juhuuu! Aus dem Weg!", "Bremsen? Was ist das?"],
      abseilen: ["Mission: Plätzchen klauen!", "Ich häng hier nur ein bisschen ab."]
    };
    const HOLD_LINES = [
      "Huch? Da hält jemand von außen dagegen … versuch's nochmal!",
      "Er gibt nicht auf! Einmal noch, ganz kräftig!",
      "Hui – und weg ist er! ♥"
    ];
    const SWAP_LINES = [
      "Reingelegt! Da hat wohl jemand die Zahlen vertauscht …",
      "Huch, falsches Türchen? Das war garantiert der Wichtel!"
    ];
    const SNOW_LINES = ["Treffer! Hihi!", "Volltreffer! Das war für die kalten Füße heute Nacht!"];
    const SPLAT = `<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="#fff">
      <path d="M100 30 C130 28 150 50 160 70 C185 72 190 100 170 112 C182 135 160 160 135 150 C125 175 90 178 80 155 C55 168 30 150 40 125 C15 115 18 85 42 80 C40 52 70 35 100 30 Z"/>
      <circle cx="168" cy="48" r="9"/><circle cx="30" cy="60" r="7"/><circle cx="180" cy="150" r="6"/><circle cx="24" cy="160" r="8"/>
      <path d="M95 160 q4 25 0 32 q-4 -7 0 -32Z"/><path d="M130 148 q3 18 0 24 q-3 -6 0 -24Z"/></g>
      <g fill="#dbe7f3" opacity=".7"><circle cx="85" cy="85" r="18"/><circle cx="120" cy="110" r="12"/></g></svg>`;

    const el = document.createElement("div");
    el.className = "wichtel";
    el.hidden = true;
    el.innerHTML = `<img alt="Wichtel"><span class="wichtel-zahl" hidden></span>`;
    const img = el.querySelector("img");
    const plate = el.querySelector(".wichtel-zahl");
    calendar.appendChild(el);

    let state = null;    // { act, door, from, tries }
    let timer = null;
    let run = 0;         // jede neue Aktion bricht laufende Abläufe ab
    let lastAct = null;
    let swapped = null;  // zwei Türchen mit vertauschten Zahlen

    const doors = () => [...calendar.querySelectorAll(".door")];
    const todayDoor = () => doors().find((b) => b.classList.contains("is-today"));
    // Türchen 1 hält der Wichtel IMMER zu, solange es freigeschaltet und noch zu ist
    const firstDoor = () => doors().find((b) => b.dataset.day === "1" && !b.classList.contains("is-locked") && !b.classList.contains("is-open"));
    const holdDoor = () => firstDoor() || todayDoor();
    const closedDoors = () => doors().filter((b) => !b.classList.contains("is-open"));
    const rand = (a) => a[Math.floor(Math.random() * a.length)];
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const label = (b) => b.querySelector(".door-number");
    const rectOf = (b) => ({ x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight });
    const pickDoor = () => { const p = closedDoors().filter((b) => b !== state?.door); return rand(p.length ? p : doors()); };
    const lockedDoor = () => { const p = doors().filter((b) => b.classList.contains("is-locked") && b !== state?.door); return p.length ? rand(p) : pickDoor(); };

    function place(pose, door) {
      const p = LAYOUT[pose](rectOf(door));
      Object.assign(el.style, { left: `${p.left}px`, top: `${p.top}px`, width: `${p.w}px` });
      plate.style.fontSize = `${p.w * 0.27}px`;
    }

    function show(pose, door) {
      el.getAnimations().forEach((a) => a.cancel());
      el.classList.remove("walking", "struggle", "jump", "rope", "sliding");
      img.src = W[pose];
      el.dataset.pose = pose;
      plate.hidden = true;
      el.hidden = false;
      place(pose, door);
      el.animate([
        { opacity: 0, transform: "translateY(30px) scale(.4)" },
        { opacity: 1, transform: "translateY(-8px) scale(1.06)", offset: .7 },
        { opacity: 1, transform: "none" }
      ], { duration: 650, easing: "cubic-bezier(.3,.9,.4,1)" });
    }

    function wiggle(cls) {
      el.classList.remove("struggle", "jump");
      void el.offsetWidth;
      el.classList.add(cls);
    }

    function schedule(ms) { clearTimeout(timer); timer = setTimeout(next, ms); }

    function stay(pose, door = pickDoor()) {
      state = { act: pose, door };
      show(pose, door);
      schedule(15000 + Math.random() * 10000);
    }

    function next() {
      // nicht stören, solange ein Türchen aufgeht oder der Text offen ist
      if (busy || document.querySelector("dialog[open]")) return schedule(4000);
      const my = ++run;
      if (firstDoor()) { lastAct = "halten"; return ACTIONS.halten(my); }
      const acts = ["sitzen", "schlafen", "haengen", "mistel", "lupe", "werfen", "klauen",
                    "kusshand", "klopfen", "tanzen", "streuen", "schlitten", "abseilen"];
      if (holdDoor()) acts.push("halten");
      let act;
      do { act = rand(acts); } while (act === lastAct);
      lastAct = act;
      ACTIONS[act](my);
    }

    const ACTIONS = {
      sitzen:   () => stay("sitzen"),
      schlafen: () => stay("schlafen"),
      haengen:  () => stay("haengen"),
      mistel:   () => stay("mistel"),
      lupe:     () => stay("lupe", lockedDoor()),
      kusshand: () => stay("kusshand"),
      tanzen:   () => stay("tanzen"),

      // klopft an ein noch verschlossenes Türchen, das dabei wackelt
      async klopfen(my) {
        const d = lockedDoor();
        state = { act: "klopfen", door: d };
        show("klopfen", d);
        for (let i = 0; i < 4; i++) {
          await sleep(900);
          if (my !== run) return;
          d.classList.remove("shake");
          void d.offsetWidth;
          d.classList.add("shake");
        }
        schedule(9000 + Math.random() * 6000);
      },

      // wirft Schnee in die Luft – über dem Kalender rieseln Flocken
      async streuen(my) {
        const d = pickDoor();
        state = { act: "streuen", door: d };
        show("streuen", d);
        await sleep(900);
        if (my !== run) return;
        wiggle("jump");
        snowfall();
        schedule(12000 + Math.random() * 6000);
      },

      // rodelt auf dem Himbeer-Riegel quer durch eine Reihe
      async schlitten(my) {
        const row = doors().sort(() => Math.random() - .5)[0];
        const same = doors().filter((b) => Math.abs(b.offsetTop - row.offsetTop) < 4).sort((a, b) => a.offsetLeft - b.offsetLeft);
        const first = same[0], last = same[same.length - 1];
        state = { act: "schlitten", door: first };
        show("schlitten", first);
        el.style.left = `${-el.offsetWidth * 0.6}px`;
        await sleep(700);
        if (my !== run) return;
        el.classList.add("sliding");
        place("schlitten", last);
        el.style.left = `${calendar.offsetWidth - el.offsetWidth * 0.4}px`;
        state.door = last;
        await sleep(2700);
        if (my !== run) return;
        el.classList.remove("sliding");
        el.hidden = true;
        state = { act: "weg", door: null };
        schedule(2500);
      },

      // seilt sich von oben an einem Seil zu einem Türchen ab und klettert wieder hoch
      async abseilen(my) {
        const d = pickDoor();
        state = { act: "abseilen", door: d };
        show("haengen", d);
        el.dataset.pose = "haengen";
        el.classList.add("rope");
        el.getAnimations().forEach((a) => a.cancel());
        const fall = el.animate([{ transform: "translateY(-120vh)" }, { transform: "translateY(10px)", offset: .85 }, { transform: "none" }],
          { duration: 1600, easing: "cubic-bezier(.3,.7,.4,1)" });
        await fall.finished.catch(() => {});
        if (my !== run) return;
        await sleep(6000);
        if (my !== run) return;
        await el.animate([{ transform: "none" }, { transform: "translateY(-120vh)" }], { duration: 1400, easing: "ease-in", fill: "forwards" }).finished.catch(() => {});
        if (my !== run) return;
        el.classList.remove("rope");
        el.hidden = true;
        state = { act: "weg", door: null };
        schedule(1500);
      },

      halten() {
        const t = holdDoor();
        state = { act: "halten", door: t, tries: 0 };
        show("halten", t);
        if (t !== firstDoor()) schedule(30000); // gibt irgendwann von selbst auf (bei Türchen 1 nie)
      },

      async werfen(my) {
        const d = pickDoor();
        state = { act: "werfen", door: d };
        show("werfen", d);
        await sleep(2200);
        if (my !== run) return;
        throwSnowball();
        schedule(9000);
      },

      // Schnappt sich eine Zahl, läuft damit zu einem anderen Türchen und tauscht sie
      async klauen(my) {
        restoreSwap(false);
        const pool = closedDoors().filter((b) => b.dataset.day !== "24");
        if (pool.length < 2) return stay("sitzen");
        const t = todayDoor();
        const a = t && pool.includes(t) && Math.random() < 0.6 ? t : rand(pool);
        const b = rand(pool.filter((x) => x !== a));
        state = { act: "klauen", door: a, from: a };
        show("tragen", a);
        await sleep(800);
        if (my !== run) return;
        plate.textContent = label(a).textContent;
        plate.hidden = false;
        label(a).classList.add("is-stolen");
        plate.animate([{ opacity: 0, transform: "translate(-50%, 60%) scale(.4)" }, { opacity: 1, transform: "translate(-50%, 0)" }], { duration: 400 });
        await sleep(700);
        if (my !== run) return;
        el.classList.add("walking");
        place("tragen", b);
        state.door = b;
        await sleep(2300);
        if (my !== run) return;
        el.classList.remove("walking");
        const la = label(a), lb = label(b);
        [la.textContent, lb.textContent] = [lb.textContent, la.textContent];
        la.classList.remove("is-stolen");
        plate.hidden = true;
        [la, lb].forEach((l) => l.animate([{ transform: "scale(1.7)", opacity: .3 }, { transform: "none", opacity: 1 }], { duration: 600, easing: "cubic-bezier(.3,1.4,.5,1)" }));
        swapped = [a, b];
        wiggle("jump");
        await sleep(1400);
        if (my !== run) return;
        stay(rand(["sitzen", "haengen", "schlafen"]));
      }
    };

    function restoreSwap(reveal) {
      if (!swapped) return;
      const pair = swapped;
      swapped = null;
      pair.forEach((d) => {
        label(d).textContent = d.dataset.day;
        if (reveal) label(d).animate([{ transform: "rotateY(90deg)" }, { transform: "none" }], { duration: 500 });
      });
      if (reveal) showToast(rand(SWAP_LINES));
    }

    // Schneeflocken rieseln über den Kalender
    function snowfall() {
      const h = calendar.offsetHeight, w = calendar.offsetWidth;
      for (let i = 0; i < 46; i++) {
        const f = document.createElement("span");
        f.className = "flocke";
        f.textContent = Math.random() < .25 ? "♥" : "❄";
        f.style.left = `${Math.random() * w}px`;
        f.style.fontSize = `${10 + Math.random() * 14}px`;
        f.style.setProperty("--dx", `${(Math.random() - .5) * 80}px`);
        f.style.setProperty("--fall", `${h * (.7 + Math.random() * .3)}px`);
        f.style.animationDuration = `${2.6 + Math.random() * 2}s`;
        f.style.animationDelay = `${Math.random() * 1.2}s`;
        if (f.textContent === "♥") f.style.color = "#f2a0b4";
        calendar.appendChild(f);
        setTimeout(() => f.remove(), 5200);
      }
    }

    function throwSnowball() {
      const r = el.getBoundingClientRect();
      const sx = r.left + r.width * 0.8, sy = r.top + r.height * 0.27;
      const dx = innerWidth / 2 - sx, dy = innerHeight / 2 - sy;
      const ball = document.createElement("div");
      ball.className = "snowball";
      Object.assign(ball.style, { left: `${sx}px`, top: `${sy}px` });
      document.body.appendChild(ball);
      wiggle("jump");
      ball.animate([
        { transform: "translate(-50%, -50%) scale(.7)" },
        { transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.5 - 140}px)) scale(2.6)`, offset: .5 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(7)` }
      ], { duration: 750, easing: "ease-in" }).finished.then(() => { ball.remove(); splat(); });
    }

    function splat() {
      const s = document.createElement("div");
      s.className = "splat";
      s.innerHTML = SPLAT;
      document.body.appendChild(s);
      showToast(rand(SNOW_LINES));
      let gone = false;
      const remove = () => {
        if (gone) return;
        gone = true;
        s.animate([{ opacity: 1 }, { opacity: 0, transform: "translate(-50%, -30%) scale(1.05)" }], { duration: 700, fill: "forwards" })
          .finished.then(() => s.remove());
      };
      s.addEventListener("click", remove);
      setTimeout(remove, 2800);
    }

    el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!state) return;
      if (state.act === "halten") return onDoorClick(state.door);
      if (state.act === "klauen" && !plate.hidden) {
        // auf frischer Tat ertappt: Zahl zurück an ihren Platz
        run++;
        const cs = getComputedStyle(el);
        Object.assign(el.style, { left: cs.left, top: cs.top });
        el.classList.remove("walking");
        label(state.from).classList.remove("is-stolen");
        plate.hidden = true;
        wiggle("jump");
        showToast("Ertappt! Na gut, na gut … ich bring sie ja schon zurück.");
        return schedule(2000);
      }
      wiggle("jump");
      const own = POSE_LINES[state.act];
      showToast(rand(own && Math.random() < 0.5 ? own : LINES));
      schedule(1600);
    });

    addEventListener("resize", () => { if (state?.door) place(el.dataset.pose, state.door); });
    schedule(1300); // erst wenn die Türchen eingeblendet sind

    return {
      // zu oft an einem gesperrten Türchen gerüttelt: der Wichtel bewacht es
      guard(btn) {
        ++run;
        state = { act: "halten", door: btn, tries: 0, guard: true };
        show("halten", btn);
        schedule(7000);
      },
      // Test-Leiste: bestimmten Streich sofort starten
      play(act) {
        if (act === "halten" && !holdDoor()) return showToast("Halten geht nur, wenn das heutige Türchen noch zu ist.");
        clearTimeout(timer);
        lastAct = act;
        ACTIONS[act](++run);
      },
      // true = der Wichtel fängt den Klick ab (vertauschte Zahl oder Tür zuhalten)
      intercept(btn) {
        if (swapped?.includes(btn)) { restoreSwap(true); return true; }
        if (state?.act !== "halten" || state.door !== btn || btn.classList.contains("is-open") || btn.classList.contains("is-locked")) return false;
        state.tries++;
        if (state.tries < 3) {
          btn.classList.remove("shake");
          void btn.offsetWidth;
          btn.classList.add("shake");
          wiggle("struggle");
          showToast(HOLD_LINES[state.tries - 1]);
          return true;
        }
        // dritter Versuch: der Wichtel fliegt im hohen Bogen davon
        showToast(HOLD_LINES[2]);
        el.classList.remove("struggle");
        el.animate([
          { transform: "none", opacity: 1 },
          { transform: "translate(60px, -160px) rotate(260deg) scale(.8)", opacity: 1, offset: .5 },
          { transform: "translate(140px, -40px) rotate(720deg) scale(.3)", opacity: 0 }
        ], { duration: 1200, easing: "ease-out", fill: "forwards" });
        state = { act: "weg", door: null };
        schedule(9000);
        return false;
      },
      // nach Öffnen/Schließen/Datumswechsel: passt der aktuelle Streich noch?
      update() {
        if (!state) return;
        if (state.act === "halten" && !state.guard && state.door !== holdDoor()) schedule(600);
        else if (state.act !== "klauen" && state.door?.classList.contains("is-open")) schedule(400);
      }
    };
  }

  // Um Mitternacht automatisch aktualisieren
  setInterval(refresh, 60000);

  // --- Test-Leiste (nur für Codes mit "testmodus": true) ----------------
  if (testmode) {
    const bar = document.getElementById("testbar");
    const dateInput = document.getElementById("test-date");
    const pad = (n) => String(n).padStart(2, "0");
    const toValue = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    dateInput.value = toValue(now());
    bar.hidden = false;
    // Auf dem Handy eingeklappt starten; Tipp auf „Testmodus“ klappt auf/zu
    if (innerWidth <= 700) bar.classList.add("is-min");
    bar.querySelector(".testbar-label").addEventListener("click", () => bar.classList.toggle("is-min"));

    dateInput.addEventListener("change", () => {
      const d = dateInput.value && new Date(`${dateInput.value}T12:00:00`);
      simulated = d && !isNaN(d) ? d : null;
      if (!simulated) dateInput.value = toValue(now());
      refresh();
    });
    document.getElementById("test-today").addEventListener("click", () => {
      simulated = null;
      dateInput.value = toValue(now());
      refresh();
    });
    const prank = document.getElementById("test-wichtel");
    if (wichtel) {
      prank.addEventListener("change", () => {
        if (prank.value) wichtel.play(prank.value);
        prank.value = "";
      });
    } else {
      prank.hidden = true;
    }
    document.getElementById("test-reset").addEventListener("click", () => {
      opened.clear();
      saveOpened();
      refresh();
    });
  }

  // --- Toast -------------------------------------------------------------
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  // --- Modal -------------------------------------------------------------
  const modal = document.getElementById("modal");
  function openModal(day) {
    const c = CONFIG.days[day] || CONFIG.placeholder;
    const sceneSlot = document.getElementById("modal-scene");
    sceneSlot.innerHTML = "";
    if (c.scene?.length) sceneSlot.appendChild(buildSceneLayout(c.scene));
    sceneSlot.hidden = !c.scene?.length;
    document.getElementById("modal-day").textContent = `${day}. Dezember`;
    document.getElementById("modal-title").textContent = c.title || "";
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    if (c.image) {
      const img = document.createElement("img");
      img.src = c.image;
      img.alt = c.title || `Türchen ${day}`;
      body.appendChild(img);
    }
    if (c.text) {
      const p = document.createElement("div");
      p.className = "modal-text";
      p.innerHTML = c.text;
      body.appendChild(p);
    }
    modal.showModal();
  }
  document.getElementById("modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  // --- Herzchen beim Öffnen ---------------------------------------------
  function burstHearts(el) {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 14; i++) {
      const h = document.createElement("span");
      h.className = "burst-heart";
      h.textContent = "♥";
      const angle = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 90;
      h.style.left = `${cx}px`;
      h.style.top = `${cy}px`;
      h.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      h.style.setProperty("--dy", `${Math.sin(angle) * dist - 40}px`);
      h.style.fontSize = `${12 + Math.random() * 16}px`;
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1400);
    }
  }

  } // Ende startCalendar

  // --- Schnee & Herzen im Hintergrund -----------------------------------
  function startSnow() {
  const canvas = document.getElementById("snow");
  const ctx = canvas.getContext("2d");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flakes = [];
  function resize() {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    const count = Math.min(120, Math.floor(innerWidth / 10));
    flakes = Array.from({ length: count }, () => newFlake(true));
  }
  function newFlake(anywhere) {
    const heart = Math.random() < 0.12;
    return {
      x: Math.random() * innerWidth,
      y: anywhere ? Math.random() * innerHeight : -10,
      r: heart ? 6 + Math.random() * 6 : 1 + Math.random() * 2.4,
      vy: 0.3 + Math.random() * 0.8,
      sway: Math.random() * Math.PI * 2,
      a: 0.35 + Math.random() * 0.5,
      heart
    };
  }
  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const f of flakes) {
      f.y += f.vy;
      f.sway += 0.01;
      const x = f.x + Math.sin(f.sway) * 12;
      if (f.heart) {
        ctx.fillStyle = `rgba(240, 150, 170, ${f.a * 0.7})`;
        ctx.font = `${f.r * 2}px serif`;
        ctx.fillText("♥", x, f.y);
      } else {
        ctx.fillStyle = `rgba(255, 245, 240, ${f.a})`;
        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (f.y > innerHeight + 20) Object.assign(f, newFlake(false));
    }
    requestAnimationFrame(tick);
  }
  addEventListener("resize", resize);
  resize();
  if (!reduceMotion) tick();
  }
})();
