(() => {
  const STORAGE_KEY = "tapmonika_universal_v1";

  const CAT_PROFILES = {
    simba: { id: "simba", name: "Симбочка", roleText: "Симбочка • Пушистый котик", photos: ["images/simba.jpg", "images/monika_01.jpg", "images/zima_01.jpg"], tapGain: 2 },
    "kitten-1": { id: "kitten-1", name: "Котенок №1", roleText: "Котенок №1 • Любознательный малыш", photos: ["images/zima_01.jpg", "images/monika_02.jpg", "images/simba.jpg"], tapGain: 2 },
    monika: { id: "monika", name: "Моника", roleText: "Моника • Главная кошка проекта", photos: ["images/monika_01.jpg", "images/monika_02.jpg", "images/monika_03.jpg", "images/monika_04.jpg", "images/monika_05.jpg", "images/monika_06.jpg", "images/monika_07.jpg", "images/monika_08.jpg"], tapGain: 3 },
    sarabi: { id: "sarabi", name: "Сараби", roleText: "Сараби • Спокойная хранительница уюта", photos: ["images/sarabi_01.jpg", "images/monika_03.jpg", "images/zima_01.jpg"], tapGain: 2 },
    fortuna: { id: "fortuna", name: "Фортуна", roleText: "Фортуна • Кошка удачи и бонусов", photos: ["images/zima_01.jpg", "images/monika_04.jpg", "images/sarabi_01.jpg"], tapGain: 3 }
  };

  const DEFAULT_SETTINGS = {
    uiScale: "1",
    toastEnabled: true,
    animationsEnabled: true,
    energyHudEnabled: true,
    ecoMode: false,
    activityLogEnabled: false,
    hintsEnabled: true,
    autoPauseAudio: true,
    hapticsEnabled: true,
    hapticsStrength: "medium",
    photoMode: "sequential"
  };

  const state = {
    activeCat: "simba",
    activeView: "view-paws",
    nickname: "Лёня",
    coins: 0,
    energy: 100,
    maxEnergy: 100,
    energyRegenPerSec: 5,
    tailFur: 1000,
    tailFurMax: 1000,
    bgVariant: 0,
    photoIndexByCat: { simba: 0, "kitten-1": 0, monika: 0, sarabi: 0, fortuna: 0 },
    tapsByCat: { simba: 0, "kitten-1": 0, monika: 0, sarabi: 0, fortuna: 0 },
    settings: { ...DEFAULT_SETTINGS },
    logs: []
  };

  const byId = (id) => document.getElementById(id);
  const navItems = document.querySelectorAll(".nav-item");
  const viewSections = document.querySelectorAll(".view-section");
  const miniTags = document.querySelectorAll(".mini-tag");
  const bgMusicPlayer = byId("bgMusicPlayer");
  const coinDropLayer = byId("coinDropLayer");
  const toastContainer = byId("toastContainer");
  const preloadedCache = new Set();

  const BG_THEMES = [
    "",
    "linear-gradient(160deg, #1d1929 0%, #2b1d36 60%, #15121d 100%)",
    "linear-gradient(160deg, #17202e 0%, #212c42 65%, #111622 100%)",
    "linear-gradient(160deg, #2b1e26 0%, #3b242c 65%, #1a1116 100%)"
  ];

  function showToast(msg) {
    if (!state.settings.toastEnabled || !toastContainer) return;
    const el = document.createElement("div");
    el.className = "toast-msg";
    el.textContent = msg;
    toastContainer.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  function addLog(msg) {
    const time = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    state.logs.unshift(`[${time}] ${msg}`);
    if (state.logs.length > 30) state.logs.length = 30;
    renderLogs();
  }

  function renderLogs() {
    const list = byId("eventsList");
    if (!list) return;
    list.innerHTML = "";
    state.logs.forEach((entry) => {
      const li = document.createElement("li");
      li.textContent = entry;
      list.appendChild(li);
    });
  }

  function getCurrentCat() { return CAT_PROFILES[state.activeCat] || CAT_PROFILES.simba; }
  function getPhotoIndex(cat) {
    const list = cat.photos && cat.photos.length ? cat.photos : ["images/monika_01.jpg"];
    return Number(state.photoIndexByCat[cat.id] || 0) % list.length;
  }
  function getCurrentCatPhoto(cat) {
    const list = cat.photos && cat.photos.length ? cat.photos : ["images/monika_01.jpg"];
    return list[getPhotoIndex(cat)];
  }

  function cycleCatPhoto(catId = state.activeCat) {
    const cat = CAT_PROFILES[catId] || CAT_PROFILES.simba;
    const list = cat.photos && cat.photos.length ? cat.photos : ["images/monika_01.jpg"];
    const cur = Number(state.photoIndexByCat[cat.id] || 0);
    if (state.settings.photoMode === "random" && list.length > 1) {
      let next = Math.floor(Math.random() * list.length);
      if (next === cur) next = (cur + 1) % list.length;
      state.photoIndexByCat[cat.id] = next;
    } else {
      state.photoIndexByCat[cat.id] = (cur + 1) % list.length;
    }
  }

  function preloadCatPhotos(cat) {
    (cat.photos || []).forEach((src) => {
      if (preloadedCache.has(src)) return;
      preloadedCache.add(src);
      const img = new Image();
      img.src = src;
    });
  }

  function applyCatImage(cat) {
    preloadCatPhotos(cat);
    const img = byId("mainCatImg");
    if (!img) return;
    const list = cat.photos && cat.photos.length ? cat.photos : ["images/monika_01.jpg"];
    const chosen = getCurrentCatPhoto(cat);
    const fallback = list.find((s) => s !== chosen) || "images/monika_01.jpg";
    img.alt = cat.name;
    img.onerror = () => {
      if (img.getAttribute("src") !== fallback) {
        img.onerror = null;
        img.src = fallback;
      }
    };
    img.src = chosen;
  }

  function spawnCoins(count = 5) {
    if (!state.settings.animationsEnabled || !coinDropLayer) return;
    for (let i = 0; i < count; i += 1) {
      const c = document.createElement("span");
      c.className = "coin-item";
      c.style.left = `${Math.max(5, Math.min(95, Math.random() * 100))}%`;
      c.style.animationDelay = `${i * 0.05}s`;
      coinDropLayer.appendChild(c);
      setTimeout(() => c.remove(), 1100);
    }
  }

  function triggerHaptic(pattern = "tap") {
    if (!state.settings.hapticsEnabled) return;
    const d = state.settings.hapticsStrength === "strong" ? 35 : state.settings.hapticsStrength === "light" ? 10 : 20;
    if (typeof navigator.vibrate === "function") {
      try { navigator.vibrate(pattern === "bonus" ? [d, 20, d] : d); } catch (_) {}
    }
  }

  function saveToStorage(notify = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (notify) { showToast("Сохранение обновлено"); addLog("Сохранение записано"); }
    } catch (_) {}
  }

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p.activeCat && CAT_PROFILES[p.activeCat]) state.activeCat = p.activeCat;
      if (typeof p.activeView === "string") state.activeView = p.activeView;
      if (typeof p.nickname === "string" && p.nickname.trim()) state.nickname = p.nickname.trim();
      if (typeof p.coins === "number") state.coins = p.coins;
      if (typeof p.energy === "number") state.energy = p.energy;
      if (typeof p.tailFur === "number") state.tailFur = p.tailFur;
      if (typeof p.bgVariant === "number") state.bgVariant = p.bgVariant;
      if (p.photoIndexByCat && typeof p.photoIndexByCat === "object") state.photoIndexByCat = { ...state.photoIndexByCat, ...p.photoIndexByCat };
      if (p.tapsByCat && typeof p.tapsByCat === "object") state.tapsByCat = { ...state.tapsByCat, ...p.tapsByCat };
      if (p.settings && typeof p.settings === "object") state.settings = { ...DEFAULT_SETTINGS, ...p.settings };
      if (Array.isArray(p.logs)) state.logs = p.logs.slice(0, 30);
    } catch (_) {}
  }

  function applySettingsToDom() {
    const s = state.settings;
    document.body.classList.remove("ui-scale-075", "ui-scale-085", "ui-scale-1");
    document.body.classList.add(s.uiScale === "0.85" ? "ui-scale-085" : s.uiScale === "0.75" ? "ui-scale-075" : "ui-scale-1");
    document.body.classList.toggle("no-animations", !s.animationsEnabled);
    document.body.classList.toggle("hide-energy-hud", !s.energyHudEnabled);
    document.body.classList.toggle("eco-mode", Boolean(s.ecoMode));
    document.body.classList.toggle("hide-hints", !s.hintsEnabled);
    byId("eventsPanel")?.classList.toggle("is-hidden", !s.activityLogEnabled);
    const shell = document.querySelector(".app-shell");
    if (shell) shell.style.background = BG_THEMES[state.bgVariant % BG_THEMES.length] || "";
    if (byId("uiScaleSelect")) byId("uiScaleSelect").value = s.uiScale;
    if (byId("toggleToast")) byId("toggleToast").checked = Boolean(s.toastEnabled);
    if (byId("toggleAnimations")) byId("toggleAnimations").checked = Boolean(s.animationsEnabled);
    if (byId("toggleEnergyHud")) byId("toggleEnergyHud").checked = Boolean(s.energyHudEnabled);
    if (byId("toggleEcoMode")) byId("toggleEcoMode").checked = Boolean(s.ecoMode);
    if (byId("toggleActivityLog")) byId("toggleActivityLog").checked = Boolean(s.activityLogEnabled);
    if (byId("toggleHints")) byId("toggleHints").checked = Boolean(s.hintsEnabled);
    if (byId("toggleAutoPauseAudio")) byId("toggleAutoPauseAudio").checked = Boolean(s.autoPauseAudio);
    if (byId("toggleHaptics")) byId("toggleHaptics").checked = Boolean(s.hapticsEnabled);
    if (byId("hapticsStrengthSelect")) byId("hapticsStrengthSelect").value = s.hapticsStrength;
  }

  function switchView(viewId) {
    const exists = Array.from(viewSections).some((sec) => sec.id === viewId);
    state.activeView = exists ? viewId : "view-paws";
    viewSections.forEach((sec) => sec.classList.toggle("active", sec.id === state.activeView));
    navItems.forEach((btn) => btn.classList.toggle("active", btn.dataset.view === state.activeView));
  }

  function renderAll() {
    const cat = getCurrentCat();
    const gain = cat.tapGain || 2;
    const catTaps = Number(state.tapsByCat[cat.id] || 0);
    if (byId("catProfileSelect")) byId("catProfileSelect").value = cat.id;
    if (byId("catAgeInfo")) byId("catAgeInfo").textContent = `${cat.roleText} • кадр ${getPhotoIndex(cat) + 1}/${cat.photos.length} • тапов: ${catTaps}`;
    applyCatImage(cat);
    miniTags.forEach((t) => t.classList.toggle("active", t.dataset.cat === cat.id));
    if (byId("incomeSummary")) byId("incomeSummary").textContent = `Монеты Tapmonica: ${state.coins} • +${gain} за тап (${state.nickname})`;
    if (byId("nightModeBadge")) byId("nightModeBadge").textContent = `Монеты Tapmonica: ${state.coins}`;
    if (byId("tailProgressText")) byId("tailProgressText").textContent = `Шерсть хвостика ${state.tailFur} / ${state.tailFurMax}`;
    if (byId("energyRegenText")) byId("energyRegenText").innerHTML = `Энергия: +${state.energyRegenPerSec}/с • Запас: <span id="energyCurrent">${Math.floor(state.energy)}</span>`;
    renderLogs();
  }

  function performTap(fromSpace = false) {
    if (state.energy < 1) { showToast("Мало энергии — восстанови её во «Вкусняшках»"); return; }
    state.energy = Math.max(0, state.energy - 1);
    state.coins += getCurrentCat().tapGain || 2;
    state.tapsByCat[state.activeCat] = Number(state.tapsByCat[state.activeCat] || 0) + 1;
    state.tailFur = Math.max(100, state.tailFur - 1);
    cycleCatPhoto(state.activeCat);
    const btn = byId("tapAvatarBtn");
    if (btn) {
      const cls = fromSpace ? "is-space-tapped" : "is-tapped";
      btn.classList.add(cls);
      setTimeout(() => btn.classList.remove(cls), 130);
      if (!fromSpace) spawnCoins(4);
    }
    triggerHaptic("tap");
    renderAll();
    saveToStorage(false);
  }

  // Запуск и пауза tap_sound ТОЛЬКО по кнопке «Музыка»
  async function toggleTapSoundMusic() {
    if (!bgMusicPlayer) return;
    const btn = byId("btnTopMusic");
    try {
      if (bgMusicPlayer.paused) {
        await bgMusicPlayer.play();
        btn?.classList.add("is-active");
        showToast("Музыка tap_sound включена");
        addLog("Включена музыка tap_sound");
      } else {
        bgMusicPlayer.pause();
        btn?.classList.remove("is-active");
        showToast("Музыка tap_sound выключена");
        addLog("Выключена музыка tap_sound");
      }
    } catch (_) {
      showToast("Не удалось запустить audio/tap_sound.mp3");
    }
  }

  byId("catProfileSelect")?.addEventListener("change", (e) => { state.activeCat = e.target.value; cycleCatPhoto(state.activeCat); renderAll(); saveToStorage(false); });
  byId("btnTopBg")?.addEventListener("click", () => { state.bgVariant = (state.bgVariant + 1) % BG_THEMES.length; applySettingsToDom(); showToast(`Сменён фон (#${state.bgVariant + 1})`); saveToStorage(false); });
  byId("btnTopMusic")?.addEventListener("click", toggleTapSoundMusic);
  byId("btnToggleMusic")?.addEventListener("click", toggleTapSoundMusic);
  byId("btnTopNew")?.addEventListener("click", () => { state.activeCat = "simba"; state.coins = 0; state.energy = state.maxEnergy; state.tailFur = state.tailFurMax; renderAll(); saveToStorage(false); showToast("Новый профиль готов"); });
  miniTags.forEach((t) => t.addEventListener("click", () => { if (CAT_PROFILES[t.dataset.cat]) { state.activeCat = t.dataset.cat; cycleCatPhoto(state.activeCat); renderAll(); saveToStorage(false); } }));
  byId("tapAvatarBtn")?.addEventListener("click", () => performTap(false));
  byId("btnNextPhoto")?.addEventListener("click", () => { cycleCatPhoto(state.activeCat); renderAll(); saveToStorage(false); });
  byId("btnMood")?.addEventListener("click", () => { state.settings.photoMode = state.settings.photoMode === "sequential" ? "random" : "sequential"; showToast(state.settings.photoMode === "random" ? "Режим кадров: случайные" : "Режим кадров: по порядку"); saveToStorage(false); });
  byId("btnCatBonus")?.addEventListener("click", () => { state.coins += 15; cycleCatPhoto(state.activeCat); spawnCoins(6); triggerHaptic("bonus"); renderAll(); saveToStorage(false); showToast("+15 монет Tapmonica"); });
  byId("btnVaultPulse")?.addEventListener("click", () => showToast(`Баланс Tapmonica: ${state.coins} монет`));
  byId("btnManifest")?.addEventListener("click", () => showToast("TapMonika Studio Edition • Universal"));
  byId("btnHideEvents")?.addEventListener("click", () => { state.settings.activityLogEnabled = false; applySettingsToDom(); saveToStorage(false); });
  byId("btnGiveTreat")?.addEventListener("click", () => { state.coins += 25; cycleCatPhoto(state.activeCat); spawnCoins(8); triggerHaptic("bonus"); renderAll(); saveToStorage(false); showToast("+25 монет Tapmonica"); });
  byId("btnRefillEnergy")?.addEventListener("click", () => { state.energy = state.maxEnergy; renderAll(); saveToStorage(false); showToast("Энергия восстановлена"); });
  byId("btnRestartSaveNow")?.addEventListener("click", () => saveToStorage(true));
  byId("btnRestartExport")?.addEventListener("click", () => { if (byId("saveTransferBox")) byId("saveTransferBox").value = JSON.stringify(state); showToast("Код сохранения выведен"); });
  byId("btnRestartImport")?.addEventListener("click", () => {
    try {
      const box = byId("saveTransferBox");
      if (!box || !box.value.trim()) return;
      const imp = JSON.parse(box.value.trim());
      if (typeof imp.coins === "number") state.coins = imp.coins;
      if (imp.activeCat && CAT_PROFILES[imp.activeCat]) state.activeCat = imp.activeCat;
      if (imp.tapsByCat && typeof imp.tapsByCat === "object") state.tapsByCat = { ...state.tapsByCat, ...imp.tapsByCat };
      renderAll(); saveToStorage(false); showToast("Сохранение импортировано");
    } catch (_) { showToast("Некорректный код"); }
  });
  byId("btnRestartResetSettings")?.addEventListener("click", () => { state.settings = { ...DEFAULT_SETTINGS }; state.bgVariant = 0; applySettingsToDom(); saveToStorage(false); showToast("Настройки сброшены"); });
  byId("btnRestartClearCache")?.addEventListener("click", () => { state.logs = []; preloadedCache.clear(); renderLogs(); saveToStorage(false); showToast("Кэш очищен"); });
  byId("btnRestartResetProgress")?.addEventListener("click", () => { state.coins = 0; state.energy = state.maxEnergy; state.tailFur = state.tailFurMax; state.tapsByCat = { simba: 0, "kitten-1": 0, monika: 0, sarabi: 0, fortuna: 0 }; renderAll(); saveToStorage(false); showToast("Монеты и тапы сброшены"); });
  document.querySelectorAll("[data-pick-cat]").forEach((b) => b.addEventListener("click", () => { if (CAT_PROFILES[b.dataset.pickCat]) { state.activeCat = b.dataset.pickCat; cycleCatPhoto(state.activeCat); switchView("view-paws"); renderAll(); saveToStorage(false); } }));
  byId("btnCheckAssets")?.addEventListener("click", () => {
    const cat = getCurrentCat();
    if (byId("diagnosticsOutput")) {
      byId("diagnosticsOutput").textContent = `Сборка: TapMonika Studio Edition (Universal)
Котик: ${cat.name}
Тапов по котику: ${Number(state.tapsByCat[cat.id] || 0)}
Кадр: ${getCurrentCatPhoto(cat)} (${getPhotoIndex(cat) + 1}/${cat.photos.length})
Монет: ${state.coins}`;
    }
  });
  byId("btnFriendRename")?.addEventListener("click", () => { const n = window.prompt("Новый ник:", state.nickname); if (n && n.trim()) { state.nickname = n.trim(); renderAll(); saveToStorage(false); } });
  byId("btnFriendNewProfile")?.addEventListener("click", () => { state.activeCat = "simba"; switchView("view-paws"); renderAll(); saveToStorage(false); });
  byId("btnOpenBox")?.addEventListener("click", () => { state.coins += 50; cycleCatPhoto(state.activeCat); spawnCoins(10); triggerHaptic("bonus"); renderAll(); saveToStorage(false); showToast("+50 монет Tapmonica"); });
  byId("presetSilent")?.addEventListener("click", () => { state.settings.hapticsEnabled = false; state.settings.toastEnabled = false; applySettingsToDom(); saveToStorage(false); });
  byId("presetGaming")?.addEventListener("click", () => { state.settings.animationsEnabled = true; state.settings.hapticsEnabled = true; state.settings.toastEnabled = true; state.settings.ecoMode = false; applySettingsToDom(); saveToStorage(false); });
  byId("presetCompact")?.addEventListener("click", () => { state.settings.uiScale = "0.75"; state.settings.hintsEnabled = false; applySettingsToDom(); saveToStorage(false); });
  byId("uiScaleSelect")?.addEventListener("change", (e) => { state.settings.uiScale = e.target.value; applySettingsToDom(); saveToStorage(false); });
  byId("toggleToast")?.addEventListener("change", (e) => { state.settings.toastEnabled = e.target.checked; saveToStorage(false); });
  byId("toggleAnimations")?.addEventListener("change", (e) => { state.settings.animationsEnabled = e.target.checked; applySettingsToDom(); saveToStorage(false); });
  byId("toggleEnergyHud")?.addEventListener("change", (e) => { state.settings.energyHudEnabled = e.target.checked; applySettingsToDom(); saveToStorage(false); });
  byId("toggleEcoMode")?.addEventListener("change", (e) => { state.settings.ecoMode = e.target.checked; applySettingsToDom(); saveToStorage(false); });
  byId("toggleActivityLog")?.addEventListener("change", (e) => { state.settings.activityLogEnabled = e.target.checked; applySettingsToDom(); saveToStorage(false); });
  byId("toggleHints")?.addEventListener("change", (e) => { state.settings.hintsEnabled = e.target.checked; applySettingsToDom(); saveToStorage(false); });
  byId("toggleAutoPauseAudio")?.addEventListener("change", (e) => { state.settings.autoPauseAudio = e.target.checked; saveToStorage(false); });
  byId("toggleHaptics")?.addEventListener("change", (e) => { state.settings.hapticsEnabled = e.target.checked; saveToStorage(false); });
  byId("hapticsStrengthSelect")?.addEventListener("change", (e) => { state.settings.hapticsStrength = e.target.value; saveToStorage(false); });

  navItems.forEach((btn) => btn.addEventListener("click", () => switchView(btn.dataset.view)));

  document.addEventListener("keydown", (event) => {
    if (event.code !== "Space") return;
    const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : "";
    if (tag === "textarea" || tag === "input" || tag === "select") return;
    event.preventDefault();
    performTap(true);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state.settings.autoPauseAudio && bgMusicPlayer && !bgMusicPlayer.paused) {
      bgMusicPlayer.pause();
      byId("btnTopMusic")?.classList.remove("is-active");
    }
  });

  setInterval(() => {
    if (state.energy < state.maxEnergy) {
      state.energy = Math.min(state.maxEnergy, state.energy + state.energyRegenPerSec);
      renderAll();
    }
  }, 1000);

  loadFromStorage();
  applySettingsToDom();
  switchView(state.activeView);
  renderAll();
})();
