import {
  API_GLOSSARY,
  ArcadeFiltrationStage,
  HACKER_CATEGORIES,
  SWITCH_MODES,
  TRACK_CONFIGS,
  renderGoodUserSvg,
  renderMiniCharacterSvg
} from './game-world.js?v=34';
import { AttackStoryboard, EXPLAINERS } from './explainers.js?v=34';

const dom = {
  mainWrap: document.getElementById('top'),
  legendSection: document.getElementById('breach-legend'),
  footer: document.querySelector('.quiet-footer'),
  titleScreen: document.getElementById('title-screen'),
  titleHeading: document.getElementById('title-heading'),
  playScreen: document.getElementById('play-screen'),
  playHeading: document.getElementById('play-heading'),
  btnStartGame: document.getElementById('btn-start-game'),
  btnBackMenu: document.getElementById('btn-back-menu'),
  btnQuickTrack: document.getElementById('btn-quick-track'),
  labelQuickTrack: document.getElementById('label-quick-track'),
  btnQuickRole: document.getElementById('btn-quick-role'),
  labelQuickRole: document.getElementById('label-quick-role'),
  btnPause: document.getElementById('btn-pause'),
  labelPause: document.getElementById('label-pause'),
  btnTrackWorkforce: document.getElementById('btn-track-workforce'),
  btnTrackConsumer: document.getElementById('btn-track-consumer'),
  btnDefend: document.getElementById('btn-mode-defend'),
  btnAttack: document.getElementById('btn-mode-attack'),
  canvas: document.getElementById('world-canvas'),
  defendHud: document.getElementById('defend-hud'),
  attackHud: document.getElementById('attack-hud'),
  gaugeSecurity: document.getElementById('gauge-security'),
  valSecurity: document.getElementById('val-security'),
  gaugeFriction: document.getElementById('gauge-friction'),
  labelMetric2: document.getElementById('label-metric2'),
  valFriction: document.getElementById('val-friction'),
  gaugeCost: document.getElementById('gauge-cost'),
  valCost: document.getElementById('val-cost'),
  verdictPill: document.getElementById('verdict-pill'),
  atkGaugeBreach: document.getElementById('atk-gauge-breach'),
  valAtkBreach: document.getElementById('val-atk-breach'),
  valAtkBlocked: document.getElementById('val-atk-blocked'),
  valAtkHits: document.getElementById('val-atk-hits'),
  atkVerdictPill: document.getElementById('atk-verdict-pill'),
  hudBreakdown: document.getElementById('hud-breakdown'),
  hudBreakdownText: document.getElementById('hud-breakdown-text'),
  btnCloseBreakdown: document.getElementById('btn-close-breakdown'),
  goalText: document.getElementById('goal-text'),
  liveCounts: document.getElementById('live-counts'),
  diagnosticBar: document.getElementById('diagnostic-bar'),
  diagnosticBadge: document.getElementById('diagnostic-badge'),
  diagnosticText: document.getElementById('diagnostic-text'),
  threatMatrix: document.getElementById('threat-matrix'),
  matrixFilters: document.getElementById('matrix-filters'),
  matrixLastEvent: document.getElementById('matrix-last-event'),
  btnReset: document.getElementById('btn-reset'),
  btnMute: document.getElementById('btn-mute'),
  labelMute: document.getElementById('label-mute'),
  btnHelp: document.getElementById('btn-help'),
  defendDock: document.getElementById('defend-dock'),
  presetBar: document.getElementById('preset-bar'),
  gateTabs: document.getElementById('gate-tabs'),
  activePanel: document.getElementById('active-panel'),
  attackDock: document.getElementById('attack-dock'),
  targetGrid: document.getElementById('target-grid'),
  mysteryBar: document.getElementById('mystery-bar'),
  mysteryMsg: document.getElementById('mystery-msg'),
  btnRevealMystery: document.getElementById('btn-reveal-mystery'),
  btnRerollMystery: document.getElementById('btn-reroll-mystery'),
  attackThreats: document.getElementById('attack-threats'),
  modal: document.getElementById('info-modal'),
  modalTitle: document.getElementById('modal-title'),
  btnCloseModal: document.getElementById('btn-close-modal'),
  storyList: document.getElementById('story-list'),
  legendHeading: document.getElementById('legend-heading'),
  legendSub: document.getElementById('legend-sub'),
  legendFilters: document.getElementById('legend-filters'),
  legendBreachGrid: document.getElementById('legend-breach-grid'),
  legendApiGrid: document.getElementById('legend-api-grid'),
  btnMusic: document.getElementById('btn-music'),
  btnSfx: document.getElementById('btn-sfx'),
  announcer: document.getElementById('live-announcer'),
  previewArt: document.getElementById('preview-art'),
  previewHeading: document.getElementById('preview-heading'),
  previewBoard: document.getElementById('preview-board'),
  previewLesson: document.getElementById('preview-lesson'),
  btnPreviewNext: document.getElementById('btn-preview-next'),
  coach: document.getElementById('coach'),
  coachStep: document.getElementById('coach-step'),
  coachText: document.getElementById('coach-text'),
  btnCoachNext: document.getElementById('btn-coach-next'),
  btnCoachSkip: document.getElementById('btn-coach-skip'),
  btnReplayTour: document.getElementById('btn-replay-tour'),
  btnMatrixAll: document.getElementById('btn-matrix-all'),
  exModal: document.getElementById('explainer-modal'),
  exArt: document.getElementById('explainer-art'),
  exTag: document.getElementById('explainer-tag'),
  exTitle: document.getElementById('explainer-title'),
  exLesson: document.getElementById('explainer-lesson'),
  exBoard: document.getElementById('explainer-board'),
  exFix: document.getElementById('explainer-fix'),
  exFixText: document.getElementById('explainer-fix-text'),
  exWhere: document.getElementById('explainer-where'),
  btnExClose: document.getElementById('btn-close-explainer'),
  btnExPlay: document.getElementById('btn-explainer-play'),
  btnExSolo: document.getElementById('btn-explainer-solo'),
  btnExNext: document.getElementById('btn-explainer-next')
};

function detectInitialParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    const t = (params.get('track') || params.get('mode') || '').toLowerCase();
    const r = (params.get('role') || '').toLowerCase();
    const skipIntro = params.get('play') === '1';
    return {
      track: t === 'consumer' || t === 'b2c' ? 'consumer' : 'workforce',
      role: r === 'attack' ? 'attack' : 'defend',
      skipIntro
    };
  } catch {
    return { track: 'workforce', role: 'defend', skipIntro: false };
  }
}

const init = detectInitialParams();
let currentTrack = init.track;
let selectedRole = init.role;
let inGame = false;
let activeTab = 'shield';
let renderedPanelKey = '';
let renderedTrackForMatrices = '';
let openMetricKey = null;
let matrixFilter = 'all';
let legendFilter = 'all';
let threatsFilter = 'all';

// Sound starts OFF by default so opening at work or with VoiceOver is quiet
let masterSoundOn = false;
let musicOn = false;
let sfxOn = true;
let lastState = null;
let lastModalOpener = null;
// First-run coach state (declared early because syncUI reads it during stage construction)
let coachIdx = -1;
let coachStackSig = '';
let coachTrack = '';

function getCfg() {
  return TRACK_CONFIGS[currentTrack] || TRACK_CONFIGS.workforce;
}

function announce(msg) {
  if (!dom.announcer) return;
  dom.announcer.textContent = '';
  window.requestAnimationFrame(() => {
    dom.announcer.textContent = msg;
  });
}

function toneForDefense(val) {
  if (val === null) return 'warn';
  if (val >= 80) return 'ok';
  if (val >= 50) return 'warn';
  return 'danger';
}

function titleCaseVerdict(v) {
  const map = {
    'BREACHING': 'Breaching',
    'PARTIAL DEFENSE': 'Partial Defense',
    'HOLDING (HIGH COST)': 'Holding (High Cost)',
    'OPTIMAL STACK': 'Optimal Stack',
    'OPS ROLLBACK': 'Ops Rollback',
    'GROWTH ROLLBACK': 'Growth Rollback',
    'NO THREATS': 'No Threats On'
  };
  return map[v] || v;
}

function trackShortName(cfg) {
  return cfg.id === 'consumer' ? 'B2C' : 'Workforce';
}

function categoriesForTrack(cfg) {
  return HACKER_CATEGORIES.map((c) => ({
    ...c,
    items: cfg.hackers.filter((h) => h.cat === c.id)
  })).filter((g) => g.items.length > 0);
}

function buildFilterBarMarkup(groups, activeId, attrName, totalCount, includeLeaking = false) {
  const pills = [
    `<button type="button" class="cat-pill${activeId === 'all' ? ' is-active' : ''}" data-${attrName}="all" aria-pressed="${activeId === 'all'}">All <span class="cat-count">${totalCount}</span></button>`
  ];
  if (includeLeaking) {
    pills.push(
      `<button type="button" class="cat-pill cat-pill-alert${activeId === 'leaking' ? ' is-active' : ''}" data-${attrName}="leaking" aria-pressed="${activeId === 'leaking'}">Getting in <span class="cat-count" id="matrix-leaking-count">${totalCount}</span></button>`
    );
  }
  for (const g of groups) {
    const active = activeId === g.id;
    pills.push(
      `<button type="button" class="cat-pill${active ? ' is-active' : ''}" data-${attrName}="${g.id}" aria-pressed="${active}">${g.short || g.label} <span class="cat-count">${g.items.length}</span></button>`
    );
  }
  return pills.join('');
}

function applyMatrixFilter() {
  if (!dom.threatMatrix) return;
  if (dom.matrixFilters) {
    dom.matrixFilters.querySelectorAll('[data-matrix-filter]').forEach((b) => {
      const on = b.dataset.matrixFilter === matrixFilter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }
  let visibleTotal = 0;
  dom.threatMatrix.querySelectorAll('.matrix-group').forEach((grp) => {
    const cat = grp.dataset.cat;
    let groupVisible = 0;
    grp.querySelectorAll('.matrix-item').forEach((item) => {
      let show = true;
      if (matrixFilter === 'leaking') {
        show = item.dataset.status === 'danger' || item.dataset.status === 'warn';
      } else if (matrixFilter !== 'all') {
        show = cat === matrixFilter;
      }
      item.hidden = !show;
      if (show) groupVisible++;
    });
    grp.hidden = groupVisible === 0;
    visibleTotal += groupVisible;
  });
  const emptyEl = dom.threatMatrix.querySelector('.matrix-empty');
  if (emptyEl) {
    emptyEl.hidden = visibleTotal > 0;
  }
}

function applyLegendFilter() {
  if (!dom.legendBreachGrid) return;
  if (dom.legendFilters) {
    dom.legendFilters.querySelectorAll('[data-legend-filter]').forEach((b) => {
      const on = b.dataset.legendFilter === legendFilter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }
  dom.legendBreachGrid.querySelectorAll('.legend-group').forEach((grp) => {
    grp.hidden = legendFilter !== 'all' && grp.dataset.cat !== legendFilter;
  });
}

function applyThreatsFilter(container) {
  if (!container) return;
  container.querySelectorAll('[data-threats-filter]').forEach((b) => {
    const on = b.dataset.threatsFilter === threatsFilter;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  container.querySelectorAll('.hacker-chip').forEach((chip) => {
    chip.hidden = threatsFilter !== 'all' && chip.dataset.cat !== threatsFilter;
  });
}

function hackerCount() {
  return getCfg().hackers.length;
}

function syncTitleButtons() {
  const isConsumer = currentTrack === 'consumer';
  dom.btnTrackWorkforce.classList.toggle('is-active', !isConsumer);
  dom.btnTrackWorkforce.setAttribute('aria-pressed', String(!isConsumer));
  dom.btnTrackConsumer.classList.toggle('is-active', isConsumer);
  dom.btnTrackConsumer.setAttribute('aria-pressed', String(isConsumer));

  const isAttack = selectedRole === 'attack';
  dom.btnDefend.classList.toggle('is-active', !isAttack);
  dom.btnDefend.setAttribute('aria-pressed', String(!isAttack));
  dom.btnAttack.classList.toggle('is-active', isAttack);
  dom.btnAttack.setAttribute('aria-pressed', String(isAttack));

  if (dom.btnStartGame) {
    dom.btnStartGame.textContent = isAttack ? 'Start Attacking →' : 'Start Defending →';
  }
}

function buildApiGlossary() {
  if (!dom.legendApiGrid) return;
  dom.legendApiGrid.innerHTML = API_GLOSSARY.map(
    (item) => `
      <div class="api-card">
        <div class="api-card-head">
          <strong class="api-name">${item.name}</strong>
          <span class="api-slot">${item.slot}</span>
        </div>
        <p class="api-desc">${item.desc}</p>
      </div>
    `
  ).join('');
}

function buildGateTabsOnce() {
  if (dom.gateTabs.children.length > 0) return;
  const defs = [
    { id: 'shield', name: '1. Login' },
    { id: 'radar', name: '2A. Signals' },
    { id: 'door', name: '2B. <span class="nowrap">Step-Up</span>' },
    { id: 'threats', name: 'Threats' }
  ];
  dom.gateTabs.innerHTML = defs
    .map(
      (t) => `
        <button
          type="button"
          class="gate-tab"
          id="tab-${t.id}"
          role="tab"
          aria-selected="false"
          aria-controls="active-panel"
          tabindex="-1"
          data-tab="${t.id}"
          data-tone="neutral"
        >
          <span class="tab-top">
            <span class="tab-dot" aria-hidden="true"></span>
            <span class="tab-name">${t.name}</span>
          </span>
          <span class="tab-val"></span>
        </button>
      `
    )
    .join('');
}

function buildTrackStaticContent() {
  const cfg = getCfg();

  if (dom.labelMetric2) {
    dom.labelMetric2.textContent = cfg.metric2Label;
  }
  const guideWin = document.getElementById('guide-win-text');
  if (guideWin) guideWin.textContent = winLine();
  if (dom.goalText) {
    dom.goalText.textContent = cfg.goalLine;
  }

  // Defend Quick Presets
  if (dom.presetBar) {
    const labelHtml = `<span class="preset-label">Quick Try:</span>`;
    const btnsHtml = cfg.presets
      .map(
        (p) => `
          <button type="button" class="preset-btn" data-defend-preset="${p.id}" aria-pressed="false">
            ${p.shortLabel}
          </button>
        `
      )
      .join('');
    dom.presetBar.innerHTML = `${labelHtml}<div class="preset-btns" data-count="${cfg.presets.length}">${btnsHtml}</div>`;
  }

  // Attack targets
  dom.targetGrid.innerHTML = cfg.targets
    .map(
      (t, idx) => `
        <button type="button" class="target-card${idx === 0 ? ' is-active' : ''}" data-preset="${t.id}" aria-pressed="${idx === 0}">
          <span class="target-title">${t.label}</span>
          <span class="target-sub">${t.sub}</span>
        </button>
      `
    )
    .join('');

  const groups = categoriesForTrack(cfg);

  // Threat Matrix filters + grouped skeleton (updated in-place, never destroyed on ticks)
  if (dom.matrixFilters) {
    dom.matrixFilters.innerHTML = buildFilterBarMarkup(groups, matrixFilter, 'matrix-filter', cfg.hackers.length, true);
  }
  if (dom.threatMatrix) {
    dom.threatMatrix.dataset.count = String(cfg.hackers.length);
    dom.threatMatrix.innerHTML =
      groups
        .map(
          (g) => `
            <div class="matrix-group" data-cat="${g.id}">
              <div class="matrix-group-head">
                <span class="matrix-group-label">${g.label}</span>
                <span class="matrix-group-count">${g.items.length}</span>
              </div>
              <div class="matrix-group-grid">
                ${g.items
                  .map(
                    (h) => `
                      <button
                        type="button"
                        class="matrix-item"
                        data-matrix-hacker="${h.id}"
                        data-cat="${h.cat}"
                        data-status="breaching"
                        aria-haspopup="dialog"
                      >
                        <span class="matrix-art">${renderMiniCharacterSvg(h.id)}</span>
                        <span class="matrix-info">
                          <strong class="matrix-name">${h.shortMobile}</strong>
                          <span class="matrix-reason"></span>
                        </span>
                        <span class="matrix-pill" aria-hidden="true"></span>
                        <span class="matrix-how" aria-hidden="true">How it works ›</span>
                      </button>
                    `
                  )
                  .join('')}
              </div>
            </div>
          `
        )
        .join('') +
      `<p class="matrix-empty" hidden>Every active attacker is blocked on this stack.</p>`;
  }

  // Attack Threats skeleton (updated in-place)
  if (dom.attackThreats) {
    dom.attackThreats.innerHTML = buildThreatsContainerMarkup(cfg);
    applyThreatsFilter(dom.attackThreats);
  }

  renderedTrackForMatrices = currentTrack;
  renderedPanelKey = '';

  // Modal stories
  if (dom.modalTitle) {
    dom.modalTitle.textContent = `Identity Blindspots: ${trackShortName(cfg)} Guide`;
  }
  dom.storyList.innerHTML = cfg.hackers
    .map(
      (h) => `
        <li class="story-item">
          <span class="story-art">${renderMiniCharacterSvg(h.id)}</span>
          <div class="story-copy">
            <strong class="story-title">${h.line1} ${h.line2} (${h.attackTag})</strong>
            <span>${h.story}</span>
          </div>
        </li>
      `
    )
    .join('');

  // Below-the-fold Attack Playbooks (grouped by category + filterable)
  if (dom.legendHeading) dom.legendHeading.textContent = cfg.legendHeading;
  if (dom.legendSub) dom.legendSub.textContent = cfg.legendSub;
  if (dom.legendFilters) {
    dom.legendFilters.innerHTML = buildFilterBarMarkup(groups, legendFilter, 'legend-filter', cfg.hackers.length, false);
  }
  if (dom.legendBreachGrid) {
    dom.legendBreachGrid.innerHTML = groups
      .map(
        (g) => `
          <div class="legend-group" data-cat="${g.id}">
            <h3 class="legend-group-title">${g.label} <span class="legend-group-count">${g.items.length}</span></h3>
            <div class="breach-grid">
              ${g.items
                .map((h) => {
                  const pills = (h.stoppedBy || [])
                    .map((tag) => `<span class="defense-pill">${tag}</span>`)
                    .join('');
                  return `
                    <article class="breach-card" data-hacker="${h.id}">
                      <div class="breach-card-head">
                        <div class="breach-id-group">
                          <span class="breach-art">${renderMiniCharacterSvg(h.id)}</span>
                          <div>
                            <h4 class="breach-name">${h.line1} ${h.line2}</h4>
                            <span class="breach-meta">${h.year} · ${h.attackTag}</span>
                          </div>
                        </div>
                      </div>
                      <p class="breach-story"><strong>How it works:</strong> ${h.story}</p>
                      <p class="breach-precedent">${h.precedent}</p>
                      <div class="breach-defense">
                        <div class="breach-defense-head">
                          <span class="breach-defense-label">What stops it</span>
                          <div class="defense-pills">${pills}</div>
                        </div>
                        <p class="breach-counter">${h.counter}</p>
                      </div>
                      <div class="breach-actions">
                        <button type="button" class="watch-btn" data-watch-hacker="${h.id}" aria-haspopup="dialog">Watch how it works</button>
                        <button
                          type="button"
                          class="solo-btn"
                          data-solo-hacker="${h.id}"
                          aria-label="Test ${h.line1} ${h.line2} alone on the game board"
                        >Test it alone ↑</button>
                      </div>
                    </article>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
      )
      .join('');
    applyLegendFilter();
  }
}

function buildThreatsContainerMarkup(cfg) {
  const groups = categoriesForTrack(cfg);
  const filterBar = buildFilterBarMarkup(groups, threatsFilter, 'threats-filter', cfg.hackers.length, false);
  const chips = cfg.hackers
    .map(
      (h) => `
        <button
          type="button"
          class="hacker-chip is-on"
          data-hacker="${h.id}"
          data-cat="${h.cat}"
          role="switch"
          aria-checked="true"
        >
          <span class="chip-top-row">
            <span class="chip-art">${renderMiniCharacterSvg(h.id)}</span>
            <span class="chip-state-tag">ON</span>
          </span>
          <span class="chip-name">${h.shortMobile || h.line1}</span>
          <span class="chip-status"></span>
        </button>
      `
    )
    .join('');

  return `
    <div class="cat-filter-bar threats-filter-bar" role="group" aria-label="Filter threats by category">${filterBar}</div>
    <div class="threats-grid" role="group" aria-label="Toggle attackers on or off">${chips}</div>
    <div class="threats-foot">
      <div class="good-legend">
        <span class="good-key">${renderGoodUserSvg(false)}<span>Cell User</span></span>
        <span class="good-key">${renderGoodUserSvg(true)}<span>Wi-Fi User</span></span>
      </div>
      <div class="threats-foot-right">
        <button type="button" class="all-on-link" data-all-hackers="1" hidden>Turn all ${cfg.hackers.length} on</button>
        <span class="threats-hint">Tap any threat to toggle on or off</span>
      </div>
    </div>
  `;
}

function syncThreatsContainer(container, state) {
  if (!container) return;
  const cfg = getCfg();
  const isMysteryHidden = state.mode === 'attack' && state.attackTarget === 'mystery' && !state.mysteryRevealed;
  const anyOff = cfg.hackers.some((h) => !state.enabledHackers[h.id]);

  container.querySelectorAll('.hacker-chip').forEach((chip) => {
    const id = chip.dataset.hacker;
    const h = cfg.hackers.find((x) => x.id === id);
    const isOn = Boolean(state.enabledHackers[id]);
    const ev = state.evaluations[id];
    chip.classList.toggle('is-on', isOn);
    chip.classList.toggle('is-off', !isOn);
    chip.setAttribute('aria-checked', String(isOn));

    const tag = chip.querySelector('.chip-state-tag');
    if (tag) tag.textContent = isOn ? 'ON' : 'OFF';

    const statusEl = chip.querySelector('.chip-status');
    let statusText = 'Off';
    let tone = 'off';
    if (isOn) {
      if (isMysteryHidden) {
        statusText = 'Testing';
        tone = 'mystery';
      } else if (ev.status === 'blocked') {
        statusText = 'Blocked';
        tone = 'ok';
      } else if (ev.status === 'partial') {
        statusText = 'Partial';
        tone = 'warn';
      } else {
        statusText = 'Breaching';
        tone = 'danger';
      }
    }
    chip.dataset.status = tone;
    if (statusEl) statusEl.textContent = statusText;
    if (h) {
      chip.setAttribute('aria-label', `${h.line1} ${h.line2}: ${isOn ? `On, ${statusText}` : 'Off'}`);
    }
  });

  const allBtn = container.querySelector('[data-all-hackers]');
  const hint = container.querySelector('.threats-hint');
  if (allBtn) allBtn.hidden = !anyOff;
  if (hint) hint.hidden = anyOff;
}

function getSlotMeta(slot, state) {
  const cfg = getCfg();
  const isConsumer = cfg.id === 'consumer';
  const modeId = state.stack[slot];
  const active = SWITCH_MODES[slot].find((m) => m.id === modeId) || SWITCH_MODES[slot][0];
  const isPasskeyCliff = isConsumer && slot === 'shield' && active.id === 'passkeys';
  const isPush = slot === 'shield' && active.id === 'push';
  let tone = isPasskeyCliff ? 'danger' : active.tone;
  if (isPush) {
    tone = state.stack.pushMatch ? 'warn' : 'danger';
  }
  if (slot === 'door' && active.id === 'ts43_step' && !state.stack.helpDesk) {
    tone = 'warn';
  }
  const label = isPasskeyCliff
    ? 'Passkey Only'
    : isPush
      ? (state.stack.pushMatch ? 'Push + Number Matching' : 'Push Approve')
      : active.label;
  const short = isPasskeyCliff
    ? 'Passkey'
    : isPush
      ? (state.stack.pushMatch ? 'Push+Match' : 'Push')
      : active.short;
  const desc = isPush
    ? (state.stack.pushMatch ? cfg.pushMatchSub : cfg.pushSub)
    : slot === 'shield' && active.id === 'passkeys'
      ? cfg.passkeySub
      : active.sub;
  return { active, tone, label, short, desc, isPasskeyCliff };
}

function renderDefendDeck(state) {
  buildGateTabsOnce();
  const cfg = getCfg();
  const shieldMeta = getSlotMeta('shield', state);
  const radarMeta = getSlotMeta('radar', state);
  const doorMeta = getSlotMeta('door', state);
  const activeCount = state.activeHackerCount;

  // Update Presets active states in-place
  if (dom.presetBar) {
    dom.presetBar.querySelectorAll('.preset-btn').forEach((btn) => {
      const match = btn.dataset.defendPreset === state.activePreset;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', String(match));
    });
  }

  // Update Tabs in-place (NEVER destroys focus!)
  const tabData = {
    shield: { val: shieldMeta.short, tone: shieldMeta.tone },
    radar: { val: radarMeta.short, tone: radarMeta.tone },
    door: { val: doorMeta.short, tone: doorMeta.tone },
    threats: { val: `${activeCount}/${cfg.hackers.length}`, tone: activeCount === 0 ? 'warn' : 'neutral' }
  };

  dom.gateTabs.querySelectorAll('.gate-tab').forEach((tabEl) => {
    const id = tabEl.dataset.tab;
    const d = tabData[id];
    const selected = activeTab === id;
    tabEl.classList.toggle('is-active', selected);
    tabEl.setAttribute('aria-selected', String(selected));
    tabEl.setAttribute('tabindex', selected ? '0' : '-1');
    tabEl.dataset.tone = d.tone;
    const valEl = tabEl.querySelector('.tab-val');
    if (valEl) valEl.textContent = d.val;
  });

  dom.activePanel.setAttribute('aria-labelledby', `tab-${activeTab}`);

  const nextPanelKey = `${currentTrack}:${activeTab}`;
  if (renderedPanelKey !== nextPanelKey) {
    renderedPanelKey = nextPanelKey;
    if (activeTab === 'threats') {
      dom.activePanel.innerHTML = buildThreatsContainerMarkup(cfg);
    } else {
      const slot = activeTab;
      const isConsumer = cfg.id === 'consumer';
      const buttons = SWITCH_MODES[slot]
        .map((m) => {
          const btnTone = isConsumer && slot === 'shield' && m.id === 'passkeys' ? 'danger' : m.tone;
          return `
            <button
              type="button"
              class="seg-btn"
              data-slot="${slot}"
              data-mode="${m.id}"
              data-tone="${btnTone}"
              aria-pressed="false"
            >${m.short}</button>
          `;
        })
        .join('');

      const pushRow =
        slot === 'shield'
          ? `
            <div class="desk-row" id="push-match-row" hidden>
              <span class="desk-label" id="push-match-label">Push Hardening</span>
              <button
                type="button"
                class="desk-switch"
                id="btn-push-match"
                role="switch"
                aria-checked="false"
                aria-labelledby="push-match-label label-push-match"
              >
                <span class="desk-dot" aria-hidden="true"></span>
                <span id="label-push-match">Tap Approve</span>
              </button>
            </div>
          `
          : '';

      const deskRow =
        slot === 'door'
          ? `
            <div class="desk-row">
              <span class="desk-label" id="desk-row-label">${cfg.deskLabel}</span>
              <button
                type="button"
                class="desk-switch"
                id="btn-helpdesk-policy"
                role="switch"
                aria-checked="false"
                aria-labelledby="desk-row-label label-helpdesk"
              >
                <span class="desk-dot" aria-hidden="true"></span>
                <span id="label-helpdesk"></span>
              </button>
            </div>
          `
          : '';

      dom.activePanel.innerHTML = `
        <div class="panel-head">
          <span class="panel-title">${cfg.slotLabels[slot]}</span>
          <strong class="panel-val" id="panel-active-val"></strong>
        </div>
        <div class="seg-bar" role="group" aria-label="${cfg.slotLabels[slot]}">${buttons}</div>
        ${pushRow}
        ${deskRow}
        <p class="panel-desc" id="panel-active-desc"></p>
      `;
    }
  }

  // Update active panel values in-place without rebuilding DOM
  if (activeTab === 'threats') {
    syncThreatsContainer(dom.activePanel, state);
    applyThreatsFilter(dom.activePanel);
    return;
  }

  const slot = activeTab;
  const meta = slot === 'shield' ? shieldMeta : slot === 'radar' ? radarMeta : doorMeta;
  const panelVal = dom.activePanel.querySelector('#panel-active-val');
  const panelDesc = dom.activePanel.querySelector('#panel-active-desc');
  if (panelVal) {
    panelVal.textContent = meta.label;
    panelVal.dataset.tone = meta.tone;
  }
  if (panelDesc) {
    panelDesc.textContent = meta.desc;
  }
  dom.activePanel.querySelectorAll('.seg-btn').forEach((btn) => {
    const selected = btn.dataset.mode === state.stack[slot];
    btn.classList.toggle('is-selected', selected);
    btn.setAttribute('aria-pressed', String(selected));
    if (slot === 'shield' && btn.dataset.mode === 'push') {
      btn.dataset.tone = state.stack.pushMatch ? 'warn' : 'danger';
    }
  });

  if (slot === 'shield') {
    const pushRowEl = dom.activePanel.querySelector('#push-match-row');
    const pushBtn = dom.activePanel.querySelector('#btn-push-match');
    const pushLbl = dom.activePanel.querySelector('#label-push-match');
    if (pushRowEl) pushRowEl.hidden = state.stack.shield !== 'push';
    if (pushBtn) {
      const on = Boolean(state.stack.pushMatch);
      pushBtn.classList.toggle('is-on', on);
      pushBtn.setAttribute('aria-checked', String(on));
    }
    if (pushLbl) {
      pushLbl.textContent = state.stack.pushMatch ? 'Number Matching' : 'Tap Approve';
    }
  }

  if (slot === 'door') {
    const deskBtn = dom.activePanel.querySelector('#btn-helpdesk-policy');
    const deskLbl = dom.activePanel.querySelector('#label-helpdesk');
    if (deskBtn) {
      const on = Boolean(state.stack.helpDesk);
      deskBtn.classList.toggle('is-on', on);
      deskBtn.setAttribute('aria-checked', String(on));
    }
    if (deskLbl) {
      deskLbl.textContent = state.stack.helpDesk ? cfg.deskOn : cfg.deskOff;
    }
  }
}

function syncThreatMatrix(state) {
  if (!dom.threatMatrix) return;
  const cfg = getCfg();
  if (dom.btnMatrixAll) {
    const anyOff = cfg.hackers.some((h) => !state.enabledHackers[h.id]);
    dom.btnMatrixAll.hidden = !anyOff;
    dom.btnMatrixAll.textContent = `Turn all ${cfg.hackers.length} back on`;
  }
  const isMysteryHidden = state.mode === 'attack' && state.attackTarget === 'mystery' && !state.mysteryRevealed;

  dom.threatMatrix.querySelectorAll('.matrix-item').forEach((btn) => {
    const id = btn.dataset.matrixHacker;
    const h = cfg.hackers.find((x) => x.id === id);
    const isOn = Boolean(state.enabledHackers[id]);
    const ev = state.evaluations[id];
    const reasonEl = btn.querySelector('.matrix-reason');
    const pillEl = btn.querySelector('.matrix-pill');

    let statusKey = 'off';
    let pillText = 'Off';
    let reasonText = 'Turned off for now';

    if (isOn) {
      if (isMysteryHidden) {
        statusKey = 'mystery';
        pillText = '???';
        reasonText = 'Hidden stack (watch the board)';
      } else if (ev.status === 'blocked') {
        statusKey = 'ok';
        pillText = '✓ Blocked';
        reasonText = ev.reason;
      } else if (ev.status === 'partial') {
        statusKey = 'warn';
        pillText = '~ Partial';
        reasonText = ev.reason;
      } else {
        statusKey = 'danger';
        pillText = '✕ Breaching';
        reasonText = ev.reason;
      }
    }

    btn.dataset.status = statusKey;
    if (reasonEl) reasonEl.textContent = reasonText;
    if (pillEl) pillEl.textContent = pillText;
    if (h) {
      btn.setAttribute('aria-label', `${h.line1} ${h.line2}: ${pillText}. ${reasonText}. Opens how this hack works.`);
    }
  });
  const leakCountEl = document.getElementById('matrix-leaking-count');
  if (leakCountEl) {
    leakCountEl.textContent = isMysteryHidden ? '?' : String(state.breachingCount);
  }
  applyMatrixFilter();
}

function updateHudBreakdown(state) {
  if (!dom.hudBreakdown) return;
  if (!openMetricKey || state.mode === 'attack') {
    dom.hudBreakdown.hidden = true;
    [dom.gaugeSecurity, dom.gaugeFriction, dom.gaugeCost].forEach((b) => {
      if (b) b.setAttribute('aria-expanded', 'false');
    });
    return;
  }
  let text = '';
  if (openMetricKey === 'defense') text = `Defense: ${state.defenseDetail}`;
  else if (openMetricKey === 'friction') text = `${getCfg().metric2Label}: ${state.frictionDetail}`;
  else if (openMetricKey === 'cost') text = `API Cost: ${state.budgetDetail}`;

  dom.hudBreakdownText.textContent = text;
  dom.hudBreakdown.hidden = false;
  [dom.gaugeSecurity, dom.gaugeFriction, dom.gaugeCost].forEach((b) => {
    if (b) b.setAttribute('aria-expanded', String(b.dataset.metric === openMetricKey));
  });
}

function updateLiveCounters(outcome) {
  if (!outcome) return;
  if (dom.liveCounts) {
    dom.liveCounts.textContent = `Blocked: ${outcome.totals.hackersBlocked} · Breaches: ${outcome.totals.hackersIn}`;
  }
  if (dom.valAtkHits) {
    dom.valAtkHits.textContent = String(outcome.totals.hackersIn);
  }
  if (dom.matrixLastEvent && 'lastEvent' in outcome) {
    // Empty after a track switch or Reset, so fall back instead of keeping the old track's event
    const next = outcome.lastEvent || 'Watching traffic...';
    if (dom.matrixLastEvent.textContent !== next) dom.matrixLastEvent.textContent = next;
  }
}

function syncPauseButton(running) {
  if (!dom.btnPause) return;
  const paused = !running;
  dom.btnPause.setAttribute('aria-pressed', String(paused));
  dom.btnPause.setAttribute('aria-label', paused ? 'Resume simulation' : 'Pause simulation');
  dom.btnPause.classList.toggle('is-paused', paused);
  if (dom.labelPause) dom.labelPause.textContent = paused ? 'Resume' : 'Pause';
}

function syncUI(state) {
  if (state.track && state.track !== currentTrack) {
    currentTrack = state.track;
    buildTrackStaticContent();
  } else if (renderedTrackForMatrices !== currentTrack) {
    buildTrackStaticContent();
  }
  lastState = state;
  const cfg = getCfg();
  const isAttack = state.mode === 'attack';
  if (coachIdx >= 0) coachWatchState(state);

  // Quick switchers in header
  if (dom.labelQuickTrack) dom.labelQuickTrack.textContent = trackShortName(cfg);
  if (dom.labelQuickRole) dom.labelQuickRole.textContent = isAttack ? 'Attack' : 'Defend';
  if (dom.btnQuickRole) dom.btnQuickRole.dataset.role = isAttack ? 'attack' : 'defend';
  syncPauseButton(state.running);

  // Defend HUD vs Attack HUD
  dom.defendHud.hidden = isAttack;
  dom.attackHud.hidden = !isAttack;

  if (!isAttack) {
    dom.valSecurity.textContent = state.security === null ? 'N/A' : `${state.security}%`;
    dom.gaugeSecurity.dataset.tone = toneForDefense(state.security);

    dom.valFriction.textContent = state.frictionLabel;
    dom.gaugeFriction.dataset.tone = state.frictionTone;

    dom.valCost.textContent = state.budgetLabel;
    dom.gaugeCost.dataset.tone = state.budgetTone;

    dom.verdictPill.textContent = titleCaseVerdict(state.verdict);
    dom.verdictPill.dataset.tone = state.verdictTone;
  } else {
    const isMysteryHidden = state.attackTarget === 'mystery' && !state.mysteryRevealed;
    if (isMysteryHidden) {
      dom.valAtkBreach.textContent = '???';
      dom.valAtkBlocked.textContent = '???';
      dom.atkVerdictPill.textContent = 'Mystery Active';
      dom.atkVerdictPill.dataset.tone = 'warn';
    } else {
      dom.valAtkBreach.textContent = `${state.breachingCount}/${state.activeHackerCount}`;
      dom.valAtkBlocked.textContent = `${state.fullyBlocked}/${state.activeHackerCount}`;
      if (state.activeHackerCount === 0) {
        dom.atkVerdictPill.textContent = 'No Attackers';
        dom.atkVerdictPill.dataset.tone = 'warn';
      } else if (state.breachingCount > 0) {
        dom.atkVerdictPill.textContent = 'Target Breached';
        dom.atkVerdictPill.dataset.tone = 'ok';
      } else {
        dom.atkVerdictPill.textContent = 'Target Holding';
        dom.atkVerdictPill.dataset.tone = 'danger';
      }
    }
  }

  updateHudBreakdown(state);
  updateLiveCounters({ totals: state.totals, lastEvent: state.lastEvent });

  // Goal line & accessible canvas summary
  if (dom.goalText) {
    dom.goalText.textContent = isAttack
      ? 'Goal: Find which attackers slip past the target stack, or deduce the Mystery Target.'
      : cfg.goalLine;
  }

  if (dom.canvas) {
    const summary = isAttack
      ? `Attack mode on ${cfg.fullTitle}. ${state.diagnostic}`
      : `${cfg.fullTitle} Defend mode. Defense ${state.security === null ? 'N/A' : state.security + '%'}, ${cfg.metric2Label} ${state.frictionLabel}, API Cost ${state.budgetLabel}. ${state.diagnostic}`;
    dom.canvas.setAttribute('aria-label', summary);
  }

  // Diagnostic takeaway row
  const diagTone = isAttack
    ? (state.attackTarget === 'mystery' && !state.mysteryRevealed ? 'warn' : state.breachingCount > 0 ? 'ok' : 'danger')
    : (state.spend >= 75 && state.verdictTone === 'ok' ? 'warn' : state.verdictTone);
  dom.diagnosticText.textContent = state.diagnostic;
  dom.diagnosticBar.dataset.tone = diagTone;
  if (dom.diagnosticBadge) {
    dom.diagnosticBadge.textContent = diagTone === 'ok' ? '✓' : diagTone === 'warn' ? '!' : '✕';
  }

  // Live Threat Matrix
  syncThreatMatrix(state);

  // Defend vs Attack deck visibility
  dom.defendDock.hidden = isAttack;
  dom.attackDock.hidden = !isAttack;
  dom.canvas.classList.toggle('is-clickable', !isAttack);

  if (!isAttack) {
    renderDefendDeck(state);
  } else {
    dom.targetGrid.querySelectorAll('.target-card').forEach((btn) => {
      const active = btn.dataset.preset === state.attackTarget;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    const showMystery = state.attackTarget === 'mystery';
    dom.mysteryBar.hidden = !showMystery;
    if (showMystery) {
      dom.btnRevealMystery.hidden = state.mysteryRevealed;
      if (state.mysteryRevealed) {
        const s = state.stack;
        const sBase = SWITCH_MODES.shield.find((m) => m.id === s.shield)?.short || s.shield;
        const sLabel = s.shield === 'push' && s.pushMatch ? 'Push + Match' : sBase;
        const rLabel = SWITCH_MODES.radar.find((m) => m.id === s.radar)?.short || s.radar;
        const dLabel = SWITCH_MODES.door.find((m) => m.id === s.door)?.short || s.door;
        dom.mysteryMsg.textContent = `Revealed Stack: Gate 1 ${sLabel}, 2A ${rLabel}, 2B ${dLabel}, Recovery ${s.helpDesk ? cfg.deskOn : cfg.deskOff}.`;
      } else {
        dom.mysteryMsg.textContent = 'Gates are hidden. Watch where attackers stop, then tap Reveal Stack.';
      }
    }
    syncThreatsContainer(dom.attackThreats, state);
  }
}

buildApiGlossary();
buildGateTabsOnce();
buildTrackStaticContent();
syncTitleButtons();

const stage = new ArcadeFiltrationStage(dom.canvas, syncUI, currentTrack, updateLiveCounters);
stage.setRunning(false);

function enterGame(role = selectedRole, resetStack = false, moveFocus = true) {
  selectedRole = role === 'attack' ? 'attack' : 'defend';
  inGame = true;
  openMetricKey = null;
  dom.titleScreen.hidden = true;
  dom.playScreen.hidden = false;

  if (stage.track !== currentTrack) {
    stage.setTrack(currentTrack);
  }
  if (resetStack || stage.mode !== selectedRole) {
    stage.setMode(selectedRole);
  }
  stage.setFocusSlot(selectedRole === 'defend' && activeTab !== 'threats' ? activeTab : null);
  stage.setRunning(true);
  if (masterSoundOn) stage.sfx.unlock();
  syncUI(stage.computeScores());
  if (moveFocus && dom.playHeading) {
    dom.playHeading.focus();
  }
  if (previewBoard) previewBoard.pause();
  maybeStartCoach();
  announce(`Started ${trackShortName(getCfg())} track in ${selectedRole} mode.`);
}

function openTitleMenu() {
  inGame = false;
  openMetricKey = null;
  stage.setRunning(false);
  dom.playScreen.hidden = true;
  dom.titleScreen.hidden = false;
  syncTitleButtons();
  hideCoach(false);
  loadPreview(previewId);
  if (dom.titleHeading) dom.titleHeading.focus();
  announce('Returned to start menu.');
}

function selectTab(tabId, focusTab = false) {
  activeTab = tabId;
  stage.setFocusSlot(tabId === 'threats' ? null : tabId);
  if (lastState) renderDefendDeck(lastState);
  if (focusTab) {
    const tabEl = dom.gateTabs.querySelector(`[data-tab="${tabId}"]`);
    if (tabEl) tabEl.focus();
  }
}

function switchTrackChoice(trackId) {
  const next = trackId === 'consumer' ? 'consumer' : 'workforce';
  if (next === currentTrack) return;
  currentTrack = next;
  openMetricKey = null;
  matrixFilter = 'all';
  legendFilter = 'all';
  threatsFilter = 'all';
  buildTrackStaticContent();
  stage.setTrack(next);
  if (!inGame) stage.setRunning(false);
  syncTitleButtons();
  previewId = featuredFor(next);
  if (!inGame) loadPreview(previewId);
  if (inGame && coachIdx >= 0) renderCoach();
  try {
    const url = new URL(window.location.href);
    if (next === 'consumer') url.searchParams.set('track', 'consumer');
    else url.searchParams.delete('track');
    url.searchParams.delete('mode');
    window.history.replaceState({}, '', url.pathname + url.search + url.hash);
  } catch {
    // ignore history API issues
  }
  announce(`Switched to ${trackShortName(getCfg())} track.`);
}

// Title Screen bindings
dom.btnTrackWorkforce.addEventListener('click', () => switchTrackChoice('workforce'));
dom.btnTrackConsumer.addEventListener('click', () => switchTrackChoice('consumer'));
dom.btnDefend.addEventListener('click', () => {
  selectedRole = 'defend';
  syncTitleButtons();
  announce('Defend side selected.');
});
dom.btnAttack.addEventListener('click', () => {
  selectedRole = 'attack';
  syncTitleButtons();
  announce('Attack side selected.');
});
dom.btnStartGame.addEventListener('click', () => enterGame(selectedRole, false, true));
dom.btnBackMenu.addEventListener('click', openTitleMenu);

// In-Header Quick Switchers & Pause
dom.btnQuickTrack.addEventListener('click', () => {
  const next = currentTrack === 'workforce' ? 'consumer' : 'workforce';
  switchTrackChoice(next);
});

dom.btnQuickRole.addEventListener('click', () => {
  selectedRole = selectedRole === 'defend' ? 'attack' : 'defend';
  if (selectedRole === 'attack') hideCoach(false);
  openMetricKey = null;
  stage.setMode(selectedRole);
  stage.setFocusSlot(selectedRole === 'defend' && activeTab !== 'threats' ? activeTab : null);
  syncTitleButtons();
  announce(`Switched to ${selectedRole} mode.`);
});

dom.btnPause.addEventListener('click', () => {
  const running = stage.toggleRunning();
  announce(running ? 'Simulation resumed.' : 'Simulation paused.');
});

// Clickable HUD metrics ("Why?" breakdown drawer)
[dom.gaugeSecurity, dom.gaugeFriction, dom.gaugeCost].forEach((btn) => {
  if (!btn) return;
  btn.addEventListener('click', () => {
    const key = btn.dataset.metric;
    openMetricKey = openMetricKey === key ? null : key;
    if (lastState) {
      updateHudBreakdown(lastState);
      if (openMetricKey) announce(dom.hudBreakdownText.textContent);
    }
  });
});

if (dom.btnCloseBreakdown) {
  dom.btnCloseBreakdown.addEventListener('click', () => {
    openMetricKey = null;
    if (lastState) updateHudBreakdown(lastState);
  });
}

// Audio controls (independent Music and SFX toggles, muted by default)
function syncSoundButtons() {
  const effectiveMuted = !masterSoundOn || (!musicOn && !sfxOn);
  if (dom.btnMute) {
    dom.btnMute.classList.toggle('is-muted', effectiveMuted);
    dom.btnMute.setAttribute('aria-pressed', String(effectiveMuted));
    dom.btnMute.setAttribute('aria-label', effectiveMuted ? 'Turn sound on' : 'Mute sound');
    const iconOn = dom.btnMute.querySelector('.icon-sound-on');
    const iconOff = dom.btnMute.querySelector('.icon-sound-off');
    if (iconOn) iconOn.hidden = effectiveMuted;
    if (iconOff) iconOff.hidden = !effectiveMuted;
  }
  if (dom.labelMute) dom.labelMute.textContent = effectiveMuted ? 'Muted' : 'Sound';
  if (dom.btnMusic) {
    const on = masterSoundOn && musicOn;
    dom.btnMusic.textContent = `Music: ${on ? 'On' : 'Off'}`;
    dom.btnMusic.setAttribute('aria-pressed', String(on));
  }
  if (dom.btnSfx) {
    const on = masterSoundOn && sfxOn;
    dom.btnSfx.textContent = `SFX: ${on ? 'On' : 'Off'}`;
    dom.btnSfx.setAttribute('aria-pressed', String(on));
  }
}

function toggleSound(playConfirmation = true) {
  const effectiveMuted = !masterSoundOn || (!musicOn && !sfxOn);
  if (effectiveMuted) {
    masterSoundOn = true;
    if (!musicOn && !sfxOn) {
      sfxOn = true;
      stage.setSfxEnabled(true);
    }
  } else {
    masterSoundOn = false;
  }
  stage.setSfx(masterSoundOn);
  syncSoundButtons();
  if (masterSoundOn && sfxOn && playConfirmation && inGame) {
    stage.sfx.play('switch');
  }
  announce(masterSoundOn ? 'Sound effects on.' : 'Audio muted.');
}

syncSoundButtons();

// Preset clicks (Defend mode)
if (dom.presetBar) {
  dom.presetBar.addEventListener('click', (evt) => {
    const btn = evt.target.closest('[data-defend-preset]');
    if (!btn || !lastState || lastState.mode !== 'defend') return;
    stage.applyDefendPreset(btn.dataset.defendPreset);
    const label = btn.textContent.trim();
    if (lastState) {
      announce(`Applied ${label} preset. Defense ${lastState.security === null ? 'N/A' : lastState.security + '%'}.`);
    }
  });
}

// Attackers list filter & click: open the animated "how this hack works" explainer
if (dom.matrixFilters) {
  dom.matrixFilters.addEventListener('click', (evt) => {
    const btn = evt.target.closest('[data-matrix-filter]');
    if (!btn) return;
    matrixFilter = btn.dataset.matrixFilter;
    applyMatrixFilter();
    announce(`Showing ${btn.textContent.trim()} attackers.`);
  });
}

if (dom.legendFilters) {
  dom.legendFilters.addEventListener('click', (evt) => {
    const btn = evt.target.closest('[data-legend-filter]');
    if (!btn) return;
    legendFilter = btn.dataset.legendFilter;
    applyLegendFilter();
    announce(`Showing ${btn.textContent.trim()} playbooks.`);
  });
}

if (dom.threatMatrix) {
  dom.threatMatrix.addEventListener('click', (evt) => {
    const btn = evt.target.closest('[data-matrix-hacker]');
    if (!btn) return;
    openExplainer(btn.dataset.matrixHacker);
  });
}

if (dom.btnMatrixAll) {
  dom.btnMatrixAll.addEventListener('click', () => {
    stage.setAllHackers(true);
    announce(`All ${hackerCount()} attackers turned back on.`);
  });
}

// Tab clicks & WAI-ARIA Arrow key support (Defend mode)
dom.gateTabs.addEventListener('click', (evt) => {
  const tab = evt.target.closest('.gate-tab');
  if (!tab) return;
  selectTab(tab.dataset.tab, false);
  if (masterSoundOn && sfxOn) stage.sfx.play('switch');
});

dom.gateTabs.addEventListener('keydown', (evt) => {
  const order = ['shield', 'radar', 'door', 'threats'];
  const idx = order.indexOf(activeTab);
  if (idx === -1) return;
  let nextIdx = null;
  if (evt.key === 'ArrowRight') nextIdx = (idx + 1) % order.length;
  else if (evt.key === 'ArrowLeft') nextIdx = (idx - 1 + order.length) % order.length;
  else if (evt.key === 'Home') nextIdx = 0;
  else if (evt.key === 'End') nextIdx = order.length - 1;
  if (nextIdx !== null) {
    evt.preventDefault();
    selectTab(order[nextIdx], true);
    if (masterSoundOn && sfxOn) stage.sfx.play('switch');
  }
});

function handleThreatClick(evt) {
  const filterBtn = evt.target.closest('[data-threats-filter]');
  if (filterBtn) {
    threatsFilter = filterBtn.dataset.threatsFilter;
    applyThreatsFilter(dom.activePanel);
    applyThreatsFilter(dom.attackThreats);
    announce(`Filtered threats to ${filterBtn.textContent.trim()}.`);
    return true;
  }
  if (evt.target.closest('[data-all-hackers]')) {
    stage.setAllHackers(true);
    announce(`All ${hackerCount()} attackers turned on.`);
    return true;
  }
  const chip = evt.target.closest('.hacker-chip');
  if (!chip) return false;
  const id = chip.dataset.hacker;
  const on = stage.toggleHacker(id);
  const meta = getCfg().hackers.find((h) => h.id === id);
  if (meta && lastState) {
    const defTxt = lastState.security === null ? 'N/A' : `${lastState.security}%`;
    announce(`${meta.line1} ${meta.line2} ${on ? 'on' : 'off'}. Defense ${defTxt}.`);
  }
  return true;
}

dom.activePanel.addEventListener('click', (evt) => {
  if (handleThreatClick(evt)) return;

  if (evt.target.closest('#btn-push-match')) {
    const on = stage.togglePushMatch();
    if (lastState) {
      const defTxt = lastState.security === null ? 'N/A' : `${lastState.security}%`;
      announce(`Push Hardening set to ${on ? 'Number Matching' : 'Tap Approve'}. Defense ${defTxt}.`);
    }
    return;
  }

  if (evt.target.closest('#btn-helpdesk-policy')) {
    const on = stage.toggleHelpDesk();
    const cfg = getCfg();
    if (lastState) {
      const defTxt = lastState.security === null ? 'N/A' : `${lastState.security}%`;
      announce(`${cfg.deskLabel} set to ${on ? cfg.deskOn : cfg.deskOff}. Defense ${defTxt}.`);
    }
    return;
  }

  const btn = evt.target.closest('.seg-btn');
  if (!btn) return;
  stage.setSwitch(btn.dataset.slot, btn.dataset.mode);
  if (lastState) {
    const meta = SWITCH_MODES[btn.dataset.slot].find((m) => m.id === btn.dataset.mode);
    const slotTitle = getCfg().slotLabels[btn.dataset.slot];
    const defTxt = lastState.security === null ? 'N/A' : `${lastState.security}%`;
    if (meta) announce(`${slotTitle}: ${meta.label}. Defense ${defTxt}.`);
  }
});

// Direct canvas clicks: focus that gate's tab first, or cycle its level if already selected
dom.canvas.addEventListener('click', (evt) => {
  if (!lastState || lastState.mode !== 'defend') return;
  const rect = dom.canvas.getBoundingClientRect();
  const x = ((evt.clientX - rect.left) / rect.width) * stage.w;
  const y = ((evt.clientY - rect.top) / rect.height) * stage.h;
  const hit = stage.hitTestGate(x, y);
  if (!hit) return;
  if (activeTab !== hit) {
    selectTab(hit, false);
    if (masterSoundOn && sfxOn) stage.sfx.play('switch');
    announce(`Selected ${getCfg().slotLabels[hit]} controls.`);
  } else {
    stage.cycleSwitch(hit);
    if (lastState) {
      const meta = SWITCH_MODES[hit].find((m) => m.id === lastState.stack[hit]);
      if (meta) announce(`${getCfg().slotLabels[hit]} set to ${meta.label}.`);
    }
  }
});

// Attack mode target, Mystery controls & threats clicks (mode-guarded!)
dom.targetGrid.addEventListener('click', (evt) => {
  if (!lastState || lastState.mode !== 'attack') return;
  const btn = evt.target.closest('.target-card');
  if (!btn) return;
  stage.setAttackPreset(btn.dataset.preset);
  announce(`Target set to ${btn.querySelector('.target-title').textContent}.`);
  // The Reveal Stack bar appears under the cards, which is below the fold on phones
  if (btn.dataset.preset === 'mystery') {
    window.requestAnimationFrame(() => {
      if (!dom.mysteryBar.hidden) dom.mysteryBar.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }
});

dom.btnRevealMystery.addEventListener('click', () => {
  stage.revealMystery();
  announce(dom.mysteryMsg.textContent);
});

dom.btnRerollMystery.addEventListener('click', () => {
  stage.rerollMystery();
  announce('Rolled a new hidden Mystery Target.');
});

dom.attackThreats.addEventListener('click', handleThreatClick);

dom.btnReset.addEventListener('click', () => {
  stage.fullReset();
  announce('Game reset.');
});

// Below-the-fold Attack Playbook "Test solo" preserves selectedRole when entering game
if (dom.legendBreachGrid) {
  dom.legendBreachGrid.addEventListener('click', (evt) => {
    const watch = evt.target.closest('[data-watch-hacker]');
    if (watch) {
      openExplainer(watch.dataset.watchHacker);
      return;
    }
    const btn = evt.target.closest('[data-solo-hacker]');
    if (!btn) return;
    soloOnBoard(btn.dataset.soloHacker);
  });
}

// Guide & Audio Modal with proper focus trap + background inert
function setBackgroundInert(inertVal) {
  [dom.mainWrap, dom.legendSection, dom.footer].forEach((el) => {
    if (el) el.inert = inertVal;
  });
}

function getModalFocusables() {
  return Array.from(
    dom.modal.querySelectorAll('button:not([hidden]):not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
  );
}

function openModal() {
  lastModalOpener = document.activeElement;
  dom.modal.hidden = false;
  setBackgroundInert(true);
  dom.btnCloseModal.focus();
}

function closeModal() {
  dom.modal.hidden = true;
  setBackgroundInert(false);
  if (lastModalOpener && typeof lastModalOpener.focus === 'function') {
    lastModalOpener.focus();
  } else {
    dom.btnHelp.focus();
  }
}

dom.btnHelp.addEventListener('click', openModal);
dom.btnCloseModal.addEventListener('click', closeModal);
dom.modal.addEventListener('click', (evt) => {
  if (evt.target === dom.modal) closeModal();
});
dom.btnMute.addEventListener('click', () => toggleSound(true));

// Independent Music / SFX toggles (no cross-muting bug!)
dom.btnMusic.addEventListener('click', () => {
  const currentlyOn = masterSoundOn && musicOn;
  if (!currentlyOn) {
    masterSoundOn = true;
    musicOn = true;
    stage.setMusicEnabled(true);
    stage.setSfx(true);
  } else {
    musicOn = false;
    stage.setMusicEnabled(false);
    if (!sfxOn) {
      masterSoundOn = false;
      stage.setSfx(false);
    }
  }
  syncSoundButtons();
  announce(`Background music ${masterSoundOn && musicOn ? 'on' : 'off'}.`);
});

dom.btnSfx.addEventListener('click', () => {
  const currentlyOn = masterSoundOn && sfxOn;
  if (!currentlyOn) {
    masterSoundOn = true;
    sfxOn = true;
    stage.setSfxEnabled(true);
    stage.setSfx(true);
  } else {
    sfxOn = false;
    stage.setSfxEnabled(false);
    if (!musicOn) {
      masterSoundOn = false;
      stage.setSfx(false);
    }
  }
  syncSoundButtons();
  if (masterSoundOn && sfxOn && inGame) stage.sfx.play('switch');
  announce(`Sound effects ${masterSoundOn && sfxOn ? 'on' : 'off'}.`);
});

window.addEventListener('keydown', (evt) => {
  if (evt.metaKey || evt.ctrlKey || evt.altKey) return;

  if (!dom.exModal.hidden) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeExplainer();
    } else if (evt.key === 'Tab') {
      trapTab(evt, dom.exModal);
    }
    return;
  }

  if (!dom.modal.hidden) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeModal();
      return;
    }
    if (evt.key === 'Tab') {
      const focusables = getModalFocusables();
      if (focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (evt.shiftKey && document.activeElement === first) {
          evt.preventDefault();
          last.focus();
        } else if (!evt.shiftKey && document.activeElement === last) {
          evt.preventDefault();
          first.focus();
        }
      }
    }
    return;
  }

  if (!inGame) {
    if (evt.key === 'Enter' && document.activeElement === document.body) {
      evt.preventDefault();
      enterGame(selectedRole, false, true);
    }
    return;
  }

  const tag = document.activeElement?.tagName;
  if (evt.key === ' ' && tag !== 'BUTTON' && tag !== 'A') {
    evt.preventDefault();
    const running = stage.toggleRunning();
    announce(running ? 'Simulation resumed.' : 'Simulation paused.');
    return;
  }

  const key = evt.key.toLowerCase();
  if (key === 'r') {
    evt.preventDefault();
    dom.btnReset.click();
  } else if (key === 'm') {
    evt.preventDefault();
    toggleSound(true);
  } else if (lastState && lastState.mode === 'defend') {
    if (key === '1') {
      if (activeTab !== 'shield') {
        selectTab('shield', false);
        announce('Opened 1. Front Login controls.');
      } else {
        stage.cycleSwitch('shield');
        const meta = SWITCH_MODES.shield.find((m) => m.id === lastState.stack.shield);
        if (meta) announce(`Front Login set to ${meta.label}.`);
      }
    } else if (key === '2') {
      if (activeTab !== 'radar') {
        selectTab('radar', false);
        announce('Opened 2A. Carrier Signals controls.');
      } else {
        stage.cycleSwitch('radar');
        const meta = SWITCH_MODES.radar.find((m) => m.id === lastState.stack.radar);
        if (meta) announce(`Carrier Signals set to ${meta.label}.`);
      }
    } else if (key === '3') {
      if (activeTab !== 'door') {
        selectTab('door', false);
        announce('Opened 2B. Step-Up controls.');
      } else {
        stage.cycleSwitch('door');
        const meta = SWITCH_MODES.door.find((m) => m.id === lastState.stack.door);
        if (meta) announce(`Step-Up set to ${meta.label}.`);
      }
    } else if (key === '4') {
      selectTab('door', false);
      const on = stage.toggleHelpDesk();
      const cfg = getCfg();
      announce(`${cfg.deskLabel} set to ${on ? cfg.deskOn : cfg.deskOff}.`);
    }
  }
});

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------
function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function trapTab(evt, container) {
  const focusables = Array.from(
    container.querySelectorAll('button:not([hidden]):not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
  ).filter((el) => el.offsetParent !== null);
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (evt.shiftKey && document.activeElement === first) {
    evt.preventDefault();
    last.focus();
  } else if (!evt.shiftKey && document.activeElement === last) {
    evt.preventDefault();
    first.focus();
  }
}

function hackerMeta(id) {
  return getCfg().hackers.find((h) => h.id === id) || null;
}

function soloOnBoard(id) {
  if (!inGame) enterGame(selectedRole, false, false);
  stage.soloHacker(id);
  if (!stage.running) {
    stage.setRunning(true);
    syncPauseButton(true);
  }
  const meta = hackerMeta(id);
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  if (dom.playHeading) dom.playHeading.focus();
  if (meta) {
    announce(`Testing ${meta.line1} ${meta.line2} alone on the board. Use Turn all back on to bring the others back.`);
  }
}

// ---------------------------------------------------------------------------
// "How this hack works" explainer dialog
// ---------------------------------------------------------------------------
let exId = null;
let exOpener = null;
let exResumeStage = false;

const exBoard = new AttackStoryboard(dom.exBoard, {
  onModeChange: (mode) => syncModeButtons(dom.exModal, '[data-ex-mode]', 'exMode', mode),
  onRestart: () => syncExPlayButton()
});

function syncModeButtons(scope, selector, dataKey, mode) {
  scope.querySelectorAll(selector).forEach((b) => {
    const on = b.dataset[dataKey] === mode;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
}

function syncExPlayButton() {
  if (!dom.btnExPlay) return;
  const reduced = exBoard.reducedMotion;
  dom.btnExPlay.hidden = reduced;
  dom.btnExPlay.textContent = exBoard.playing ? 'Pause' : 'Play';
  dom.btnExPlay.setAttribute('aria-pressed', String(!exBoard.playing));
  dom.btnExPlay.setAttribute('aria-label', exBoard.playing ? 'Pause the animation' : 'Play the animation');
}

function fillExplainer(id) {
  const meta = hackerMeta(id);
  const ex = EXPLAINERS[id];
  if (!meta || !ex) return false;
  exId = id;
  dom.exArt.innerHTML = renderMiniCharacterSvg(id);
  dom.exTag.textContent = 'How this hack works';
  dom.exTitle.textContent = `${meta.line1} ${meta.line2}`;
  dom.exLesson.textContent = ex.lesson;
  dom.exFix.textContent = ex.fix;
  dom.exFixText.textContent = ex.fixText;
  dom.exWhere.textContent = ex.where;
  dom.btnExSolo.textContent = inGame ? 'Test it alone on the board' : 'Play it on the board';
  exBoard.load(id, meta);
  syncExPlayButton();
  return true;
}

function openExplainer(id) {
  if (!fillExplainer(id)) return;
  if (dom.exModal.hidden) {
    exOpener = document.activeElement;
    exResumeStage = inGame && stage.running;
    if (exResumeStage) {
      stage.setRunning(false);
      syncPauseButton(false);
    }
    if (previewBoard) previewBoard.pause();
    dom.exModal.hidden = false;
    setBackgroundInert(true);
    dom.btnExClose.focus();
  }
  const meta = hackerMeta(id);
  if (meta) announce(`How ${meta.line1} ${meta.line2} works. ${EXPLAINERS[id].lesson}`);
  if (coachIdx === 2) finishCoach();
}

function closeExplainer(restoreFocus = true) {
  exBoard.stop();
  dom.exModal.hidden = true;
  setBackgroundInert(false);
  if (exResumeStage && inGame) {
    stage.setRunning(true);
    syncPauseButton(true);
  }
  exResumeStage = false;
  if (!inGame && previewBoard) previewBoard.play();
  if (restoreFocus && exOpener && typeof exOpener.focus === 'function' && document.contains(exOpener)) {
    exOpener.focus();
  }
}

dom.btnExClose.addEventListener('click', () => closeExplainer());
dom.exModal.addEventListener('click', (evt) => {
  if (evt.target === dom.exModal) closeExplainer();
  const modeBtn = evt.target.closest('[data-ex-mode]');
  if (modeBtn) {
    exBoard.setMode(modeBtn.dataset.exMode, true);
    exBoard.restart();
    syncExPlayButton();
    announce(exBoard.describeMode());
  }
});
dom.btnExPlay.addEventListener('click', () => {
  if (exBoard.playing) exBoard.pause();
  else exBoard.play();
  syncExPlayButton();
});
dom.btnExNext.addEventListener('click', () => {
  const ids = getCfg().hackers.map((h) => h.id);
  const next = ids[(ids.indexOf(exId) + 1) % ids.length];
  fillExplainer(next);
  const meta = hackerMeta(next);
  if (meta) announce(`How ${meta.line1} ${meta.line2} works.`);
});
dom.btnExSolo.addEventListener('click', () => {
  const id = exId;
  exResumeStage = false;
  closeExplainer(false);
  soloOnBoard(id);
});

// ---------------------------------------------------------------------------
// Intro preview: a live storyboard right on the start screen
// ---------------------------------------------------------------------------
function featuredFor(track) {
  return track === 'consumer' ? 'esim_swap' : 'helpdesk';
}

let previewId = featuredFor(currentTrack);
const previewBoard = dom.previewBoard
  ? new AttackStoryboard(dom.previewBoard, {
      onModeChange: (mode) => syncModeButtons(dom.titleScreen, '[data-preview-mode]', 'previewMode', mode)
    })
  : null;

function loadPreview(id) {
  if (!previewBoard) return;
  const meta = hackerMeta(id) || getCfg().hackers[0];
  previewId = meta.id;
  dom.previewArt.innerHTML = renderMiniCharacterSvg(meta.id);
  dom.previewHeading.textContent = `${meta.line1} ${meta.line2}`;
  dom.previewLesson.textContent = EXPLAINERS[meta.id].lesson;
  previewBoard.load(meta.id, meta);
  if (inGame) previewBoard.pause();
}

if (previewBoard) {
  dom.titleScreen.addEventListener('click', (evt) => {
    const modeBtn = evt.target.closest('[data-preview-mode]');
    if (!modeBtn) return;
    previewBoard.setMode(modeBtn.dataset.previewMode, true);
    previewBoard.restart();
    announce(previewBoard.describeMode());
  });
  dom.btnPreviewNext.addEventListener('click', () => {
    const ids = getCfg().hackers.map((h) => h.id);
    loadPreview(ids[(ids.indexOf(previewId) + 1) % ids.length]);
    announce(`Now showing ${dom.previewHeading.textContent}.`);
  });
  loadPreview(previewId);
}

// ---------------------------------------------------------------------------
// First-run coach: 3 short steps, shown once per browser session in Defend mode
// ---------------------------------------------------------------------------
const COACH_KEY = 'ib-coach-done-v34';

function stackSig(st) {
  return st ? `${st.shield}|${st.radar}|${st.door}|${st.helpDesk}|${Boolean(st.pushMatch)}` : '';
}

function coachSteps() {
  const isConsumer = currentTrack === 'consumer';
  return [
    'Red name tags are attackers heading for the vault. Green check marks are real people who need to get in. Right now, most attackers are walking straight through.',
    isConsumer
      ? 'Tap a gate tab below and pick a stronger check. Try 1. Login, then Silent SIM, and watch Defense change.'
      : 'Tap a gate tab below and pick a stronger check. Try 1. Login, then Passkey, and watch Defense change.',
    'Nice. Now tap any attacker in the Attackers list to watch how that hack works, step by step.'
  ];
}

function winLine() {
  return currentTrack === 'consumer'
    ? 'Get Defense to 100% while keeping Conversion high and API Cost in check.'
    : 'Get Defense to 100% while keeping Friction low and API Cost in check.';
}

// On phones, steps 2 and 3 sit right above the gate controls they talk about,
// so the buttons are on screen instead of below the fold.
const coachHomeNext = dom.coach ? dom.coach.nextElementSibling : null;
const coachControlsAnchor = document.querySelector('.controls-section');
const coachPhoneMq = window.matchMedia ? window.matchMedia('(max-width: 600px)') : null;

function placeCoach() {
  if (!dom.coach || !coachHomeNext || !coachControlsAnchor) return false;
  const wantNext = coachPhoneMq && coachPhoneMq.matches && coachIdx >= 1 ? coachControlsAnchor : coachHomeNext;
  if (dom.coach.nextElementSibling === wantNext) return false;
  const hadFocus = dom.coach.contains(document.activeElement) ? document.activeElement : null;
  wantNext.parentNode.insertBefore(dom.coach, wantNext);
  if (hadFocus) hadFocus.focus({ preventScroll: true });
  return true;
}

if (coachPhoneMq) {
  const onCoachMq = () => placeCoach();
  if (coachPhoneMq.addEventListener) coachPhoneMq.addEventListener('change', onCoachMq);
  else if (coachPhoneMq.addListener) coachPhoneMq.addListener(onCoachMq);
}

function coachSeen() {
  try {
    return window.sessionStorage.getItem(COACH_KEY) === '1';
  } catch {
    return false;
  }
}

function markCoachSeen() {
  try {
    window.sessionStorage.setItem(COACH_KEY, '1');
  } catch {
    // storage blocked, the tour just shows again next time
  }
}

function renderCoach() {
  if (!dom.coach || coachIdx < 0) return;
  const steps = coachSteps();
  dom.coach.hidden = false;
  dom.coachStep.textContent = `Quick tour · ${coachIdx + 1} of ${steps.length}`;
  dom.coachText.textContent = steps[coachIdx];
  dom.btnCoachNext.textContent = coachIdx === steps.length - 1 ? 'Done' : 'Next';
  placeCoach();
}

function startCoach() {
  if (!dom.coach || selectedRole !== 'defend') return;
  coachIdx = 0;
  coachTrack = currentTrack;
  coachStackSig = stackSig(lastState && lastState.stack);
  renderCoach();
}

function maybeStartCoach() {
  if (selectedRole === 'defend' && !coachSeen()) startCoach();
}

function hideCoach(markSeen = true) {
  coachIdx = -1;
  if (dom.coach) dom.coach.hidden = true;
  placeCoach();
  if (markSeen) markCoachSeen();
}

function finishCoach() {
  hideCoach(true);
  announce(`Tour done. ${winLine()}`);
}

function advanceCoach() {
  if (coachIdx < 0) return;
  if (coachIdx >= coachSteps().length - 1) {
    finishCoach();
    return;
  }
  coachIdx++;
  coachStackSig = stackSig(lastState && lastState.stack);
  renderCoach();
}

if (dom.coach) {
  dom.btnCoachNext.addEventListener('click', () => {
    const wasIdx = coachIdx;
    advanceCoach();
    // Phone: step 2 just moved down next to the gate controls, so bring them into view together
    if (wasIdx === 0 && coachIdx === 1 && dom.coach.nextElementSibling === coachControlsAnchor) {
      const top = dom.coach.getBoundingClientRect().top + window.scrollY - 10;
      window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  });
  dom.btnCoachSkip.addEventListener('click', () => {
    hideCoach(true);
    announce('Tour skipped. Tap the question mark anytime to replay it.');
  });
}

if (dom.btnReplayTour) {
  dom.btnReplayTour.addEventListener('click', () => {
    closeModal();
    if (!inGame) enterGame('defend', false, false);
    else if (selectedRole !== 'defend') dom.btnQuickRole.click();
    startCoach();
    if (dom.coach) dom.coach.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    dom.btnCoachNext.focus();
  });
}

// Advance automatically the moment the player changes any gate.
// A track switch resets the stack, so it only refreshes the baseline instead of counting as a move.
function coachWatchState(state) {
  if (state.mode !== 'defend') return;
  const sig = stackSig(state.stack);
  if (state.track !== coachTrack || !coachStackSig) {
    coachTrack = state.track;
    coachStackSig = sig;
    return;
  }
  if (sig === coachStackSig) return;
  if (coachIdx === 0) {
    // Curious players change a gate before reading step 2: skip straight to the explainer step
    coachIdx = 2;
    coachStackSig = sig;
    renderCoach();
  } else if (coachIdx === 1) {
    advanceCoach();
  }
}

if (init.skipIntro) {
  enterGame(selectedRole, false, false);
}
