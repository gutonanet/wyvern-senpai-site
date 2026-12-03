import {
  computeSingleHit,
  getBiomes,
  getBosses,
  getCharacters,
  getGalleryItems,
  getHeroes,
  getNeighborCoords,
  getRoulettePrizes,
  getSlimes,
  getStudioProjects,
  getWeapons,
} from "./chroma-data.js?v=20261203b";
import {
  applyDomTranslations,
  detectInitialLocale,
  getActiveLocale,
  initLanguagePicker,
  setActiveLocale,
  t,
} from "./site-i18n.js?v=20261203b";

const assetBase = document.body.dataset.assetBase || "./assets/";
const rootBase = document.body.dataset.rootBase || "./";

function assetUrl(subpath) {
  return `${assetBase}${subpath}`;
}

function rootUrl(subpath) {
  return `${rootBase}${subpath}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* ==========================================================================
   1. Navegação Mobile
   ========================================================================== */
function initMobileNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const drawer = document.querySelector("[data-nav-drawer]");
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  drawer.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* ==========================================================================
   2. Catálogo Escalável de Projetos do Estúdio
   ========================================================================== */
function renderStudioProjects(locale) {
  const container = document.getElementById("studio-projects-grid");
  if (!container) return;

  container.innerHTML = getStudioProjects(locale).map((project) => {
    const coverHtml = project.cover
      ? `<img class="project-cover" src="${assetUrl(project.cover)}" alt="${escapeHtml(project.title)}" loading="lazy">`
      : `<div class="project-placeholder">
          <div>
            <img class="pixel-art" src="${assetUrl(project.icon)}" alt="" width="56" height="56" style="margin:0 auto 0.5rem;object-fit:contain;">
            <strong style="color:var(--gold-bright);display:block;font-size:0.9rem;">${escapeHtml(project.status)}</strong>
            <span style="color:var(--text-muted);font-size:0.8rem;">${escapeHtml(project.genre)}</span>
          </div>
        </div>`;

    const actionsHtml = project.hubPath
      ? `<div class="hero-actions" style="margin:0.25rem 0 0;">
          <a class="btn btn-primary btn-sm" href="${rootUrl(project.playPath)}">${escapeHtml(t("proj.btnDemo", null, locale))}</a>
          ${project.storeUrl ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.storeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("proj.btnStore", null, locale))}</a>` : ""}
          <a class="btn btn-secondary btn-sm" href="${rootUrl(project.hubPath)}">${escapeHtml(t("proj.btnHub", null, locale))}</a>
          <a class="btn btn-secondary btn-sm" href="${rootUrl(project.privacyPath)}">${escapeHtml(t("proj.btnPrivacy", null, locale))}</a>
        </div>`
      : `<div class="badge-row"><span class="badge">${escapeHtml(project.status)}</span></div>`;

    return `
      <article class="stone-card ${project.statusTone === "gold" ? "gold-frame" : ""} project-card">
        ${coverHtml}
        <div class="project-body">
          <div class="badge-row" style="margin-bottom:0.55rem;">
            <span class="badge ${project.statusTone === "gold" ? "badge-gold" : ""}">${escapeHtml(project.status)}</span>
            ${project.platforms.map((p) => `<span class="badge">${escapeHtml(p)}</span>`).join("")}
          </div>
          <h3 class="biome-title">${escapeHtml(project.title)}</h3>
          <p class="biome-desc" style="margin-top:0.35rem;">${escapeHtml(project.tagline)}</p>
        </div>
        ${actionsHtml}
      </article>
    `;
  }).join("");
}

/* ==========================================================================
   3. Personagens, Biomas, Chefes, Slimes & Roleta
   ========================================================================== */
function renderCharacters(locale) {
  const container = document.getElementById("characters-grid");
  if (!container) return;

  container.innerHTML = getCharacters(locale).map((char) => `
    <article class="stone-card character-card">
      <div class="character-head">
        <div class="sprite-stage">
          <img class="pixel-art" src="${assetUrl(char.sprite)}" alt="${escapeHtml(char.name)}" loading="lazy">
        </div>
        <div>
          <h3 class="character-name">${escapeHtml(char.name)}</h3>
          <p class="character-role">${escapeHtml(char.role)}</p>
        </div>
      </div>
      <p class="character-bio">${escapeHtml(char.bio)}</p>
      <div class="badge-row">
        ${char.badges.map((b) => `<span class="badge badge-gold">${escapeHtml(b)}</span>`).join("")}
      </div>
    </article>
  `).join("");
}

function renderBiomes(locale) {
  const container = document.getElementById("biomes-grid");
  if (!container) return;

  container.innerHTML = getBiomes(locale).map((biome) => `
    <article class="stone-card biome-card">
      <div class="biome-media">
        <img src="${assetUrl(biome.scene)}" alt="${escapeHtml(biome.name)}" loading="lazy">
        <span class="biome-range">${escapeHtml(biome.levels)}</span>
        ${biome.bossSprite ? `
          <div class="biome-boss-badge" title="${escapeHtml(biome.bossName)}">
            <img class="pixel-art" src="${assetUrl(biome.bossSprite)}" alt="${escapeHtml(biome.bossName)}" loading="lazy">
          </div>
        ` : ""}
      </div>
      <div class="biome-body">
        <h3 class="biome-title">${escapeHtml(biome.name)}</h3>
        <p class="biome-desc">${escapeHtml(biome.description)}</p>
        <p class="biome-meta">${escapeHtml(biome.bossName)}</p>
      </div>
    </article>
  `).join("");
}

function renderBossesTable(locale) {
  const tbody = document.getElementById("bosses-table-body");
  if (!tbody) return;

  tbody.innerHTML = getBosses(locale).map((boss) => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <img class="pixel-art" src="${assetUrl(boss.sprite)}" alt="${escapeHtml(boss.name)}" width="40" height="40" style="object-fit:contain;" loading="lazy">
          <strong>${escapeHtml(boss.name)}</strong>
        </div>
      </td>
      <td><span class="badge badge-gold">${escapeHtml(boss.biome)}</span></td>
      <td><strong>${boss.hp} HP</strong></td>
      <td>${escapeHtml(boss.miss)}</td>
      <td>${escapeHtml(boss.weakness)}</td>
    </tr>
  `).join("");
}

function renderSlimeDex(locale) {
  const container = document.getElementById("slime-dex-grid");
  if (!container) return;

  container.innerHTML = getSlimes(locale).map((slime) => `
    <article class="slime-dex-card">
      <img class="pixel-art" src="${assetUrl(slime.img)}" alt="${escapeHtml(slime.name)}" loading="lazy">
      <div>
        <h4>${escapeHtml(slime.name)} <span style="color:var(--gold-bright);font-family:var(--font-mono);font-size:0.76rem;">(${slime.hp} HP)</span></h4>
        <p>${escapeHtml(slime.rule)}</p>
      </div>
    </article>
  `).join("");
}

function renderRoulettePrizes(locale) {
  const container = document.getElementById("roulette-prizes-grid");
  if (!container) return;

  const subText = escapeHtml(t("roulette.itemSub", null, locale));
  container.innerHTML = getRoulettePrizes(locale).map((prize) => `
    <div class="slime-dex-card">
      <img class="pixel-art" src="${assetUrl(prize.img)}" alt="${escapeHtml(prize.label)}" loading="lazy">
      <div>
        <h4>${escapeHtml(prize.label)}</h4>
        <p>${subText}</p>
      </div>
    </div>
  `).join("");
}

/* ==========================================================================
   4. Abas do Tutorial Completo
   ========================================================================== */
function initTutorialTabs() {
  const tabButtons = Array.from(document.querySelectorAll("[data-tutorial-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-tutorial-panel]"));
  if (!tabButtons.length || !panels.length) return;

  const activate = (targetId) => {
    for (const btn of tabButtons) {
      const selected = btn.dataset.tutorialTab === targetId;
      btn.setAttribute("aria-selected", String(selected));
      btn.tabIndex = selected ? 0 : -1;
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.tutorialPanel !== targetId;
    }
  };

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => activate(btn.dataset.tutorialTab));
    btn.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const dir = event.key === "ArrowRight" ? 1 : -1;
      const next = tabButtons[(idx + dir + tabButtons.length) % tabButtons.length];
      activate(next.dataset.tutorialTab);
      next.focus();
    });
  });
}

/* ==========================================================================
   5. Simulador Interativo 5x5 (Fiel a CombatRules & GridState)
   ========================================================================== */
const SCENARIOS = {
  beach: { labelKey: "sim.scenarioBeach", pool: ["fire", "water", "earth", "wind"], reserve: 10, stars: 2 },
  savanna: { labelKey: "sim.scenarioSavanna", pool: ["fire", "water", "earth", "wind", "stone", "vegetable"], reserve: 12, stars: 4 },
  cave: { labelKey: "sim.scenarioCave", pool: ["water", "wind", "fire", "earth", "yellow_gem", "blue_gem", "purple_gem", "pink_gem"], reserve: 15, stars: 6 },
  vulcan: { labelKey: "sim.scenarioVulcan", pool: ["fire", "earth", "water", "wind", "lava", "ice"], reserve: 15, stars: 8 },
};

function initCombatSimulator(initialLocale) {
  const root = document.getElementById("combat-simulator");
  if (!root) return { refreshLocale() {} };

  const heroContainer = root.querySelector("[data-sim-heroes]");
  const gemContainer = root.querySelector("[data-sim-gems]");
  const scenarioSelect = root.querySelector("[data-sim-scenario]");
  const specialBtn = root.querySelector("[data-sim-special]");
  const critBtn = root.querySelector("[data-sim-crit]");
  const resetBtn = root.querySelector("[data-sim-reset]");
  const gridEl = root.querySelector("[data-sim-grid]");
  const hudEl = root.querySelector("[data-sim-hud]");
  const previewEl = root.querySelector("[data-sim-preview]");
  const logEl = root.querySelector("[data-sim-log]");

  const state = {
    locale: initialLocale,
    heroId: "lara",
    weaponId: "fire",
    scenarioId: "beach",
    forceCrit: false,
    stars: 2,
    moves: 0,
    score: 0,
    board: [],
    reserve: [],
    hoveredIndex: null,
    logs: [],
  };

  function dictMaps() {
    const heroes = getHeroes(state.locale);
    const weapons = getWeapons(state.locale);
    const slimes = getSlimes(state.locale);
    return {
      heroes,
      weapons,
      slimeById: Object.fromEntries(slimes.map((s) => [s.id, s])),
      weaponById: Object.fromEntries(weapons.map((w) => [w.id, w])),
    };
  }

  function makeSlime(id, slimeById) {
    const info = slimeById[id];
    return { id, hp: info.hp, maxHp: info.hp, hitFlash: false, floater: null, critFloater: false };
  }

  function buildScenario(scenarioId) {
    const spec = SCENARIOS[scenarioId] || SCENARIOS.beach;
    const { slimeById } = dictMaps();
    state.scenarioId = scenarioId;
    state.stars = spec.stars;
    state.moves = 0;
    state.score = 0;
    state.hoveredIndex = null;
    state.board = [];
    state.reserve = [];

    for (let i = 0; i < 25; i++) {
      const pick = spec.pool[Math.floor(Math.random() * spec.pool.length)];
      state.board.push(makeSlime(pick, slimeById));
    }
    for (let i = 0; i < spec.reserve; i++) {
      const pick = spec.pool[Math.floor(Math.random() * spec.pool.length)];
      state.reserve.push(pick);
    }
    const label = t(spec.labelKey, null, state.locale);
    state.logs = [t("sim.logReady", { label, reserve: spec.reserve }, state.locale)];
    renderAll();
  }

  function addLog(msg) {
    state.logs.unshift(msg);
    if (state.logs.length > 8) state.logs.pop();
  }

  function rollCrit() {
    return state.forceCrit || Math.random() < 0.25;
  }

  function clearTransientEffects() {
    for (const cell of state.board) {
      if (!cell) continue;
      cell.hitFlash = false;
      cell.floater = null;
      cell.critFloater = false;
    }
  }

  function applyHitAt(index, dmg, isCrit) {
    const cell = state.board[index];
    if (!cell || dmg <= 0) {
      if (cell) {
        cell.floater = "0";
        cell.critFloater = false;
      }
      return false;
    }
    cell.hp = Math.max(0, cell.hp - dmg);
    cell.hitFlash = true;
    cell.floater = isCrit ? `CRIT -${dmg}` : `-${dmg}`;
    cell.critFloater = isCrit;
    return cell.hp <= 0;
  }

  function replaceDead(indices) {
    const { slimeById } = dictMaps();
    for (const idx of indices) {
      if (state.reserve.length > 0) {
        state.board[idx] = makeSlime(state.reserve.shift(), slimeById);
      } else {
        state.board[idx] = null;
      }
    }
  }

  function handleCellAttack(index) {
    const target = state.board[index];
    if (!target) return;
    const { heroes, weaponById, slimeById } = dictMaps();

    clearTransientEffects();
    const col = index % 5;
    const row = Math.floor(index / 5);
    const info = computeSingleHit(state.heroId, state.weaponId, target.id);
    const isCrit = info.damage > 0 && rollCrit();
    const mult = isCrit ? 2 : 1;
    const mainDmg = info.damage * mult;

    state.moves += 1;
    state.score += mainDmg;

    const deadIndices = [];
    if (applyHitAt(index, mainDmg, isCrit)) deadIndices.push(index);

    let splashCount = 0;
    if (info.splashTargets.length > 0) {
      const splashDmg = 3 * mult;
      for (const [nx, ny] of getNeighborCoords(col, row)) {
        const nIdx = ny * 5 + nx;
        const neighbor = state.board[nIdx];
        if (!neighbor || !info.splashTargets.includes(neighbor.id)) continue;
        splashCount += 1;
        state.score += splashDmg;
        if (applyHitAt(nIdx, splashDmg, isCrit)) deadIndices.push(nIdx);
      }
    }

    const heroName = heroes.find((h) => h.id === state.heroId)?.name || "Lara";
    const weaponLabel = state.heroId === "anji" ? t("sim.pureLight", null, state.locale) : weaponById[state.weaponId].name;
    const targetName = slimeById[target.id].name;
    const dmgText = mainDmg === 0 ? t("sim.zeroDmg", null, state.locale) : `-${mainDmg} HP`;
    const critTag = isCrit ? " [CRIT 2×]" : "";
    const splashTag = splashCount > 0 ? t("sim.splashLog", { sdmg: 3 * mult, cnt: splashCount }, state.locale) : "";
    addLog(`${heroName} (${weaponLabel}) → ${targetName} (${col + 1},${row + 1}): ${dmgText}${critTag}${splashTag}.`);

    renderGrid();
    renderHud();
    renderLog();

    if (deadIndices.length > 0) {
      setTimeout(() => {
        replaceDead(deadIndices);
        renderGrid();
        renderHud();
      }, 280);
    }
  }

  function handleSpecialAttack() {
    if (state.stars <= 0) {
      addLog(t("sim.logNoStars", null, state.locale));
      renderLog();
      return;
    }
    const { heroes, weaponById } = dictMaps();
    clearTransientEffects();
    state.stars -= 1;
    state.moves += 1;
    const isCrit = rollCrit();
    const mult = isCrit ? 2 : 1;
    const deadIndices = [];
    let hitCount = 0;
    let totalDmg = 0;

    state.board.forEach((cell, idx) => {
      if (!cell) return;
      const info = computeSingleHit(state.heroId, state.weaponId, cell.id);
      const dmg = info.damage * mult;
      if (dmg > 0) hitCount += 1;
      totalDmg += dmg;
      if (applyHitAt(idx, dmg, isCrit)) deadIndices.push(idx);
    });

    state.score += totalDmg;
    const heroName = heroes.find((h) => h.id === state.heroId)?.name || "Lara";
    const weaponLabel = state.heroId === "anji" ? t("sim.pureLight", null, state.locale) : weaponById[state.weaponId].name;
    addLog(t("sim.specialLog", {
      hero: heroName,
      weapon: weaponLabel,
      crit: isCrit ? " [CRIT 2×]" : "",
      cnt: hitCount,
      total: totalDmg,
    }, state.locale));

    renderGrid();
    renderHud();
    renderLog();

    if (deadIndices.length > 0) {
      setTimeout(() => {
        replaceDead(deadIndices);
        renderGrid();
        renderHud();
      }, 300);
    }
  }

  function renderHeroAndGems() {
    const { heroes, weapons } = dictMaps();
    heroContainer.innerHTML = heroes.map((hero) => `
      <button type="button" class="hero-btn" data-hero-id="${hero.id}" aria-pressed="${hero.id === state.heroId}">
        <img class="pixel-art" src="${assetUrl(hero.face)}" alt="${escapeHtml(hero.name)}">
        <span>${escapeHtml(hero.name)}</span>
      </button>
    `).join("");

    const anjiActive = state.heroId === "anji";
    gemContainer.innerHTML = weapons.map((w) => `
      <button type="button" class="gem-btn" data-weapon-id="${w.id}" aria-pressed="${!anjiActive && w.id === state.weaponId}" ${anjiActive ? "disabled" : ""} title="${escapeHtml(w.summary)}">
        <img class="pixel-art" src="${assetUrl(w.gemImg)}" alt="${escapeHtml(w.name)}">
        <span>${escapeHtml(w.shortName)}</span>
      </button>
    `).join("");

    heroContainer.querySelectorAll("[data-hero-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.heroId = btn.dataset.heroId;
        renderHeroAndGems();
        renderPreview();
      });
    });

    gemContainer.querySelectorAll("[data-weapon-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.weaponId = btn.dataset.weaponId;
        renderHeroAndGems();
        renderPreview();
      });
    });
  }

  function renderHud() {
    const visibleCount = state.board.filter(Boolean).length;
    const cleared = visibleCount === 0 && state.reserve.length === 0;
    hudEl.innerHTML = `
      <span>${escapeHtml(t("sim.hudRem", null, state.locale))}: <strong>${visibleCount}/25</strong></span>
      <span>${escapeHtml(t("sim.hudRes", null, state.locale))}: <strong>${state.reserve.length}</strong></span>
      <span>${escapeHtml(t("sim.hudStars", null, state.locale))}: <strong>★ ${state.stars}</strong></span>
      <span>${escapeHtml(t("sim.hudMoves", null, state.locale))}: <strong>${state.moves}</strong></span>
      <span>${escapeHtml(t("sim.hudPts", null, state.locale))}: <strong>${state.score}</strong></span>
    `;
    specialBtn.disabled = state.stars <= 0 || visibleCount === 0;
    if (cleared) {
      addLog(t("sim.victory", { moves: state.moves, score: state.score }, state.locale));
      renderLog();
    }
  }

  function renderPreview() {
    const { heroes, weaponById, slimeById } = dictMaps();
    if (state.hoveredIndex === null || !state.board[state.hoveredIndex]) {
      const hero = heroes.find((h) => h.id === state.heroId);
      const weapon = weaponById[state.weaponId];
      previewEl.innerHTML = state.heroId === "anji"
        ? t("sim.anjiPreviewHtml", null, state.locale)
        : t("sim.weaponPreviewHtml", { hero: escapeHtml(hero.name), weapon: escapeHtml(weapon.name), summary: escapeHtml(weapon.summary) }, state.locale);
      return;
    }

    const cell = state.board[state.hoveredIndex];
    const col = state.hoveredIndex % 5;
    const row = Math.floor(state.hoveredIndex / 5);
    const info = computeSingleHit(state.heroId, state.weaponId, cell.id);
    const slime = slimeById[cell.id];
    let neighborsHit = 0;
    if (info.splashTargets.length > 0) {
      for (const [nx, ny] of getNeighborCoords(col, row)) {
        const n = state.board[ny * 5 + nx];
        if (n && info.splashTargets.includes(n.id)) neighborsHit += 1;
      }
    }

    previewEl.innerHTML =
      t("sim.previewTargetHtml", { slime: escapeHtml(slime.name), hp: cell.hp, maxHp: cell.maxHp, dmg: info.damage, critDmg: info.damage * 2 }, state.locale) +
      (info.splashTargets.length > 0
        ? t("sim.previewSplashCountHtml", { count: neighborsHit }, state.locale)
        : t("sim.previewNoSplash", null, state.locale));
  }

  function renderGrid() {
    const { slimeById } = dictMaps();
    const hoverSplashIndices = new Set();
    if (state.hoveredIndex !== null && state.board[state.hoveredIndex]) {
      const hovered = state.board[state.hoveredIndex];
      const info = computeSingleHit(state.heroId, state.weaponId, hovered.id);
      if (info.splashTargets.length > 0) {
        const hCol = state.hoveredIndex % 5;
        const hRow = Math.floor(state.hoveredIndex / 5);
        for (const [nx, ny] of getNeighborCoords(hCol, hRow)) {
          const nIdx = ny * 5 + nx;
          const n = state.board[nIdx];
          if (n && info.splashTargets.includes(n.id)) hoverSplashIndices.add(nIdx);
        }
      }
    }

    gridEl.innerHTML = state.board.map((cell, idx) => {
      if (!cell) return `<button type="button" class="sim-cell is-empty" disabled aria-label="-"></button>`;
      const slime = slimeById[cell.id];
      const spriteSrc = cell.hitFlash ? assetUrl(slime.hitImg) : assetUrl(slime.img);
      const classes = ["sim-cell", cell.hitFlash ? "is-hit" : "", hoverSplashIndices.has(idx) ? "is-splash-target" : ""].filter(Boolean).join(" ");
      return `
        <button type="button" class="${classes}" data-cell-idx="${idx}" aria-label="${escapeHtml(slime.name)} (${cell.hp} HP)">
          ${cell.floater ? `<span class="sim-floater ${cell.critFloater ? "is-crit" : ""} ${cell.floater === "0" ? "is-zero" : ""}">${escapeHtml(cell.floater)}</span>` : ""}
          <img class="pixel-art" src="${spriteSrc}" alt="${escapeHtml(slime.name)}">
          <span class="sim-hp">${cell.hp}</span>
        </button>
      `;
    }).join("");

    gridEl.querySelectorAll("[data-cell-idx]").forEach((btn) => {
      const idx = Number(btn.dataset.cellIdx);
      btn.addEventListener("mouseenter", () => { state.hoveredIndex = idx; renderPreview(); btn.classList.add("is-hovered"); });
      btn.addEventListener("focus", () => { state.hoveredIndex = idx; renderPreview(); });
      btn.addEventListener("click", () => handleCellAttack(idx));
    });
  }

  function renderLog() {
    logEl.innerHTML = state.logs.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
  }

  function renderAll() {
    critBtn.textContent = t(state.forceCrit ? "sim.critForced" : "sim.critReal", null, state.locale);
    renderHeroAndGems();
    renderGrid();
    renderHud();
    renderPreview();
    renderLog();
  }

  scenarioSelect.addEventListener("change", () => buildScenario(scenarioSelect.value));
  specialBtn.addEventListener("click", handleSpecialAttack);
  critBtn.addEventListener("click", () => {
    state.forceCrit = !state.forceCrit;
    critBtn.setAttribute("aria-pressed", String(state.forceCrit));
    critBtn.textContent = t(state.forceCrit ? "sim.critForced" : "sim.critReal", null, state.locale);
  });
  resetBtn.addEventListener("click", () => buildScenario(state.scenarioId));

  buildScenario("beach");

  return {
    refreshLocale(nextLocale) {
      state.locale = nextLocale;
      renderAll();
    },
  };
}

/* ==========================================================================
   6. Galeria de Pôsteres e Capturas + Lightbox Acessível
   ========================================================================== */
function initGallery(initialLocale) {
  const grid = document.getElementById("gallery-grid");
  const filterBtns = Array.from(document.querySelectorAll("[data-gallery-filter]"));
  const lightbox = document.getElementById("gallery-lightbox");
  if (!grid || !lightbox) return { refreshLocale() {} };

  const lbImg = lightbox.querySelector("[data-lb-img]");
  const lbTitle = lightbox.querySelector("[data-lb-title]");
  const lbSubtitle = lightbox.querySelector("[data-lb-subtitle]");
  const lbCounter = lightbox.querySelector("[data-lb-counter]");
  const lbClose = lightbox.querySelector("[data-lb-close]");
  const lbPrev = lightbox.querySelector("[data-lb-prev]");
  const lbNext = lightbox.querySelector("[data-lb-next]");

  let locale = initialLocale;
  let currentFilter = "all";
  let visibleItems = getGalleryItems(locale);
  let activeIndex = 0;
  let lastTrigger = null;

  function renderCards() {
    const allItems = getGalleryItems(locale);
    visibleItems = currentFilter === "all" ? allItems : allItems.filter((item) => item.category === currentFilter);
    const badgePoster = t("gallery.badgePoster", null, locale);
    const badgeScreen = t("gallery.badgeScreenshot", null, locale);

    grid.innerHTML = visibleItems.map((item, idx) => `
      <button type="button" class="stone-card gallery-card" data-gallery-idx="${idx}" aria-label="${escapeHtml(item.title)}">
        <img class="gallery-thumb" src="${assetUrl(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy">
        <div class="gallery-card-body">
          <span class="badge badge-gold" style="margin-bottom:0.45rem;">${escapeHtml(item.category === "poster" ? badgePoster : badgeScreen)}</span>
          <h3 class="gallery-card-title">${escapeHtml(item.title)}</h3>
          <p class="gallery-card-meta">${escapeHtml(item.subtitle)}</p>
        </div>
      </button>
    `).join("");

    grid.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lastTrigger = btn;
        openLightbox(Number(btn.dataset.galleryIdx));
      });
    });
  }

  function showSlide(index) {
    if (!visibleItems.length) return;
    activeIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[activeIndex];
    lbImg.src = assetUrl(item.src);
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbSubtitle.textContent = item.subtitle;
    lbCounter.textContent = `${activeIndex + 1} / ${visibleItems.length}`;
  }

  function openLightbox(index) {
    showSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.galleryFilter;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderCards();
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => showSlide(activeIndex - 1));
  lbNext.addEventListener("click", () => showSlide(activeIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showSlide(activeIndex - 1);
    if (event.key === "ArrowRight") showSlide(activeIndex + 1);
  });

  renderCards();

  return {
    refreshLocale(nextLocale) {
      locale = nextLocale;
      renderCards();
      if (!lightbox.hidden) showSlide(activeIndex);
    },
  };
}

/* ==========================================================================
   7. Player Godot HTML5 Sob Demanda + Tela Cheia
   ========================================================================== */
function initWebPlayer() {
  const launchers = document.querySelectorAll("[data-play-loader]");
  launchers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetSelector = btn.dataset.playTarget;
      const screen = document.querySelector(targetSelector);
      if (!screen) return;
      const src = btn.dataset.playSrc || "./play/index.html";
      screen.innerHTML = `<iframe class="arcade-iframe" src="${escapeHtml(src)}" title="Chroma Blade — Web HTML5" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
      const fsBtn = document.querySelector(`[data-fullscreen-target="${targetSelector}"]`);
      if (fsBtn) fsBtn.disabled = false;
    });
  });

  const fsButtons = document.querySelectorAll("[data-fullscreen-target]");
  fsButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.querySelector(btn.dataset.fullscreenTarget);
      if (!target) return;
      if (target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
    });
  });
}

/* ==========================================================================
   Inicialização + I18n Automático (Navegador + Combo no Topo)
   ========================================================================== */
const initialLocale = setActiveLocale(detectInitialLocale());
applyDomTranslations(initialLocale);

initMobileNav();
initTutorialTabs();
initWebPlayer();

const simulator = initCombatSimulator(initialLocale);
const gallery = initGallery(initialLocale);

function renderDynamicSections(locale) {
  renderStudioProjects(locale);
  renderCharacters(locale);
  renderBiomes(locale);
  renderBossesTable(locale);
  renderSlimeDex(locale);
  renderRoulettePrizes(locale);
}

renderDynamicSections(initialLocale);

initLanguagePicker((nextLocale) => {
  renderDynamicSections(nextLocale);
  simulator.refreshLocale(nextLocale);
  gallery.refreshLocale(nextLocale);
});
