/**
 * Wyvern Senpai & Chroma Blade — Dados oficiais do jogo e catálogo do estúdio
 * Conferido diretamente contra config/combat.cfg, config/ui.csv,
 * scripts/combat_rules.gd, scripts/grid_state.gd e scripts/level_config.gd.
 */

import { getLocaleDataPack } from "./chroma-data-i18n.js?v=20261212";

export function getStudioProjects(locale) {
  const p = getLocaleDataPack(locale).projects;
  return [
    {
      slug: "chroma-blade",
      title: "Chroma Blade",
      status: p.cbStatus,
      statusTone: "gold",
      genre: "Puzzle Tático Elemental 16-bits",
      platforms: p.cbPlatforms,
      packageId: "br.com.wyvernsenpai.chromablade",
      tagline: p.cbTagline,
      cover: "img/chroma-blade/feature_graphic_1024x500.png",
      icon: "img/chroma-blade/icon.png",
      hubPath: "chromablade/index.html",
      playPath: "chromablade/play.html",
      privacyPath: "chromablade/privacy.html",
      storeUrl: "https://play.google.com/store/apps/details?id=br.com.wyvernsenpai.chromablade",
    },
    {
      slug: "chroma-blade-season-2",
      title: p.s2Title,
      status: p.s2Status,
      statusTone: "muted",
      genre: p.s2Genre,
      platforms: p.s2Platforms,
      packageId: null,
      tagline: p.s2Tagline,
      cover: null,
      icon: "img/chroma-blade/hud/fire_gem_40.png",
      hubPath: null,
      playPath: null,
      privacyPath: null,
    },
    {
      slug: "wyvern-next",
      title: p.nextTitle,
      status: p.nextStatus,
      statusTone: "muted",
      genre: p.nextGenre,
      platforms: p.nextPlatforms,
      packageId: null,
      tagline: p.nextTagline,
      cover: null,
      icon: "img/studio/wyvern_senpai_logo_banner.png",
      hubPath: null,
      playPath: null,
      privacyPath: null,
    },
  ];
}

export function getWeapons(locale) {
  const w = getLocaleDataPack(locale).weapons;
  return [
    { id: "lightning", ...w.lightning, gemImg: "img/chroma-blade/hud/lightning_gem_40.png", colorVar: "var(--elem-lightning)" },
    { id: "ice", ...w.ice, gemImg: "img/chroma-blade/hud/ice_gem_40.png", colorVar: "var(--elem-ice)" },
    { id: "fire", ...w.fire, gemImg: "img/chroma-blade/hud/fire_gem_40.png", colorVar: "var(--elem-fire)" },
    { id: "water", ...w.water, gemImg: "img/chroma-blade/hud/water_gem_40.png", colorVar: "var(--elem-water)" },
    { id: "earth", ...w.earth, gemImg: "img/chroma-blade/hud/earth_gem_40.png", colorVar: "var(--elem-earth)" },
    { id: "wind", ...w.wind, gemImg: "img/chroma-blade/hud/wind_gem_40.png", colorVar: "var(--elem-wind)" },
  ];
}

export function getHeroes(locale) {
  const h = getLocaleDataPack(locale).heroes;
  return [
    {
      id: "lara",
      name: "Lara",
      title: h.lara.title,
      weaponName: h.lara.weapon,
      unlock: h.lara.unlock,
      sprite: "img/chroma-blade/characters/elf_fire_attack.png",
      talkSprite: "img/chroma-blade/characters/elf_talk.png",
      face: "img/chroma-blade/hud/lara_face.png",
      bio: h.lara.bio,
    },
    {
      id: "alana",
      name: "Alana",
      title: h.alana.title,
      weaponName: h.alana.weapon,
      unlock: h.alana.unlock,
      sprite: "img/chroma-blade/characters/semihuman_fire_attack.png",
      talkSprite: "img/chroma-blade/characters/semihuman_talk.png",
      face: "img/chroma-blade/hud/alana_face.png",
      bio: h.alana.bio,
    },
    {
      id: "anji",
      name: "Anji",
      title: h.anji.title,
      weaponName: h.anji.weapon,
      unlock: h.anji.unlock,
      sprite: "img/chroma-blade/characters/anji_idle_1.png",
      talkSprite: "img/chroma-blade/characters/anji_idle_1.png",
      face: "img/chroma-blade/hud/anji_face.png",
      bio: h.anji.bio,
    },
  ];
}

export function getCharacters(locale) {
  const pack = getLocaleDataPack(locale);
  const c = pack.extraChars;
  return [
    {
      name: "Elaine",
      role: c.elaineRole,
      sprite: "img/chroma-blade/characters/spirit_waiting_1.png",
      bio: c.elaineBio,
      badges: c.elaineBadges,
    },
    ...getHeroes(locale).map((hero) => ({
      name: hero.name,
      role: hero.title,
      sprite: hero.sprite,
      bio: hero.bio,
      badges: [hero.weaponName, hero.unlock],
    })),
    {
      name: "Lifa",
      role: c.lifaRole,
      sprite: "img/chroma-blade/bosses/dark_elf_boss_fire_1.png",
      bio: c.lifaBio,
      badges: c.lifaBadges,
    },
  ];
}

export function getBiomes(locale) {
  const b = getLocaleDataPack(locale).biomes;
  return [
    { id: "beach", name: b.beach.name, levels: b.beach.levels, scene: "img/chroma-blade/scenes/scene_beach.jpeg", bossSprite: null, bossName: b.beach.boss, description: b.beach.desc },
    { id: "savanna", name: b.savanna.name, levels: b.savanna.levels, scene: "img/chroma-blade/scenes/scene_savanna.jpeg", bossSprite: "img/chroma-blade/bosses/wind_boss_idle_1.png", bossName: b.savanna.boss, description: b.savanna.desc },
    { id: "forest", name: b.forest.name, levels: b.forest.levels, scene: "img/chroma-blade/scenes/scene_forest.jpeg", bossSprite: "img/chroma-blade/bosses/wood_boss_1.png", bossName: b.forest.boss, description: b.forest.desc },
    { id: "waterfall", name: b.waterfall.name, levels: b.waterfall.levels, scene: "img/chroma-blade/scenes/scene_waterfall_v2.jpeg", bossSprite: "img/chroma-blade/bosses/ice_boss_idle_1.png", bossName: b.waterfall.boss, description: b.waterfall.desc },
    { id: "cave", name: b.cave.name, levels: b.cave.levels, scene: "img/chroma-blade/scenes/scene_cave.jpeg", bossSprite: "img/chroma-blade/bosses/gem_boss_blue_idle_1.png", bossName: b.cave.boss, description: b.cave.desc },
    { id: "vulcan", name: b.vulcan.name, levels: b.vulcan.levels, scene: "img/chroma-blade/scenes/scene_vulcan.jpeg", bossSprite: "img/chroma-blade/bosses/fire_boss_idle_1.png", bossName: b.vulcan.boss, description: b.vulcan.desc },
    { id: "temple", name: b.temple.name, levels: b.temple.levels, scene: "img/chroma-blade/scenes/scene_temple.jpeg", bossSprite: "img/chroma-blade/bosses/dark_elf_boss_fire_1.png", bossName: b.temple.boss, description: b.temple.desc },
  ];
}

const BOSS_META = [
  { hp: 491, sprite: "img/chroma-blade/bosses/earth_boss_1.png" },
  { hp: 606, sprite: "img/chroma-blade/bosses/wind_boss_idle_1.png" },
  { hp: 536, sprite: "img/chroma-blade/bosses/wood_boss_1.png" },
  { hp: 671, sprite: "img/chroma-blade/bosses/ice_boss_idle_1.png" },
  { hp: 676, sprite: "img/chroma-blade/bosses/gem_boss_blue_idle_1.png" },
  { hp: 781, sprite: "img/chroma-blade/bosses/fire_boss_idle_1.png" },
  { hp: 577, sprite: "img/chroma-blade/bosses/dark_elf_boss_fire_1.png" },
];

export function getBosses(locale) {
  const list = getLocaleDataPack(locale).bosses;
  return BOSS_META.map((m, i) => ({ ...m, ...list[i] }));
}

const SLIME_META = [
  { id: "fire", hp: 5, inCycle: true, img: "img/chroma-blade/slimes/fire_0.png", hitImg: "img/chroma-blade/slimes/fire_hit_0.png" },
  { id: "water", hp: 5, inCycle: true, img: "img/chroma-blade/slimes/water_0.png", hitImg: "img/chroma-blade/slimes/water_hit_0.png" },
  { id: "earth", hp: 5, inCycle: true, img: "img/chroma-blade/slimes/earth_0.png", hitImg: "img/chroma-blade/slimes/earth_hit_0.png" },
  { id: "wind", hp: 5, inCycle: true, img: "img/chroma-blade/slimes/wind_0.png", hitImg: "img/chroma-blade/slimes/wind_hit_0.png" },
  { id: "stone", hp: 5, inCycle: false, img: "img/chroma-blade/slimes/stone_0.png", hitImg: "img/chroma-blade/slimes/stone_hit_0.png" },
  { id: "vegetable", hp: 1, inCycle: false, img: "img/chroma-blade/slimes/vegetable_0.png", hitImg: "img/chroma-blade/slimes/vegetable_0.png" },
  { id: "wood", hp: 5, inCycle: false, img: "img/chroma-blade/slimes/wood_0.png", hitImg: "img/chroma-blade/slimes/wood_hit_0.png" },
  { id: "ice", hp: 5, inCycle: false, img: "img/chroma-blade/slimes/ice_0.png", hitImg: "img/chroma-blade/slimes/ice_hit_0.png" },
  { id: "lava", hp: 5, inCycle: false, img: "img/chroma-blade/slimes/lava_0.png", hitImg: "img/chroma-blade/slimes/lava_hit_0.png" },
  { id: "yellow_gem", hp: 5, inCycle: false, img: "img/chroma-blade/slimes/gem_yellow_0.png", hitImg: "img/chroma-blade/slimes/gem_yellow_hit_0.png" },
  { id: "blue_gem", hp: 5, inCycle: false, img: "img/chroma-blade/slimes/gem_blue_0.png", hitImg: "img/chroma-blade/slimes/gem_blue_hit_0.png" },
  { id: "purple_gem", hp: 5, inCycle: false, img: "img/chroma-blade/slimes/gem_purple_0.png", hitImg: "img/chroma-blade/slimes/gem_purple_hit_0.png" },
  { id: "pink_gem", hp: 5, inCycle: false, img: "img/chroma-blade/slimes/gem_pink_0.png", hitImg: "img/chroma-blade/slimes/gem_pink_hit_0.png" },
];

export function getSlimes(locale) {
  const map = getLocaleDataPack(locale).slimes;
  return SLIME_META.map((m) => ({ ...m, ...map[m.id] }));
}

const ROULETTE_IMGS = [
  "img/chroma-blade/hud/roulette_prize_atk5.png",
  "img/chroma-blade/hud/roulette_prize_atk10.png",
  "img/chroma-blade/hud/roulette_prize_life2.png",
  "img/chroma-blade/hud/roulette_prize_life5.png",
  "img/chroma-blade/hud/roulette_prize_spc1.png",
  "img/chroma-blade/hud/roulette_prize_spc3.png",
];

export function getRoulettePrizes(locale) {
  const labels = getLocaleDataPack(locale).roulette;
  return ROULETTE_IMGS.map((img, i) => ({ label: labels[i], img }));
}

const GALLERY_META = [
  { category: "poster", src: "img/chroma-blade/posters/poster_gemini_v3.jpeg" },
  { category: "poster", src: "img/chroma-blade/posters/poster_gemini_2_v2.jpeg" },
  { category: "poster", src: "img/chroma-blade/posters/poster_quatro_elementos_x_v6.jpeg" },
  { category: "poster", src: "img/chroma-blade/posters/poster_cachoeira_ice_boss_v13.jpeg" },
  { category: "poster", src: "img/chroma-blade/posters/poster_vulcan_fire_boss_v2.jpeg" },
  { category: "poster", src: "img/chroma-blade/posters/poster_confronto_lifa_v2.jpeg" },
  { category: "poster", src: "img/chroma-blade/posters/poster_gemini_3_v3.jpeg" },
  { category: "poster", src: "img/chroma-blade/posters/poster_alana_templo.jpeg" },
  { category: "poster", src: "img/chroma-blade/posters/poster_lara_caverna.jpeg" },
  { category: "poster", src: "img/chroma-blade/posters/poster_anji_vulcan.jpeg" },
  { category: "poster", src: "img/chroma-blade/posters/poster_agradecimento_testadores.jpeg" },
  { category: "screenshot", src: "img/chroma-blade/screenshots/01_start_screen.png" },
  { category: "screenshot", src: "img/chroma-blade/screenshots/02_island_map.png" },
  { category: "screenshot", src: "img/chroma-blade/screenshots/03_beach_slime_puzzle.png" },
  { category: "screenshot", src: "img/chroma-blade/screenshots/04_savanna_wind_boss.png" },
  { category: "screenshot", src: "img/chroma-blade/screenshots/05_waterfall_ice_boss.png" },
  { category: "screenshot", src: "img/chroma-blade/screenshots/06_cave_gem_boss.png" },
  { category: "screenshot", src: "img/chroma-blade/screenshots/07_volcano_fire_boss.png" },
  { category: "screenshot", src: "img/chroma-blade/screenshots/08_temple_final_boss.png" },
];

export function getGalleryItems(locale) {
  const texts = getLocaleDataPack(locale).gallery;
  return GALLERY_META.map((m, i) => ({ ...m, title: texts[i][0], subtitle: texts[i][1] }));
}

/**
 * Regras exatas de dano de scripts/combat_rules.gd + scripts/grid_state.gd
 */
const MATCHUP_ADVANTAGE = {
  fire: "earth",
  earth: "wind",
  wind: "water",
  water: "fire",
};

const GEM_SLIMES = new Set(["yellow_gem", "blue_gem", "purple_gem", "pink_gem"]);
const NEIGHBOR_OFFSETS = [
  [-1, -1], [0, -1], [1, -1],
  [-1, 0],           [1, 0],
  [-1, 1],  [0, 1],  [1, 1],
];

export function computeSingleHit(heroId, weaponId, targetId) {
  if (!targetId) return { damage: 0, relation: "none", splashTargets: [] };
  if (heroId === "anji") {
    return { damage: 4, relation: "light", splashTargets: [] };
  }
  if (weaponId === "lightning") {
    const strong = targetId === "water" || targetId === "wind";
    return { damage: strong ? 5 : 3, relation: strong ? "advantage" : "neutral", splashTargets: ["water", "wind"] };
  }
  if (weaponId === "ice") {
    const strong = targetId === "fire" || targetId === "earth";
    return { damage: strong ? 5 : 3, relation: strong ? "advantage" : "neutral", splashTargets: ["fire", "earth"] };
  }
  if (GEM_SLIMES.has(targetId)) {
    return { damage: 1, relation: "neutral", splashTargets: [] };
  }
  if (targetId === "stone") {
    return { damage: weaponId === "fire" || weaponId === "water" ? 3 : 1, relation: "neutral", splashTargets: [] };
  }
  if (targetId === "lava") {
    return { damage: weaponId === "wind" || weaponId === "water" ? 3 : 1, relation: "neutral", splashTargets: [] };
  }
  if (targetId === "wood") {
    return { damage: weaponId === "fire" || weaponId === "earth" ? 3 : 1, relation: "neutral", splashTargets: [] };
  }
  if (targetId === "ice") {
    return { damage: weaponId === "water" || weaponId === "wind" ? 3 : 1, relation: "neutral", splashTargets: [] };
  }
  if (targetId === "vegetable") {
    return { damage: 1, relation: "neutral", splashTargets: [] };
  }
  if (weaponId === targetId) {
    return { damage: 0, relation: "disadvantage", splashTargets: [] };
  }
  if (MATCHUP_ADVANTAGE[weaponId] === targetId) {
    return { damage: 5, relation: "advantage", splashTargets: [targetId] };
  }
  return { damage: 3, relation: "neutral", splashTargets: [] };
}

export function getNeighborCoords(col, row, cols = 5, rows = 5) {
  const coords = [];
  for (const [dx, dy] of NEIGHBOR_OFFSETS) {
    const nx = col + dx;
    const ny = row + dy;
    if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) {
      coords.push([nx, ny]);
    }
  }
  return coords;
}
