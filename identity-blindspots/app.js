import {
  API_GLOSSARY,
  ArcadeFiltrationStage,
  SWITCH_MODES,
  TRACK_CONFIGS,
  renderGoodUserSvg,
  renderMiniCharacterSvg
} from './game-world.js?v=30';

const dom = {
  titleScreen: document.getElementById('title-screen'),
  playScreen: document.getElementById('play-screen'),
  btnStartGame: document.getElementById('btn-start-game'),
  btnBackMenu: document.getElementById('btn-back-menu'),
  sessionPill: document.getElementById('session-pill'),
  btnTrackWorkforce: document.getElementById('btn-track-workforce'),
  btnTrackConsumer: document.getElementById('btn-track-consumer'),
  btnDefend: document.getElementById('btn-mode-defend'),
  btnAttack: document.getElementById('btn-mode-attack'),
  canvas: document.getElementById('world-canvas'),
  gaugeSecurity: document.getElementById('gauge-security'),
  valSecurity: document.getElementById('val-security'),
  gaugeFriction: document.getElementById('gauge-friction'),
  labelMetric2: document.getElementById('label-metric2'),
  valFriction: document.getElementById('val-friction'),
  gaugeCost: document.getElementById('gauge-cost'),
  valCost: document.getElementById('val-cost'),
  verdictPill: document.getElementById('verdict-pill'),
  diagnosticBar: document.getElementById('diagnostic-bar'),
  diagnosticText: document.getElementById('diagnostic-text'),
  btnReset: document.getElementById('btn-reset'),
  btnMute: document.getElementById('btn-mute'),
  labelMute: document.getElementById('label-mute'),
  btnHelp: document.getElementById('btn-help'),
  defendDock: document.getElementById('defend-dock'),
  gateTabs: document.getElementById('gate-tabs'),
  activePanel: document.getElementById('active-panel'),
  attackDock: document.getElementById('attack-dock'),
  targetGrid: document.getElementById('target-grid'),
  attackThreats: document.getElementById('attack-threats'),
  modal: document.getElementById('info-modal'),
  modalTitle: document.getElementById('modal-title'),
  btnCloseModal: document.getElementById('btn-close-modal'),
  storyList: document.getElementById('story-list'),
  legendHeading: document.getElementById('legend-heading'),
  legendSub: document.getElementById('legend-sub'),
  legendBreachGrid: document.getElementById('legend-breach-grid'),
  legendApiGrid: document.getElementById('legend-api-grid'),
  btnMusic: document.getElementById('btn-music'),
  btnSfx: document.getElementById('btn-sfx'),
  announcer: document.getElementById('live-announcer')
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
let activeTab = 'shield'; // 'shield' | 'radar' | 'door' | 'threats'
let masterSoundOn = true;
let musicOn = true;
let sfxOn = true;
let lastState = null;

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
  if (val >= 80) return 'ok';
  if (val >= 50) return 'warn';
  return 'danger';
}

function titleCaseVerdict(v) {
  const map = {
    'BREACHING': 'Breaching',
    'PARTIAL DEFENSE': 'Partial Defense',
    '2ND GATE HOLDING': 'Holding',
    'OPTIMAL STACK': 'Optimal Stack',
    'OPS ROLLBACK': 'Ops Rollback',
    'GROWTH ROLLBACK': 'Growth Rollback'
  };
  return map[v] || v;
}

function trackShortName(cfg) {
  return cfg.id === 'consumer' ? 'Consumer' : 'Workforce';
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

function renderThreatsMarkup(state) {
  const cfg = getCfg();
  const anyOff = cfg.hackers.some((h) => !state.enabledHackers[h.id]);
  const chips = cfg.hackers
    .map((h) => {
      const isOn = Boolean(state.enabledHackers[h.id]);
      return `
        <button
          type="button"
          class="hacker-chip ${isOn ? 'is-on' : 'is-off'}"
          data-hacker="${h.id}"
          role="switch"
          aria-checked="${isOn}"
          aria-label="${h.line1} ${h.line2}: ${h.attackTag}"
        >
          <span class="chip-art">${renderMiniCharacterSvg(h.id)}</span>
          <span class="chip-name">${h.shortMobile || h.line1}</span>
          <span class="chip-dot" aria-hidden="true"></span>
        </button>
      `;
    })
    .join('');

  return `
    <div class="threats-grid" role="group" aria-label="Toggle attackers on or off">${chips}</div>
    <div class="threats-foot">
      <div class="good-legend">
        <span class="good-key">${renderGoodUserSvg(false)}<span>Cell User</span></span>
        <span class="good-key">${renderGoodUserSvg(true)}<span>Wi-Fi User</span></span>
      </div>
      ${anyOff ? '<button type="button" class="all-on-link" data-all-hackers="1">Turn all on</button>' : '<span class="threats-hint">Tap any threat to isolate</span>'}
    </div>
  `;
}

function buildTrackStaticContent() {
  const cfg = getCfg();

  if (dom.labelMetric2) {
    dom.labelMetric2.textContent = cfg.metric2Label;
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

  // Modal stories
  if (dom.modalTitle) {
    dom.modalTitle.textContent = `Identity Blindspots: ${trackShortName(cfg)} Breaches`;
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

  // Below-the-fold Breach Legend
  if (dom.legendHeading) dom.legendHeading.textContent = cfg.legendHeading;
  if (dom.legendSub) dom.legendSub.textContent = cfg.legendSub;
  if (dom.legendBreachGrid) {
    dom.legendBreachGrid.innerHTML = cfg.hackers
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
                  <h3 class="breach-name">${h.line1} ${h.line2}</h3>
                  <span class="breach-meta">${h.year} · ${h.attackTag}</span>
                </div>
              </div>
              <button
                type="button"
                class="solo-btn"
                data-solo-hacker="${h.id}"
                aria-label="Test ${h.line1} ${h.line2} solo in the simulator"
              >Test solo ↑</button>
            </div>
            <p class="breach-story"><strong>What happened:</strong> ${h.story}</p>
            <div class="breach-defense">
              <div class="breach-defense-head">
                <span class="breach-defense-label">What stops or blunts it</span>
                <div class="defense-pills">${pills}</div>
              </div>
              <p class="breach-counter">${h.counter}</p>
            </div>
          </article>
        `;
      })
      .join('');
  }
}

function getSlotMeta(slot, state) {
  const cfg = getCfg();
  const isConsumer = cfg.id === 'consumer';
  const modeId = state.stack[slot];
  const active = SWITCH_MODES[slot].find((m) => m.id === modeId) || SWITCH_MODES[slot][0];
  const isPasskeyCliff = isConsumer && slot === 'shield' && active.id === 'passkeys';
  let tone = isPasskeyCliff ? 'danger' : active.tone;
  if (slot === 'door' && active.id === 'ts43_step' && !state.stack.helpDesk) {
    tone = 'warn';
  }
  const label = isPasskeyCliff ? 'Passkey Only' : active.label;
  const short = isPasskeyCliff ? 'Passkey' : active.short;
  const desc = slot === 'shield' && active.id === 'passkeys' ? cfg.passkeySub : active.sub;
  return { active, tone, label, short, desc, isPasskeyCliff };
}

function renderDefendDeck(state) {
  const cfg = getCfg();
  const shieldMeta = getSlotMeta('shield', state);
  const radarMeta = getSlotMeta('radar', state);
  const doorMeta = getSlotMeta('door', state);
  const activeCount = state.activeHackerCount;

  const tabs = [
    { id: 'shield', name: 'Login', val: shieldMeta.short, tone: shieldMeta.tone },
    { id: 'radar', name: 'Signals', val: radarMeta.short, tone: radarMeta.tone },
    { id: 'door', name: 'Step-Up', val: doorMeta.short, tone: doorMeta.tone },
    { id: 'threats', name: 'Threats', val: `${activeCount}/5`, tone: activeCount === 0 ? 'warn' : 'neutral' }
  ];

  dom.gateTabs.innerHTML = tabs
    .map((t) => {
      const selected = activeTab === t.id;
      return `
        <button
          type="button"
          class="gate-tab${selected ? ' is-active' : ''}"
          role="tab"
          aria-selected="${selected}"
          data-tab="${t.id}"
          data-tone="${t.tone}"
        >
          <span class="tab-top">
            <span class="tab-dot" aria-hidden="true"></span>
            <span class="tab-name">${t.name}</span>
          </span>
          <span class="tab-val">${t.val}</span>
        </button>
      `;
    })
    .join('');

  if (activeTab === 'threats') {
    dom.activePanel.innerHTML = renderThreatsMarkup(state);
    return;
  }

  const slot = activeTab;
  const meta = slot === 'shield' ? shieldMeta : slot === 'radar' ? radarMeta : doorMeta;
  const isConsumer = cfg.id === 'consumer';
  const buttons = SWITCH_MODES[slot]
    .map((m) => {
      const selected = m.id === state.stack[slot];
      const btnTone = isConsumer && slot === 'shield' && m.id === 'passkeys' ? 'danger' : m.tone;
      return `
        <button
          type="button"
          class="seg-btn${selected ? ' is-selected' : ''}"
          data-slot="${slot}"
          data-mode="${m.id}"
          data-tone="${btnTone}"
          aria-pressed="${selected}"
        >${m.short}</button>
      `;
    })
    .join('');

  const deskRow =
    slot === 'door'
      ? `
        <div class="desk-row">
          <span class="desk-label">${cfg.deskLabel}</span>
          <button
            type="button"
            class="desk-switch${state.stack.helpDesk ? ' is-on' : ''}"
            id="btn-helpdesk-policy"
            role="switch"
            aria-checked="${Boolean(state.stack.helpDesk)}"
          >
            <span class="desk-dot" aria-hidden="true"></span>
            <span id="label-helpdesk">${state.stack.helpDesk ? cfg.deskOn : cfg.deskOff}</span>
          </button>
        </div>
      `
      : '';

  dom.activePanel.innerHTML = `
    <div class="panel-head">
      <span class="panel-title">${cfg.slotLabels[slot]}</span>
      <strong class="panel-val" data-tone="${meta.tone}">${meta.label}</strong>
    </div>
    <div class="seg-bar" role="group" aria-label="${cfg.slotLabels[slot]}">${buttons}</div>
    ${deskRow}
    <p class="panel-desc">${meta.desc}</p>
  `;
}

function syncUI(state) {
  if (state.track && state.track !== currentTrack) {
    currentTrack = state.track;
    buildTrackStaticContent();
  }
  lastState = state;
  const cfg = getCfg();
  const isAttack = state.mode === 'attack';

  // Session pill
  if (dom.sessionPill) {
    dom.sessionPill.textContent = `${trackShortName(cfg)} · ${isAttack ? 'Attack' : 'Defend'}`;
    dom.sessionPill.dataset.role = isAttack ? 'attack' : 'defend';
  }

  // Score HUD
  dom.valSecurity.textContent = `${state.security}%`;
  dom.gaugeSecurity.dataset.tone = toneForDefense(state.security);

  dom.valFriction.textContent = state.frictionLabel;
  dom.gaugeFriction.dataset.tone = state.frictionTone;

  dom.valCost.textContent = state.budgetLabel;
  dom.gaugeCost.dataset.tone = state.budgetTone;

  dom.verdictPill.textContent = titleCaseVerdict(state.verdict);
  dom.verdictPill.dataset.tone = state.verdictTone;

  // Calm takeaway line
  dom.diagnosticText.textContent = state.diagnostic;
  dom.diagnosticBar.dataset.tone =
    state.spend >= 76 && state.verdictTone === 'ok' ? 'warn' : state.verdictTone;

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
    dom.attackThreats.innerHTML = renderThreatsMarkup(state);
  }
}

buildApiGlossary();
buildTrackStaticContent();
syncTitleButtons();

const stage = new ArcadeFiltrationStage(dom.canvas, syncUI, currentTrack);
stage.setRunning(false); // Stay quiet & calm until player taps Play Game

function enterGame(role = selectedRole, resetStack = false) {
  selectedRole = role === 'attack' ? 'attack' : 'defend';
  inGame = true;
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
  announce(`Started ${trackShortName(getCfg())} in ${selectedRole} mode.`);
}

function openTitleMenu() {
  inGame = false;
  stage.setRunning(false);
  dom.playScreen.hidden = true;
  dom.titleScreen.hidden = false;
  syncTitleButtons();
  announce('Returned to start menu.');
}

function selectTab(tabId) {
  activeTab = tabId;
  stage.setFocusSlot(tabId === 'threats' ? null : tabId);
  if (lastState) renderDefendDeck(lastState);
}

function switchTrackChoice(trackId) {
  const next = trackId === 'consumer' ? 'consumer' : 'workforce';
  if (next === currentTrack) return;
  currentTrack = next;
  buildTrackStaticContent();
  stage.setTrack(next);
  if (!inGame) stage.setRunning(false);
  syncTitleButtons();
  try {
    const url = new URL(window.location.href);
    if (next === 'consumer') url.searchParams.set('track', 'consumer');
    else url.searchParams.delete('track');
    url.searchParams.delete('mode');
    window.history.replaceState({}, '', url.pathname + url.search + url.hash);
  } catch {
    // ignore history API issues
  }
  announce(`Selected ${getCfg().fullTitle}.`);
}

// Title Screen bindings
dom.btnTrackWorkforce.addEventListener('click', () => switchTrackChoice('workforce'));
dom.btnTrackConsumer.addEventListener('click', () => switchTrackChoice('consumer'));
dom.btnDefend.addEventListener('click', () => {
  selectedRole = 'defend';
  syncTitleButtons();
  announce('Defend selected.');
});
dom.btnAttack.addEventListener('click', () => {
  selectedRole = 'attack';
  syncTitleButtons();
  announce('Attack selected.');
});
dom.btnStartGame.addEventListener('click', () => enterGame(selectedRole, false));
dom.btnBackMenu.addEventListener('click', openTitleMenu);

// Audio controls
function syncSoundButtons() {
  const effectiveMuted = !masterSoundOn || (!musicOn && !sfxOn);
  if (dom.btnMute) {
    dom.btnMute.classList.toggle('is-muted', effectiveMuted);
    dom.btnMute.setAttribute('aria-pressed', String(effectiveMuted));
    dom.btnMute.setAttribute('aria-label', effectiveMuted ? 'Unmute music and sound effects' : 'Mute music and sound effects');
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
      musicOn = true;
      sfxOn = true;
      stage.setMusicEnabled(true);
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
  announce(masterSoundOn ? 'Music and sound on.' : 'Audio muted.');
}

document.addEventListener('visibilitychange', () => stage.sfx.syncMusicState());
syncSoundButtons();

// Tab clicks & active panel clicks (Defend mode)
dom.gateTabs.addEventListener('click', (evt) => {
  const tab = evt.target.closest('.gate-tab');
  if (!tab) return;
  selectTab(tab.dataset.tab);
  if (masterSoundOn && sfxOn) stage.sfx.play('switch');
});

function handleThreatClick(evt) {
  if (evt.target.closest('[data-all-hackers]')) {
    stage.setAllHackers(true);
    announce('All attackers on.');
    return true;
  }
  const chip = evt.target.closest('.hacker-chip');
  if (!chip) return false;
  const id = chip.dataset.hacker;
  const on = stage.toggleHacker(id);
  const meta = getCfg().hackers.find((h) => h.id === id);
  if (meta && lastState) {
    announce(`${meta.line1} ${meta.line2} ${on ? 'on' : 'off'}. Defense ${lastState.security}%.`);
  }
  return true;
}

dom.activePanel.addEventListener('click', (evt) => {
  if (handleThreatClick(evt)) return;

  if (evt.target.closest('#btn-helpdesk-policy')) {
    const on = stage.toggleHelpDesk();
    const cfg = getCfg();
    if (lastState) {
      announce(`${cfg.deskLabel} set to ${on ? cfg.deskOn : cfg.deskOff}. Defense ${lastState.security}%.`);
    }
    return;
  }

  const btn = evt.target.closest('.seg-btn');
  if (!btn) return;
  stage.setSwitch(btn.dataset.slot, btn.dataset.mode);
  if (lastState) {
    const meta = SWITCH_MODES[btn.dataset.slot].find((m) => m.id === btn.dataset.mode);
    const slotTitle = getCfg().slotLabels[btn.dataset.slot];
    if (meta) announce(`${slotTitle}: ${meta.label}. Defense ${lastState.security}%.`);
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
    selectTab(hit);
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

// Attack mode target & threats clicks
dom.targetGrid.addEventListener('click', (evt) => {
  const btn = evt.target.closest('.target-card');
  if (!btn) return;
  stage.setAttackPreset(btn.dataset.preset);
  announce(`Target set to ${btn.querySelector('.target-title').textContent}.`);
});
dom.attackThreats.addEventListener('click', handleThreatClick);

dom.btnReset.addEventListener('click', () => {
  stage.fullReset();
  announce('Simulator reset.');
});

// Below-the-fold Breach Legend "Test solo" enters game cleanly and isolates that attacker
if (dom.legendBreachGrid) {
  dom.legendBreachGrid.addEventListener('click', (evt) => {
    const btn = evt.target.closest('[data-solo-hacker]');
    if (!btn) return;
    const id = btn.dataset.soloHacker;
    if (!inGame) {
      enterGame('defend', false);
    }
    stage.soloHacker(id);
    const meta = getCfg().hackers.find((h) => h.id === id);
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (meta) {
      announce(`Isolated ${meta.line1} ${meta.line2} in simulator.`);
    }
  });
}

// Guide & Audio Modal
function openModal() {
  dom.modal.hidden = false;
  dom.btnCloseModal.focus();
}
function closeModal() {
  dom.modal.hidden = true;
  dom.btnHelp.focus();
}
dom.btnHelp.addEventListener('click', openModal);
dom.btnCloseModal.addEventListener('click', closeModal);
dom.modal.addEventListener('click', (evt) => {
  if (evt.target === dom.modal) closeModal();
});
dom.btnMute.addEventListener('click', () => toggleSound(true));

dom.btnMusic.addEventListener('click', () => {
  if (!masterSoundOn) {
    masterSoundOn = true;
    musicOn = true;
    sfxOn = false;
    stage.setSfxEnabled(false);
    stage.setMusicEnabled(true);
    stage.setSfx(true);
  } else {
    musicOn = !musicOn;
    stage.setMusicEnabled(musicOn);
  }
  syncSoundButtons();
  announce(`Background music ${masterSoundOn && musicOn ? 'on' : 'off'}.`);
});

dom.btnSfx.addEventListener('click', () => {
  if (!masterSoundOn) {
    masterSoundOn = true;
    sfxOn = true;
    musicOn = false;
    stage.setMusicEnabled(false);
    stage.setSfxEnabled(true);
    stage.setSfx(true);
  } else {
    sfxOn = !sfxOn;
    stage.setSfxEnabled(sfxOn);
  }
  syncSoundButtons();
  if (masterSoundOn && sfxOn && inGame) stage.sfx.play('switch');
  announce(`Sound effects ${masterSoundOn && sfxOn ? 'on' : 'off'}.`);
});

window.addEventListener('keydown', (evt) => {
  if (evt.metaKey || evt.ctrlKey || evt.altKey) return;
  if (!dom.modal.hidden) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeModal();
    }
    return;
  }
  if (!inGame) {
    if (evt.key === 'Enter' && document.activeElement === document.body) {
      evt.preventDefault();
      enterGame(selectedRole, false);
    }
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
      if (activeTab !== 'shield') selectTab('shield');
      else stage.cycleSwitch('shield');
    } else if (key === '2') {
      if (activeTab !== 'radar') selectTab('radar');
      else stage.cycleSwitch('radar');
    } else if (key === '3') {
      if (activeTab !== 'door') selectTab('door');
      else stage.cycleSwitch('door');
    } else if (key === '4') {
      selectTab('door');
      stage.toggleHelpDesk();
    }
  }
});

if (init.skipIntro) {
  enterGame(selectedRole, false);
}
