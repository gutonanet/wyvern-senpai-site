/**
 * Wyvern Senpai & Chroma Blade — Internacionalização do Portal (14 Idiomas)
 * Mesma lista e regras de detecção de LocaleManager (scripts/locale_manager.gd).
 */

import { UI_ES, UI_ES_MX, UI_ES_ES, UI_FR } from "./i18n-fr-es.js?v=20261212";
import { UI_JA, UI_KO } from "./i18n-ja-ko.js?v=20261212";
import { UI_TH, UI_VI, UI_FIL, UI_ID, UI_HI } from "./i18n-sea-hi.js?v=20261212";

export const STORAGE_KEY = "wyvern_site_locale";
export const DEFAULT_LOCALE = "en";

export const SUPPORTED_LOCALES = [
  { locale: "ja", htmlLang: "ja", label: "日本語 (日本)" },
  { locale: "en", htmlLang: "en", label: "English (United States)" },
  { locale: "ko", htmlLang: "ko", label: "한국어 (대한민국)" },
  { locale: "pt_BR", htmlLang: "pt-BR", label: "Português (Brasil)" },
  { locale: "es_MX", htmlLang: "es-MX", label: "Español (México)" },
  { locale: "th", htmlLang: "th", label: "ไทย (ประเทศไทย)" },
  { locale: "vi", htmlLang: "vi", label: "Tiếng Việt (Việt Nam)" },
  { locale: "fil", htmlLang: "fil", label: "Filipino (Pilipinas)" },
  { locale: "id", htmlLang: "id", label: "Indonesia (Bahasa Indonesia)" },
  { locale: "hi", htmlLang: "hi", label: "हिन्दी (भारत)" },
  { locale: "es", htmlLang: "es", label: "Español (Latinoamérica)" },
  { locale: "es_ES", htmlLang: "es-ES", label: "Español (España)" },
  { locale: "fr", htmlLang: "fr", label: "Français (France)" },
  { locale: "pt_PT", htmlLang: "pt-PT", label: "Português (Portugal)" },
];

export function normalizeLocale(rawLocale) {
  if (!rawLocale) return DEFAULT_LOCALE;
  let cleaned = String(rawLocale).trim();
  if (!cleaned) return DEFAULT_LOCALE;
  cleaned = cleaned.split(".")[0].split("@")[0].replaceAll("-", "_");

  const exact = SUPPORTED_LOCALES.find(
    (entry) => entry.locale.toLowerCase() === cleaned.toLowerCase()
  );
  if (exact) return exact.locale;

  const parts = cleaned.split("_").filter(Boolean);
  const lang = (parts[0] || "").toLowerCase();
  const region = (parts[parts.length - 1] || "").toUpperCase();

  switch (lang) {
    case "ja": return "ja";
    case "ko": return "ko";
    case "th": return "th";
    case "vi": return "vi";
    case "fil":
    case "tl": return "fil";
    case "id":
    case "in": return "id";
    case "hi": return "hi";
    case "fr": return "fr";
    case "pt": return region === "PT" ? "pt_PT" : "pt_BR";
    case "es":
      if (region === "ES") return "es_ES";
      if (region === "MX") return "es_MX";
      return "es";
    case "en": return "en";
    default: return DEFAULT_LOCALE;
  }
}

export function detectBrowserLocale() {
  const candidates = [];
  if (Array.isArray(navigator.languages)) {
    candidates.push(...navigator.languages);
  }
  if (navigator.language) {
    candidates.push(navigator.language);
  }
  for (const cand of candidates) {
    const cleaned = String(cand || "").trim().toLowerCase().replaceAll("-", "_");
    const lang = cleaned.split("_")[0];
    if (["ja", "ko", "th", "vi", "fil", "tl", "id", "in", "hi", "fr", "pt", "es", "en"].includes(lang)) {
      return normalizeLocale(cand);
    }
  }
  return DEFAULT_LOCALE;
}

export function detectInitialLocale() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang") || params.get("locale");
    if (paramLang) {
      const normalized = normalizeLocale(paramLang);
      saveLocale(normalized);
      return normalized;
    }
  } catch (_) {}
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) return normalizeLocale(saved);
  } catch (_) {}
  return detectBrowserLocale();
}

export function saveLocale(locale) {
  const resolved = normalizeLocale(locale);
  try {
    window.localStorage.setItem(STORAGE_KEY, resolved);
  } catch (_) {}
  return resolved;
}

export function getLocaleMeta(locale) {
  const resolved = normalizeLocale(locale);
  return SUPPORTED_LOCALES.find((e) => e.locale === resolved) || SUPPORTED_LOCALES[1];
}

const pt_BR = {
  "brand.studioSub": "Estúdio Indie • Pixel Art 16-bits",
  "brand.hubSub": "por Wyvern Senpai Studio",
  "brand.playTitle": "CHROMA BLADE • ARCADE",
  "brand.playSub": "Modo Retrato 9:16 (360×640)",
  "brand.privacySub": "Política de Privacidade • Google Play",
  "lang.label": "Idioma do site",
  "nav.menu": "Menu ☰",
  "nav.story": "História",
  "nav.storyFull": "História & Personagens",
  "nav.biomes": "Biomas & Chefes",
  "nav.biomesFull": "7 Biomas & Chefes",
  "nav.mechanics": "Mecânicas",
  "nav.mechanicsFull": "Mecânicas & Simulador 5×5",
  "nav.tutorialRules": "Tutorial & Regras",
  "nav.tutorial5x5": "Tutorial & 5×5",
  "nav.posters": "Pôsteres",
  "nav.postersFull": "Galeria de Pôsteres",
  "nav.projects": "Projetos",
  "nav.projectsFull": "Projetos Wyvern Senpai",
  "nav.hub": "Hub Chroma Blade",
  "nav.hubFull": "Hub Dedicado de Chroma Blade",
  "nav.studio": "Estúdio",
  "nav.studioBack": "← Portal Wyvern Senpai",
  "nav.studioPortal": "Portal do Estúdio",
  "nav.privacy": "Privacidade",
  "nav.privacyFull": "Política de Privacidade",
  "nav.playNow": "Jogar Agora",
  "nav.playHere": "Jogar Aqui",
  "nav.playBrowser": "Jogar no Navegador",
  "nav.playArcade": "Abrir Modo Arcade 9:16",
  "hero.eyebrow": "Já Disponível na Google Play!",
  "hero.titleHtml": "Recupere a lendária <span>Chroma Blade</span> e salve a ilha!",
  "hero.descHtml": "Um puzzle tático elemental em pixel art 16-bits onde <strong>Lara</strong> (guerreira dos elfos superiores), <strong>Alana</strong> (guerreira do povo fera) e <strong>Anji</strong> (o espírito da luz que entra diretamente no combate) atravessam <strong>7 biomas</strong> para livrar a ilha dos monstros invasores e evoluir suas joias elementais ainda jovens.",
  "hero.btnPlay": "▶ Jogar Demo Web",
  "hero.btnStore": "Baixar na Google Play",
  "hero.btnHub": "Hub Chroma Blade",
  "hero.stat1": "Biomas & Chefes",
  "hero.stat2": "Grid com Respingo",
  "hero.stat3": "Idiomas no Jogo",
  "hub.hero.eyebrow": "Já Disponível na Google Play • 7 Biomas",
  "hub.hero.titleHtml": "<span>Chroma Blade</span> — Puzzle Tático Elemental",
  "hub.hero.descHtml": "Empunhe as armas espirituais de <strong>Lara</strong> (elfos superiores) e <strong>Alana</strong> (povo fera) com a ajuda de <strong>Anji</strong> (espírito da luz que entra em combate) para conter a interferência dos monstros invasores e evoluir as joias elementais ainda jovens.",
  "hub.hero.btnPlay": "▶ Jogar Demo no Navegador",
  "hub.hero.btnArcade": "Arcade Retrato 9:16",
  "hub.stat1": "Tipos de Slimes",
  "hub.stat2": "Chefes Únicos",
  "hub.stat3": "Crítico (2×)",
  "gem.lightning": "Raio",
  "gem.ice": "Gelo",
  "gem.fire": "Fogo",
  "gem.water": "Água",
  "gem.earth": "Terra",
  "gem.wind": "Vento",
  "story.eyebrow": "Narrativa Oficial",
  "story.title": "História & Personagens",
  "story.lead": "Monstros de outro lugar invadiram a ilha, interferindo na magia local enquanto a relíquia sagrada e as grandes joias evoluídas eram roubadas. Como Grande Espírito, Elaine não pode interferir diretamente — por isso convoca Lara e Alana para salvar a ilha.",
  "story.cardTitle": "O Chamado de Elaine",
  "story.cardBodyHtml": "<strong>Elaine</strong>, o Grande Espírito e mestra de todos os elementos, não pode atuar diretamente nos combates. Com o roubo da Chroma Blade e das grandes joias evoluídas, ela concede suas <strong>armas espirituais</strong> (Arco Espiritual e Adagas Gêmeas) e <strong>joias elementais ainda jovens</strong> a <strong>Lara</strong> (guerreira que representa os elfos superiores) e <strong>Alana</strong> (guerreira do povo fera), para que evoluam os poderes elementais batalhando contra os monstros invasores. Mais tarde, <strong>Anji</strong> — por ser um espírito inferior da luz — une-se às lutas diretamente.",
  "story.quoteText": "“As grandes joias evoluídas foram roubadas junto com a Chroma Blade. Por isso, entrego a vocês estas joias elementais ainda jovens: lutem contra os monstros para fazê-las evoluir nas batalhas!”",
  "story.quoteCite": "— Elaine, Grande Espírito e Mestra de Todos os Elementos",
  "story.spoilerSummary": "Spoiler do Templo Ancestral: A verdade por trás da Chroma Blade",
  "story.spoilerP1Html": "No topo do Templo Ancestral, Elaine confronta sua antiga sacerdotisa <strong>Lifa</strong>, que tomou a Chroma Blade e as joias evoluídas em revolta na ilha. Após Lara e Alana derrotarem Lifa em batalha, revela-se que a maldição e a manipulação vieram de um <strong>feiticeiro oculto vindo de fora da ilha</strong>, cujo alvo sempre foram as Joias Elementais.",
  "story.spoilerP2Html": "Com o feiticeiro misterioso escapando com as joias, Elaine deixa o chamado para a segunda temporada: <em>“Lara, Alana e Lifa: agora só unidas vocês poderão detê-lo. As joias nas mãos de um mago colocam todo o nosso mundo em perigo!”</em>",
  "hub.story.eyebrow": "História & Elenco",
  "hub.story.title": "A Relíquia Roubada do Templo Antigo",
  "hub.story.lead": "A magia da ilha sofre interferência dos monstros de outro lugar que invadiram o território. Como Grande Espírito e mestra de todos os elementos, Elaine não pode lutar diretamente, cabendo a Lara e Alana salvar a ilha.",
  "hub.story.cardTitle": "Armas Espirituais e Joias Elementais Ainda Jovens",
  "hub.story.cardBodyHtml": "Quando a Chroma Blade e as grandes joias evoluídas foram roubadas, <strong>Elaine</strong> entregou suas armas espirituais (Arco Espiritual e Adagas Gêmeas) junto de <strong>joias elementais ainda jovens</strong> para <strong>Lara</strong> e <strong>Alana</strong> evoluírem nas batalhas. Ao longo da travessia pela ilha, <strong>Anji</strong> — por ser um espírito inferior da luz — passa a lutar ao lado delas, antes da forja do <strong>Relâmpago</strong> e do <strong>Gelo</strong>.",
  "biomes.eyebrow": "Jornada pela Ilha",
  "biomes.title": "Os 7 Biomas da Ilha",
  "biomes.lead": "Da areia clara da Praia até as runas do Templo Ancestral, cada região traz novos tipos de slimes, despertares de poderes e um guardião desafiador.",
  "mech.eyebrow": "Guia Tático Completo",
  "mech.title": "Mecânicas de Combate & Simulador 5×5",
  "mech.lead": "Aprenda cada regra oficial de combat.cfg, domine as armas de Relâmpago e Gelo, conheça todos os slimes e chefes e teste tudo ao vivo no tabuleiro interativo.",
  "tab.cycle": "1. Ciclo Elemental",
  "tab.special": "2. Especial (2s) & Crítico",
  "tab.slimes": "3. Slimes & Fraquezas",
  "tab.unlocks": "4. Raio, Gelo & Anji",
  "tab.bosses": "5. Chefes & Roleta 12h",
  "cycle.title": "Ciclo Elemental Principal: Fogo → Terra → Vento → Água → Fogo",
  "cycle.leadHtml": "Acertos com vantagem causam <strong>5 de dano</strong> e disparam <strong>respingo (-3)</strong> nos <strong>8 vizinhos</strong> (inclusive diagonais) do mesmo elemento! Elemento neutro causa <strong>3</strong>; atacar com o mesmo elemento do slime causa <strong>0</strong>.",
  "cycle.c1Title": "Fogo vence Terra (-5)",
  "cycle.c1Note": "Joia de Fogo derrota Slime de Terra na hora + respingo (-3) nos vizinhos de Terra.",
  "cycle.c2Title": "Terra vence Vento (-5)",
  "cycle.c2Note": "Joia de Terra derrota Slime de Vento na hora + respingo (-3) nos vizinhos de Vento.",
  "cycle.c3Title": "Vento vence Água (-5)",
  "cycle.c3Note": "Joia de Vento derrota Slime de Água na hora + respingo (-3) nos vizinhos de Água.",
  "cycle.c4Title": "Água vence Fogo (-5)",
  "cycle.c4Note": "Joia de Água derrota Slime de Fogo na hora + respingo (-3) nos vizinhos de Fogo.",
  "cycle.neutralTitle": "Ataque Neutro (-3)",
  "cycle.neutralNote": "Sem vantagem direta no ciclo (ex.: Fogo em Água ou Água em Terra). Causa 3 de dano e 3 pontos, sem respingo.",
  "cycle.zeroTitle": "Mesmo Elemento (0 de dano)",
  "cycle.zeroNote": "Fogo contra Slime de Fogo, Água contra Água, Terra contra Terra ou Vento contra Vento não causam dano.",
  "special.title": "Golpe Especial (Segurar 2s) & Crítico de 25% (2×)",
  "special.c1Title": "Como disparar o Especial",
  "special.c1NoteHtml": "Escolha a joia com vantagem no tabuleiro e <strong>segure a heroína por 2 segundos</strong>. O especial consome <strong>1 estrela</strong>, atinge <strong>todos os slimes visíveis</strong> ao mesmo tempo (sem respingo) usando a tabela normal da joia equipada.",
  "special.c2Title": "Crítico (25% de chance = 2×)",
  "special.c2NoteHtml": "Tanto ataques normais quanto especiais têm <strong>25% de chance crítica</strong>, dobrando todo o dano (5 vira <strong>10</strong>, 3 vira <strong>6</strong>, Anji 4 vira <strong>8</strong>). Você começa a aventura com 3 vidas por tentativa e amplia para <strong>5 vidas</strong> conforme avança na campanha.",
  "slimes.title": "Todos os 13 Slimes da Campanha",
  "slimes.lead": "Slimes fora do ciclo nunca geram respingo nos vizinhos. Confira a vida e a fraqueza exata de cada tipo:",
  "unlocks.title": "Armas Extras & Aliada Anji",
  "unlocks.leadHtml": "Com todas as joias despertadas, a barra inferior exibe os elementos na ordem real: <strong>[Raio, Gelo, Fogo, Água, Terra, Vento]</strong>. Relâmpago e Gelo usam apenas 2 faixas de dano — nunca dão 0!",
  "unlocks.c1Title": "Relâmpago (Caverna)",
  "unlocks.c1NoteHtml": "<strong>-5</strong> + respingo <strong>-3</strong> em Água e Vento; <strong>-3</strong> em todos os demais alvos (Pedra, Joias, Fogo, Terra, etc.).",
  "unlocks.c2Title": "Gelo (Vulcão)",
  "unlocks.c2NoteHtml": "<strong>-5</strong> + respingo <strong>-3</strong> em Fogo e Terra; <strong>-3</strong> em todos os demais alvos (nunca 0 de dano).",
  "unlocks.c3Title": "Anji — Luz Pura (Cachoeira)",
  "unlocks.c3NoteHtml": "Não usa joia: causa <strong>4</strong> (<strong>8</strong> crítico) em qualquer slime, ou <strong>20</strong> (<strong>40</strong> crítico) no especial em chefes compatíveis da metade final da jornada.",
  "bosses.title": "Os 7 Chefes & Roleta de Bônus (12h)",
  "bosses.leadHtml": "Todos os chefes têm <strong>30% de chance de esquiva/erro</strong> nos ataques normais — e <strong>Lifa</strong> também pode defender <strong>30% dos golpes especiais</strong>.",
  "bosses.thBoss": "Chefe",
  "bosses.thRegion": "Região",
  "bosses.thHp": "Vida",
  "bosses.thDodge": "Esquiva",
  "bosses.thWeakness": "Fraquezas e Danos",
  "roulette.title": "Roleta de Bônus (Disponível a cada 12 horas)",
  "roulette.itemSub": "Disponível na Roleta de Bônus a cada 12h.",
  "sim.eyebrow": "Laboratório Tático Interativo",
  "sim.title": "Simulador de Combate 5×5",
  "sim.scenarioBeach": "Cenário: Praia (Ciclo Básico)",
  "sim.scenarioSavanna": "Cenário: Savana (Pedra & Vegetal)",
  "sim.scenarioCave": "Cenário: Caverna (Joias & Raio)",
  "sim.scenarioVulcan": "Cenário: Vulcão (Lava & Gelo)",
  "sim.step1": "1. Escolha a Heroína",
  "sim.step2": "2. Equipe uma Joia (ordem real da barra)",
  "sim.btnSpecial": "★ Golpe Especial (Segurar 2s)",
  "sim.critReal": "Crítico: Real (25%)",
  "sim.critForced": "Crítico: Forçado 2×",
  "sim.btnReset": "Reiniciar Tabuleiro",
  "sim.logLabel": "Registro de Combate",
  "sim.anjiNote": "Anji não precisa de joia — ataques e especiais de Luz Pura.",
  "sim.previewDefault": "Passe o cursor ou clique em qualquer slime do grid 5×5 para prever o dano e o respingo.",
  "sim.previewCrit": "(Crítico 25% dobra para {dmg})",
  "sim.previewSplash": " + respingo (-3) em vizinhos ({targets})",
  "sim.previewHit": "Alvo: {slime} ({hp} HP) → {dmg} de dano{crit}{splash}.",
  "sim.hudRem": "Restantes",
  "sim.hudRes": "Reserva",
  "sim.hudStars": "Estrelas",
  "sim.hudMoves": "Jogadas",
  "sim.hudPts": "Pontos",
  "sim.logReady": "Tabuleiro \"{label}\" pronto (25 visíveis + {reserve} na reserva).",
  "sim.logNoStars": "Sem estrelas restantes! Reinicie o tabuleiro ou troque de cenário.",
  "sim.pureLight": "Luz Pura",
  "sim.zeroDmg": "0 dano (mesmo elemento!)",
  "sim.splashLog": " + respingo (-{sdmg}) em {cnt} vizinho(s)",
  "sim.specialLog": "ESPECIAL (2s) de {hero} ({weapon}){crit}: atingiu {cnt} slimes visíveis ({total} dano total, sem respingo).",
  "sim.victory": "Vitória simulada! Todos os slimes do tabuleiro e da reserva foram derrotados em {moves} jogadas ({score} pts).",
  "sim.anjiPreviewHtml": "<strong>Anji (Luz Pura):</strong> passe o cursor ou toque em um slime. Causa <strong>4</strong> de dano fixo (<strong>8</strong> no crítico) em qualquer slime, sem respingo.",
  "sim.weaponPreviewHtml": "<strong>{hero} + {weapon}:</strong> {summary} Passe o cursor em qualquer slime para prever o respingo.",
  "sim.previewTargetHtml": "<strong>Alvo: {slime} ({hp}/{maxHp} HP)</strong><br>Dano base: <strong>{dmg}</strong> | Crítico (25%): <strong>{critDmg}</strong>",
  "sim.previewSplashCountHtml": " | Respingo nos 8 vizinhos: <strong>{count}</strong> alvo(s) compatível(is) (-3 / -6 crit).",
  "sim.previewNoSplash": " | Sem respingo neste alvo.",
  "gallery.eyebrow": "Galeria do Jogo",
  "gallery.title": "Pôsteres & Capturas Oficiais",
  "gallery.lead": "Artes promocionais criadas para o projeto e capturas reais de gameplay em 360×640 retrato. Clique em qualquer item para ampliar no lightbox.",
  "gallery.all": "Todos (19)",
  "gallery.posters": "Pôsteres (11)",
  "gallery.screenshots": "Capturas (8)",
  "gallery.badgePoster": "Pôster",
  "gallery.badgeScreenshot": "Captura",
  "gallery.close": "✕ Fechar",
  "gallery.prev": "← Anterior",
  "gallery.next": "Próximo →",
  "thanks.eyebrow": "Comunidade & Lançamento Oficial",
  "thanks.title": "Obrigado aos Testadores!",
  "thanks.badge": "Crédito Especial • Beta & Teste Fechado",
  "thanks.p1": "Chroma Blade acaba de ser lançado oficialmente na Google Play! Nada disso seria possível sem cada testador que dedicou seu tempo nos testes fechados, jogou cada fase, encontrou bugs e enviou sugestões valiosas.",
  "thanks.p2": "Nosso muito obrigado de toda a equipe Wyvern Senpai — Elaine, Lara, Alana e até a Lifa se reuniram neste pôster especial para celebrar com vocês a estreia do jogo!",
  "thanks.btnStore": "Baixar Chroma Blade na Google Play →",
  "projects.eyebrow": "Wyvern Senpai Studio",
  "projects.title": "Baixar Versão Completa & Projetos",
  "projects.leadHtml": "Experimente os primeiros capítulos direto no navegador ou escaneie o QR Code abaixo para baixar a versão completa de <strong>Chroma Blade</strong>, já disponível na Google Play.",
  "qr.badge": "Google Play • Lançamento Oficial Disponível!",
  "qr.title": "Chroma Blade no Android (Campanha Completa)",
  "qr.descHtml": "<strong>Chroma Blade já foi lançado na Google Play!</strong> O QR Code está liberado: escaneie com seu celular para baixar a aventura completa (todos os 7 biomas, <strong>Anji</strong>, <strong>Relâmpago</strong>, <strong>Gelo</strong> e a batalha final contra <strong>Lifa</strong>) ou experimente a demo no navegador!",
  "qr.btnStore": "Abrir Google Play Store →",
  "qr.btnDemo": "Jogar Demo Web",
  "qr.btnPrivacy": "Política de Privacidade (Google Play)",
  "hub.play.eyebrow": "HTML5 / WebAssembly • Demo Gratuita",
  "hub.play.title": "Jogar Demo no Navegador ou Baixar no Android",
  "hub.play.leadHtml": "Experimente os <strong>capítulos iniciais</strong> direto no navegador em <code>9:16</code> (<code>360×640</code>) ou escaneie o QR Code para jogar a <strong>campanha completa</strong> no Android.",
  "hub.play.cardTitle": "Demo Web (Início da Campanha)",
  "hub.play.cardDesc": "Da Praia até o primeiro grande guardião. Carregamento sob demanda após o clique.",
  "hub.play.startBtn": "▶ Iniciar Demo no Navegador",
  "hub.play.fullscreen": "⛶ Tela Cheia",
  "hub.play.arcadePageBtn": "Abrir Página Arcade Dedicada →",
  "hub.play.controlsTitle": "Controles & Dicas da Demo Web",
  "hub.play.tip1Html": "<strong>Atacar Slime:</strong> clique ou toque no slime desejado para disparar com a heroína e joia selecionadas.",
  "hub.play.tip2Html": "<strong>Trocar Heroína / Joia:</strong> clique nos ícones da barra inferior para alternar entre Lara, Alana e as joias elementais.",
  "hub.play.tip3Html": "<strong>Golpe Especial (2s):</strong> ao despertar o poder especial na jornada, segure sobre a heroína por 2s para atingir todos os slimes visíveis.",
  "hub.play.tip4Html": "<strong>Escopo da Demo:</strong> jogável nos primeiros capítulos até o encontro inicial de chefe. O progresso fica salvo no <code>IndexedDB</code>.",
  "hub.play.qrTitle": "Google Play — Versão Completa",
  "hub.play.qrDescHtml": "<strong>Já disponível na Google Play!</strong> Escaneie o QR Code liberado ou acesse a página oficial do app para baixar a aventura completa no Android.",
  "play.eyebrow": "Demo Web • Início da Jornada",
  "play.subDescHtml": "Da Praia ao primeiro grande desafio em <code>360×640</code> retrato.",
  "play.btnStart": "▶ Jogar Demo Agora",
  "play.btnTutorial": "Ver Tutorial & Simulador",
  "play.asideEyebrow": "Guia Rápido de Controles",
  "play.asideTitle": "Como jogar no navegador",
  "play.asideLeadHtml": "A versão Web preserva a proporção retrato original (<code>360×640</code>) com pixel art nítida e funciona tanto no mouse quanto por toque no celular.",
  "play.c1Title": "1. Tocar / Clicar no Slime",
  "play.c1DescHtml": "Dispara com a heroína e a joia equipadas. Vantagem causa <strong>-5</strong> e respingo <strong>-3</strong> nos 8 vizinhos iguais!",
  "play.c2Title": "2. Trocar Joia ou Heroína",
  "play.c2Desc": "Clique nos ícones da barra inferior para alternar entre Lara, Alana, Anji e as joias liberadas.",
  "play.c3Title": "3. Segurar 2s na Heroína (Especial)",
  "play.c3Desc": "Mantendo pressionado por 2 segundos, gasta 1 estrela para acertar todos os slimes visíveis.",
  "play.c4Title": "4. Áudio e Progresso Local",
  "play.c4DescHtml": "O som destrava após o primeiro clique/toque. Seu progresso é salvo automaticamente no <code>IndexedDB</code> do navegador.",
  "play.qrDescHtml": "Esta demo cobre os primeiros desafios da Praia. A campanha completa <strong>já está disponível na Google Play</strong> — escaneie o QR Code ao lado para baixar!",
  "proj.btnDemo": "Jogar Demo (Web)",
  "proj.btnStore": "Google Play",
  "proj.btnHub": "Hub Completo",
  "proj.btnPrivacy": "Privacidade",
  "footer.studioDescHtml": "Jogos autorais em pixel art 16-bits. Desenvolvimento: <strong>Augusto Lemes</strong> • Trilha sonora de Chroma Blade: <strong>Luciano Ferrer</strong> (<code>@gatoajatox</code>).",
  "footer.hubDescHtml": "Desenvolvido por <strong>Augusto Lemes</strong> • Música: <strong>Luciano Ferrer</strong> (<code>@gatoajatox</code>).",
  "footer.colNav": "Navegação",
  "footer.colPages": "Páginas",
  "footer.colShortcuts": "Atalhos",
  "footer.linkPrivacyGame": "Política de Privacidade (Chroma Blade)",
  "footer.linkPrivacyStudio": "Política de Privacidade (Estúdio / Google Play)",
  "footer.package": "Pacote Android:",
  "privacy.title": "Política de Privacidade — Chroma Blade",
  "privacy.studioTitle": "Política de Privacidade Oficial — Google Play",
  "privacy.noticeBilingual": "Texto oficial completo em Português e Inglês disponível abaixo para usuários e revisão da Google Play Store.",
};

const pt_PT = {
  ...pt_BR,
  "nav.playBrowser": "Jogar no Browser",
  "story.quoteText": "“As grandes joias evoluídas foram roubadas juntamente com a Chroma Blade. Por isso, entrego-vos estas joias elementais ainda jovens: lutem contra os monstros para fazê-las evoluir nas batalhas!”",
  "hero.btnStore": "Descarregar na Google Play",
  "story.quoteCite": "— Elaine, Grande Espírito e Mestra de Todos os Elementos",
  "story.spoilerP2Html": "Com o feiticeiro misterioso a escapar com as joias, Elaine deixa o apelo para a segunda temporada: <em>“Lara, Alana e Lifa: agora só unidas poderão detê-lo. As joias nas mãos de um mago colocam todo o nosso mundo em perigo!”</em>",
  "special.c2NoteHtml": "Tanto ataques normais quanto especiais têm <strong>25% de hipótese crítica</strong>, duplicando todo o dano (5 vira <strong>10</strong>, 3 vira <strong>6</strong>, Anji 4 vira <strong>8</strong>). Começa a aventura com 3 vidas por tentativa e amplia para <strong>5 vidas</strong> ao avançar na campanha.",
  "play.asideLeadHtml": "A versão Web preserva a proporção retrato original (<code>360×640</code>) com pixel art nítida e funciona tanto no rato como por toque no telemóvel.",
  "play.c4DescHtml": "O som desbloqueia após o primeiro clique/toque. O progresso é guardado automaticamente no <code>IndexedDB</code> do navegador.",
  "privacy.noticeBilingual": "Texto oficial completo em Português e Inglês disponível abaixo para utilizadores e revisão da Google Play Store.",
};

const en = {
  "brand.studioSub": "Indie Studio • 16-bit Pixel Art",
  "brand.hubSub": "by Wyvern Senpai Studio",
  "brand.playTitle": "CHROMA BLADE • ARCADE",
  "brand.playSub": "Portrait Mode 9:16 (360×640)",
  "brand.privacySub": "Privacy Policy • Google Play",
  "lang.label": "Site language",
  "nav.menu": "Menu ☰",
  "nav.story": "Story",
  "nav.storyFull": "Story & Characters",
  "nav.biomes": "Biomes & Bosses",
  "nav.biomesFull": "7 Biomes & Bosses",
  "nav.mechanics": "Mechanics",
  "nav.mechanicsFull": "Mechanics & 5×5 Simulator",
  "nav.tutorialRules": "Tutorial & Rules",
  "nav.tutorial5x5": "Tutorial & 5×5",
  "nav.posters": "Posters",
  "nav.postersFull": "Poster Gallery",
  "nav.projects": "Projects",
  "nav.projectsFull": "Wyvern Senpai Projects",
  "nav.hub": "Chroma Blade Hub",
  "nav.hubFull": "Dedicated Chroma Blade Hub",
  "nav.studio": "Studio",
  "nav.studioBack": "← Wyvern Senpai Portal",
  "nav.studioPortal": "Studio Portal",
  "nav.privacy": "Privacy",
  "nav.privacyFull": "Privacy Policy",
  "nav.playNow": "Play Now",
  "nav.playHere": "Play Here",
  "nav.playBrowser": "Play in Browser",
  "nav.playArcade": "Open 9:16 Arcade Mode",
  "hero.eyebrow": "Available Now on Google Play!",
  "hero.titleHtml": "Recover the legendary <span>Chroma Blade</span> and save the island!",
  "hero.descHtml": "A 16-bit pixel art tactical elemental puzzle where <strong>Lara</strong> (high elves warrior), <strong>Alana</strong> (beastfolk warrior), and <strong>Anji</strong> (spirit of light who fights directly) cross <strong>7 biomes</strong> to rid the island of invading monsters and evolve their still-young elemental gems.",
  "hero.btnPlay": "▶ Play Web Demo",
  "hero.btnStore": "Get it on Google Play",
  "hero.btnHub": "Chroma Blade Hub",
  "hero.stat1": "Biomes & Bosses",
  "hero.stat2": "Grid with Splash",
  "hero.stat3": "In-Game Languages",
  "hub.hero.eyebrow": "Available Now on Google Play • 7 Biomes",
  "hub.hero.titleHtml": "<span>Chroma Blade</span> — Elemental Tactical Puzzle",
  "hub.hero.descHtml": "Wield the spirit weapons of <strong>Lara</strong> (high elves) and <strong>Alana</strong> (beastfolk) with the aid of <strong>Anji</strong> (spirit of light joining battle) to stop the invading monsters' interference and evolve the still-young elemental gems.",
  "hub.hero.btnPlay": "▶ Play Demo in Browser",
  "hub.hero.btnArcade": "9:16 Portrait Arcade",
  "hub.stat1": "Slime Types",
  "hub.stat2": "Unique Bosses",
  "hub.stat3": "Critical Hit (2×)",
  "gem.lightning": "Lightning",
  "gem.ice": "Ice",
  "gem.fire": "Fire",
  "gem.water": "Water",
  "gem.earth": "Earth",
  "gem.wind": "Wind",
  "story.eyebrow": "Official Lore",
  "story.title": "Story & Characters",
  "story.lead": "Monsters from elsewhere invaded the island, interfering with local magic while the sacred relic and great evolved gems were stolen. As a Great Spirit, Elaine cannot interfere directly — so she calls upon Lara and Alana to save the island.",
  "story.cardTitle": "Elaine's Call",
  "story.cardBodyHtml": "<strong>Elaine</strong>, the Great Spirit and master of all elements, cannot act directly in combat. After the Chroma Blade and the great evolved gems were stolen, she grants her <strong>spirit weapons</strong> (Spirit Bow and Twin Daggers) and <strong>still-young elemental gems</strong> to <strong>Lara</strong> (warrior representing the high elves) and <strong>Alana</strong> (warrior of the beastfolk) so they evolve in battle against the invading monsters. Later, <strong>Anji</strong> — being a lesser spirit of light — joins the battle directly.",
  "story.quoteText": "“The great evolved gems were stolen along with the Chroma Blade. Therefore, I grant you these still-young elemental gems. Fight the monsters to make them evolve in battle!”",
  "story.quoteCite": "— Elaine, Great Spirit & Master of All Elements",
  "story.spoilerSummary": "Ancient Temple Spoiler: The truth behind the Chroma Blade",
  "story.spoilerP1Html": "At the top of the Ancient Temple, Elaine confronts her former priestess <strong>Lifa</strong>, who seized the Chroma Blade and evolved gems in rebellion. After Lara and Alana defeat Lifa in battle, it is revealed that the curse and manipulation came from a <strong>hidden wizard from outside the island</strong>, whose true goal was always the Elemental Gems.",
  "story.spoilerP2Html": "As the mysterious wizard escapes with the gems, Elaine calls upon them for Season 2: <em>“Lara, Alana, and Lifa: now only united can you stop him. The gems in a mage's hands put our entire world in danger!”</em>",
  "hub.story.eyebrow": "Story & Cast",
  "hub.story.title": "The Stolen Relic of the Ancient Temple",
  "hub.story.lead": "The island's magic suffers interference from invading monsters from elsewhere. As the Great Spirit and master of all elements, Elaine cannot fight directly, leaving Lara and Alana to save the island.",
  "hub.story.cardTitle": "Spirit Weapons & Still-Young Elemental Gems",
  "hub.story.cardBodyHtml": "When the Chroma Blade and the great evolved gems were stolen, <strong>Elaine</strong> handed her spirit weapons (Spirit Bow and Twin Daggers) along with <strong>still-young elemental gems</strong> to <strong>Lara</strong> and <strong>Alana</strong> to evolve through battle. Along the journey, <strong>Anji</strong> — as a lesser spirit of light — battles alongside them before the forging of <strong>Lightning</strong> and <strong>Ice</strong>.",
  "biomes.eyebrow": "Island Journey",
  "biomes.title": "The 7 Island Biomes",
  "biomes.lead": "From the bright sands of the Beach to the runes of the Ancient Temple, each region brings new slimes, awakening powers, and a fierce guardian.",
  "mech.eyebrow": "Complete Tactical Guide",
  "mech.title": "Combat Mechanics & 5×5 Simulator",
  "mech.lead": "Master every official rule from combat.cfg, wield Lightning and Ice gems, learn all slimes and bosses, and practice live on the interactive board.",
  "tab.cycle": "1. Element Cycle",
  "tab.special": "2. Special (2s) & Crit",
  "tab.slimes": "3. Slimes & Weaknesses",
  "tab.unlocks": "4. Lightning, Ice & Anji",
  "tab.bosses": "5. Bosses & 12h Wheel",
  "cycle.title": "Core Elemental Cycle: Fire → Earth → Wind → Water → Fire",
  "cycle.leadHtml": "Advantage hits deal <strong>5 damage</strong> and trigger <strong>splash (-3)</strong> on all <strong>8 neighbors</strong> (including diagonals) of the same element! Neutral deals <strong>3</strong>; hitting a slime with its own element deals <strong>0</strong>.",
  "cycle.c1Title": "Fire beats Earth (-5)",
  "cycle.c1Note": "Fire gem defeats Earth Slime immediately + splash (-3) to Earth neighbors.",
  "cycle.c2Title": "Earth beats Wind (-5)",
  "cycle.c2Note": "Earth gem defeats Wind Slime immediately + splash (-3) to Wind neighbors.",
  "cycle.c3Title": "Wind beats Water (-5)",
  "cycle.c3Note": "Wind gem defeats Water Slime immediately + splash (-3) to Water neighbors.",
  "cycle.c4Title": "Water beats Fire (-5)",
  "cycle.c4Note": "Water gem defeats Fire Slime immediately + splash (-3) to Fire neighbors.",
  "cycle.neutralTitle": "Neutral Hit (-3)",
  "cycle.neutralNote": "No direct cycle advantage (e.g., Fire vs Water or Water vs Earth). Deals 3 damage and 3 points, no splash.",
  "cycle.zeroTitle": "Same Element (0 damage)",
  "cycle.zeroNote": "Fire vs Fire Slime, Water vs Water, Earth vs Earth, or Wind vs Wind deal zero damage.",
  "special.title": "Special Attack (Hold 2s) & 25% Critical (2×)",
  "special.c1Title": "How to unleash Specials",
  "special.c1NoteHtml": "Select an advantaged gem on the board and <strong>hold the heroine for 2 seconds</strong>. Specials spend <strong>1 star</strong> and strike <strong>every visible slime</strong> simultaneously (no splash) using the equipped gem's damage table.",
  "special.c2Title": "Critical Hit (25% chance = 2×)",
  "special.c2NoteHtml": "Both normal and special attacks have a <strong>25% critical chance</strong>, doubling all damage (5 becomes <strong>10</strong>, 3 becomes <strong>6</strong>, Anji 4 becomes <strong>8</strong>). You begin with 3 lives per try and grow to <strong>5 lives</strong> as you progress.",
  "slimes.title": "All 13 Campaign Slimes",
  "slimes.lead": "Out-of-cycle slimes never splash onto neighbors. Check each slime's HP and exact weakness:",
  "unlocks.title": "Extra Weapons & Ally Anji",
  "unlocks.leadHtml": "Once all gems awaken, the bottom bar shows them in real order: <strong>[Lightning, Ice, Fire, Water, Earth, Wind]</strong>. Lightning and Ice use only 2 damage tiers — never 0!",
  "unlocks.c1Title": "Lightning (Cave)",
  "unlocks.c1NoteHtml": "<strong>-5</strong> + splash <strong>-3</strong> on Water and Wind; <strong>-3</strong> on all other targets (Stone, Gems, Fire, Earth, etc.).",
  "unlocks.c2Title": "Ice (Volcano)",
  "unlocks.c2NoteHtml": "<strong>-5</strong> + splash <strong>-3</strong> on Fire and Earth; <strong>-3</strong> on all other targets (never 0 damage).",
  "unlocks.c3Title": "Anji — Pure Light (Waterfall)",
  "unlocks.c3NoteHtml": "Uses no gem: deals <strong>4</strong> (<strong>8</strong> crit) on any slime, or <strong>20</strong> (<strong>40</strong> crit) special on compatible bosses in the second half.",
  "bosses.title": "The 7 Bosses & Bonus Wheel (12h)",
  "bosses.leadHtml": "All bosses have a <strong>30% dodge/miss chance</strong> on normal attacks — and <strong>Lifa</strong> can also defend <strong>30% of specials</strong>.",
  "bosses.thBoss": "Boss",
  "bosses.thRegion": "Region",
  "bosses.thHp": "HP",
  "bosses.thDodge": "Dodge",
  "bosses.thWeakness": "Weaknesses & Damage",
  "roulette.title": "Bonus Wheel (Available every 12 hours)",
  "roulette.itemSub": "Available in the Bonus Wheel every 12h.",
  "sim.eyebrow": "Interactive Tactical Lab",
  "sim.title": "5×5 Combat Simulator",
  "sim.scenarioBeach": "Scenario: Beach (Core Cycle)",
  "sim.scenarioSavanna": "Scenario: Savanna (Stone & Vegetable)",
  "sim.scenarioCave": "Scenario: Cave (Gems & Lightning)",
  "sim.scenarioVulcan": "Scenario: Volcano (Lava & Ice)",
  "sim.step1": "1. Pick the Heroine",
  "sim.step2": "2. Equip a Gem (real bar order)",
  "sim.btnSpecial": "★ Special Attack (Hold 2s)",
  "sim.critReal": "Crit: Real (25%)",
  "sim.critForced": "Crit: Forced 2×",
  "sim.btnReset": "Reset Board",
  "sim.logLabel": "Combat Log",
  "sim.anjiNote": "Anji needs no gem — Pure Light normal and special strikes.",
  "sim.previewDefault": "Hover or click any slime on the 5×5 grid to preview damage and splash.",
  "sim.previewCrit": "(25% Crit doubles to {dmg})",
  "sim.previewSplash": " + splash (-3) on neighbors ({targets})",
  "sim.previewHit": "Target: {slime} ({hp} HP) → {dmg} damage{crit}{splash}.",
  "sim.hudRem": "Remaining",
  "sim.hudRes": "Reserve",
  "sim.hudStars": "Stars",
  "sim.hudMoves": "Moves",
  "sim.hudPts": "Score",
  "sim.logReady": "Board \"{label}\" ready (25 visible + {reserve} in reserve).",
  "sim.logNoStars": "No stars left! Reset the board or switch scenario.",
  "sim.pureLight": "Pure Light",
  "sim.zeroDmg": "0 damage (same element!)",
  "sim.splashLog": " + splash (-{sdmg}) on {cnt} neighbor(s)",
  "sim.specialLog": "SPECIAL (2s) by {hero} ({weapon}){crit}: hit {cnt} visible slimes ({total} total damage, no splash).",
  "sim.victory": "Simulated victory! Board and reserve cleared in {moves} moves ({score} pts).",
  "sim.anjiPreviewHtml": "<strong>Anji (Pure Light):</strong> hover or tap any slime. Deals fixed <strong>4</strong> damage (<strong>8</strong> crit) to any slime, no splash.",
  "sim.weaponPreviewHtml": "<strong>{hero} + {weapon}:</strong> {summary} Hover any slime to preview splash.",
  "sim.previewTargetHtml": "<strong>Target: {slime} ({hp}/{maxHp} HP)</strong><br>Base damage: <strong>{dmg}</strong> | Crit (25%): <strong>{critDmg}</strong>",
  "sim.previewSplashCountHtml": " | Splash to 8 neighbors: <strong>{count}</strong> matching target(s) (-3 / -6 crit).",
  "sim.previewNoSplash": " | No splash on this target.",
  "gallery.eyebrow": "Game Gallery",
  "gallery.title": "Official Posters & Screenshots",
  "gallery.lead": "Promotional artwork and real 360×640 portrait gameplay screenshots. Click any item to open the lightbox.",
  "gallery.all": "All (19)",
  "gallery.posters": "Posters (11)",
  "gallery.screenshots": "Screenshots (8)",
  "gallery.badgePoster": "Poster",
  "gallery.badgeScreenshot": "Screenshot",
  "gallery.close": "✕ Close",
  "gallery.prev": "← Previous",
  "gallery.next": "Next →",
  "thanks.eyebrow": "Community & Official Launch",
  "thanks.title": "Thank You to Our Playtesters!",
  "thanks.badge": "Special Credits • Closed Testing",
  "thanks.p1": "Chroma Blade is officially live on Google Play! None of this would be possible without every playtester who joined closed testing, cleared stages, reported bugs, and shared thoughtful feedback.",
  "thanks.p2": "A heartfelt thank-you from Wyvern Senpai — Elaine, Lara, Alana, and even Lifa gathered in this special poster to celebrate the launch with you!",
  "thanks.btnStore": "Download Chroma Blade on Google Play →",
  "projects.eyebrow": "Wyvern Senpai Studio",
  "projects.title": "Download Full Version & Projects",
  "projects.leadHtml": "Try the opening chapters in your browser or scan the QR Code below to download the full release of <strong>Chroma Blade</strong>, out now on Google Play.",
  "qr.badge": "Google Play • Official Launch Available Now!",
  "qr.title": "Chroma Blade on Android (Full Campaign)",
  "qr.descHtml": "<strong>Chroma Blade is out now on Google Play!</strong> The QR Code is unlocked: scan with your phone to download the complete adventure (all 7 biomes, <strong>Anji</strong>, <strong>Lightning</strong>, <strong>Ice</strong>, and the final showdown against <strong>Lifa</strong>) or try the browser demo!",
  "qr.btnStore": "Open Google Play Store →",
  "qr.btnDemo": "Play Web Demo",
  "qr.btnPrivacy": "Privacy Policy (Google Play)",
  "hub.play.eyebrow": "HTML5 / WebAssembly • Free Demo",
  "hub.play.title": "Play Demo in Browser or Get it on Android",
  "hub.play.leadHtml": "Play the <strong>opening chapters</strong> directly in your browser in <code>9:16</code> (<code>360×640</code>) or scan the QR Code for the <strong>full campaign</strong> on Android.",
  "hub.play.cardTitle": "Web Demo (Early Campaign)",
  "hub.play.cardDesc": "From the Beach to the first great guardian. Loads on demand after clicking.",
  "hub.play.startBtn": "▶ Launch Browser Demo",
  "hub.play.fullscreen": "⛶ Fullscreen",
  "hub.play.arcadePageBtn": "Open Dedicated Arcade Page →",
  "hub.play.controlsTitle": "Controls & Web Demo Tips",
  "hub.play.tip1Html": "<strong>Attack Slime:</strong> click or tap a slime to strike with the selected heroine and gem.",
  "hub.play.tip2Html": "<strong>Switch Heroine / Gem:</strong> click icons on the bottom bar to swap between Lara, Alana, and elemental gems.",
  "hub.play.tip3Html": "<strong>Special Attack (2s):</strong> once specials awaken, hold on the heroine for 2s to strike all visible slimes.",
  "hub.play.tip4Html": "<strong>Demo Scope:</strong> playable through the opening chapters up to the first boss encounter. Progress saves in <code>IndexedDB</code>.",
  "hub.play.qrTitle": "Google Play — Full Version",
  "hub.play.qrDescHtml": "<strong>Available now on Google Play!</strong> Scan the unlocked QR Code or open the Play Store page to download the full campaign on Android.",
  "play.eyebrow": "Web Demo • Start of Journey",
  "play.subDescHtml": "From the Beach to the first major challenge in <code>360×640</code> portrait.",
  "play.btnStart": "▶ Play Demo Now",
  "play.btnTutorial": "View Tutorial & Simulator",
  "play.asideEyebrow": "Quick Controls Guide",
  "play.asideTitle": "How to play in your browser",
  "play.asideLeadHtml": "The Web version preserves the crisp <code>360×640</code> pixel-art portrait frame and works smoothly with mouse or mobile touch.",
  "play.c1Title": "1. Tap / Click a Slime",
  "play.c1DescHtml": "Strikes with the equipped heroine and gem. Advantage deals <strong>-5</strong> plus <strong>-3</strong> splash to matching neighbors!",
  "play.c2Title": "2. Switch Gem or Heroine",
  "play.c2Desc": "Click the bottom bar icons to switch between Lara, Alana, Anji, and unlocked gems.",
  "play.c3Title": "3. Hold 2s on Heroine (Special)",
  "play.c3Desc": "Holding for 2 seconds spends 1 star to strike all visible slimes.",
  "play.c4Title": "4. Audio & Local Save",
  "play.c4DescHtml": "Audio unlocks after your first tap/click. Progress saves automatically in your browser's <code>IndexedDB</code>.",
  "play.qrDescHtml": "This demo covers the opening Beach challenges. The full campaign is <strong>out now on Google Play</strong> — scan the QR Code alongside to download!",
  "proj.btnDemo": "Play Demo (Web)",
  "proj.btnStore": "Google Play",
  "proj.btnHub": "Full Hub",
  "proj.btnPrivacy": "Privacy",
  "footer.studioDescHtml": "Original 16-bit pixel art games. Development: <strong>Augusto Lemes</strong> • Chroma Blade Soundtrack: <strong>Luciano Ferrer</strong> (<code>@gatoajatox</code>).",
  "footer.hubDescHtml": "Developed by <strong>Augusto Lemes</strong> • Music: <strong>Luciano Ferrer</strong> (<code>@gatoajatox</code>).",
  "footer.colNav": "Navigation",
  "footer.colPages": "Pages",
  "footer.colShortcuts": "Shortcuts",
  "footer.linkPrivacyGame": "Privacy Policy (Chroma Blade)",
  "footer.linkPrivacyStudio": "Privacy Policy (Studio / Google Play)",
  "footer.package": "Android Package:",
  "privacy.title": "Privacy Policy — Chroma Blade",
  "privacy.studioTitle": "Official Privacy Policy — Google Play",
  "privacy.noticeBilingual": "Full official policy is shown below in both Portuguese and English (scroll to #en-us for English).",
};

export const UI_TRANSLATIONS = {
  pt_BR,
  pt_PT,
  en,
  es: UI_ES,
  es_MX: UI_ES_MX,
  es_ES: UI_ES_ES,
  fr: UI_FR,
  ja: UI_JA,
  ko: UI_KO,
  th: UI_TH,
  vi: UI_VI,
  fil: UI_FIL,
  id: UI_ID,
  hi: UI_HI,

};

let currentLocale = DEFAULT_LOCALE;

export function getActiveLocale() {
  return currentLocale;
}

export function setActiveLocale(locale) {
  currentLocale = saveLocale(locale);
  const meta = getLocaleMeta(currentLocale);
  document.documentElement.lang = meta.htmlLang;
  return currentLocale;
}

export function t(key, vars = null, locale = currentLocale) {
  const dict = UI_TRANSLATIONS[locale] || UI_TRANSLATIONS[DEFAULT_LOCALE];
  let out = dict[key] ?? UI_TRANSLATIONS[DEFAULT_LOCALE][key] ?? pt_BR[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      out = out.replaceAll(`{${k}}`, String(v));
    }
  }
  return out;
}

export function applyDomTranslations(locale = currentLocale) {
  const pageKey = document.body.dataset.page || "home";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n, null, locale);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml, null, locale);
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const spec = el.dataset.i18nAttr; // format: "attr:key"
    const [attr, key] = spec.split(":");
    if (attr && key) el.setAttribute(attr, t(key, null, locale));
  });

  // Update <title> concisely by page
  const titleMap = {
    home: "Wyvern Senpai — Chroma Blade",
    hub: "Chroma Blade — Wyvern Senpai Studio",
    play: `${t("nav.playNow", null, locale)} — Chroma Blade (9:16)`,
    privacy: t("privacy.title", null, locale),
    studio_privacy: t("privacy.studioTitle", null, locale),
  };
  if (titleMap[pageKey]) {
    document.title = titleMap[pageKey];
  }
}

export function initLanguagePicker(onLocaleChange) {
  const selects = Array.from(document.querySelectorAll("[data-lang-select]"));
  if (!selects.length) return;

  for (const sel of selects) {
    sel.innerHTML = SUPPORTED_LOCALES.map(
      (opt) => `<option value="${opt.locale}">${opt.label}</option>`
    ).join("");
    sel.value = currentLocale;
    sel.setAttribute("aria-label", t("lang.label", null, currentLocale));
    sel.addEventListener("change", () => {
      const next = setActiveLocale(sel.value);
      selects.forEach((other) => {
        other.value = next;
        other.setAttribute("aria-label", t("lang.label", null, next));
      });
      applyDomTranslations(next);
      if (typeof onLocaleChange === "function") {
        onLocaleChange(next);
      }
    });
  }
}
