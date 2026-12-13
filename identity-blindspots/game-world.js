/*
 * IDENTITY BLINDSPOTS - Two-Track (Workforce vs. Consumer) Two-Gate Filtration World (v21)
 * - Workforce (Corporate IT): Scattered Spider, DPRK Worker, Twilio Phisher, Retool Deepfake, SEC SIM Swap
 * - Consumer (B2C Growth): SMS Pumper, Coinbase eSIM, Bank Scam Call, Brand Smisher, Fake ID / Recycled
 * - 1ST GATE (Front Login / Signup) -> Upper Express Lane vs. Lower 2ND GATE (Step-Up & Recovery)
 * - 2A: Composite Carrier Signals (Off / SIM Swap / Full Signals / All Logins)
 * - 2B: Automated Step-Up (Basic SMS / RCS / Hard Block / TS.43) + Track-Aware Recovery Policy Switch
 * - 100% original procedural Web Audio background music & SFX (zero copyrighted audio)
 * - Text-free Good Users; ONLY attackers carry 2-line vertical nameplates.
 */

const PAL = {
  bg: '#070b12',
  floor: '#0b1019',
  laneExpress: '#0f1821',
  laneStepUp: '#0e1420',
  ramp: '#0d141f',
  wall: '#131d2b',
  wallTop: '#1d2b3e',
  green: '#34d399',
  greenDark: '#052e20',
  cyan: '#22d3ee',
  amber: '#fbbf24',
  red: '#ff5270',
  purple: '#c084fc',
  white: '#f8fafc',
  dim: '#64748b'
};

const FRIENDLY_ROSTER = [
  {
    id: 'user_cell',
    line1: 'Good',
    line2: 'User',
    attackTag: 'Cell User',
    hostile: false,
    showLabel: false,
    color: '#2ee89e',
    accent: '#d6fff0'
  },
  {
    id: 'user_wifi',
    line1: 'Wi-Fi',
    line2: 'User',
    attackTag: 'Wi-Fi User',
    hostile: false,
    showLabel: false,
    color: '#2ee89e',
    accent: '#4be0ff'
  }
];

// Mixed female & male Good User personas (50/50 alternating across spawns)
const GOOD_USER_VARIANTS = [
  { id: 'f_long', gender: 'female', hairStyle: 'long', hair: '#2a1b14', skin: '#e8be9e', tie: '#38bdf8' },
  { id: 'm_short', gender: 'male', hairStyle: 'short', hair: '#4a2e1f', skin: '#ffe0c4', tie: null },
  { id: 'f_pony', gender: 'female', hairStyle: 'ponytail', hair: '#1a1210', skin: '#b87b56', tie: '#fbbf24' },
  { id: 'm_curly', gender: 'male', hairStyle: 'curly', hair: '#191416', skin: '#8d583a', tie: null },
  { id: 'f_bob', gender: 'female', hairStyle: 'bob', hair: '#9e4722', skin: '#ffdfc8', tie: '#34d399' },
  { id: 'm_spiky', gender: 'male', hairStyle: 'spiky', hair: '#c48f3e', skin: '#dfad84', tie: null }
];

const WORKFORCE_HACKERS = [
  {
    id: 'spider',
    line1: 'Scattered',
    line2: 'Spider',
    shortMobile: 'Spider',
    attackTag: 'Help Desk',
    year: '2023-2025',
    hostile: true,
    color: '#ff7452',
    accent: '#ffd257',
    story: 'MGM, Caesars, and Marks & Spencer: social-engineered IT help desks using LinkedIn details and a lost-phone pretext to reset MFA right around primary login and Passkeys.',
    stoppedBy: ['Lost-Phone Desk (2B)', 'TS.43 + SIM Swap (active phones)'],
    counter: 'Flip Lost-Phone Desk to Mgr + 1h Pass to kill knowledge-based (KBA) resets with a pre-registered manager callback and 1-hour pass. On active-device calls, TS.43 plus SIM Swap proves live SIM possession.'
  },
  {
    id: 'dprk',
    line1: 'DPRK',
    line2: 'Worker',
    shortMobile: 'DPRK',
    attackTag: 'Fake Hire',
    year: '2024-2026',
    hostile: true,
    color: '#38bdf8',
    accent: '#fb7185',
    story: 'KnowBe4 and Fortune 500s: North Korean remote IT workers used stolen US PII, VoIP lines, and residential VPN laptop farms to get hired and issued corporate SSO and Passkeys.',
    stoppedBy: ['Full Signals (2A)', 'Subscriber KYC + Carrier Loc'],
    counter: 'Passkeys and SIM-Swap-Only miss fake hires because IT hands them a valid login. Full Signals in 2A runs Carrier Subscriber Match (KYC), cell-tower Location, and VoIP Line Type to expose laptop-farm lines.'
  },
  {
    id: 'twilio',
    line1: 'Twilio',
    line2: 'Phisher',
    shortMobile: 'Twilio',
    attackTag: 'SMS Phish',
    year: 'Aug 2022',
    hostile: true,
    color: '#cf6bff',
    accent: '#ff4d6a',
    story: '0ktapus campaign: sent fake IT password-expiry texts linking to a real-time phishing proxy that captured live credentials and 6-digit codes over VPN and Wi-Fi.',
    stoppedBy: ['Passkeys or TS.43 (1st & 2B)', 'Verified RCS (partial)'],
    counter: 'Origin-bound Passkeys or Silent Auth Adv. (TS.43) eliminate typed 6-digit codes across both Wi-Fi and cellular. Verified RCS cuts smishing click-throughs, though a live proxy can still steal a typed code.'
  },
  {
    id: 'retool',
    line1: 'Retool',
    line2: 'Deepfake',
    shortMobile: 'Retool',
    attackTag: 'AI Voice',
    year: 'Aug 2023',
    hostile: true,
    color: '#ff427b',
    accent: '#4be0ff',
    story: 'Paired an IT text lure with an AI voice clone of a coworker to talk an engineer on office Wi-Fi into reading a 6-digit code aloud, exposing cloud-synced MFA tokens.',
    stoppedBy: ['TS.43 or Passkeys', 'Full Signals: Scam Signal (2A)'],
    counter: 'Silent Auth Adv. (TS.43) and Passkeys leave no 6-digit code on screen to read back over Wi-Fi, while Full Signals (Scam Signal) detects an active call with an unknown caller during step-up.'
  },
  {
    id: 'sec',
    line1: 'SEC',
    line2: 'SIM Swap',
    shortMobile: 'SEC',
    attackTag: 'SIM Swap',
    year: 'Jan 2024',
    hostile: true,
    color: '#ff4d6a',
    accent: '#ffd257',
    story: 'Used a fake ID at a carrier store to SIM-swap the phone tied to @SECGov, intercept the SMS reset code, and post a fake Bitcoin ETF approval.',
    stoppedBy: ['SIM Swap / Full Signals (2A)', 'Passkeys or TS.43'],
    counter: 'SIM Swap Detection in the 2nd Gate flags the recent carrier swap before any reset code fires. Pairing it with Passkeys or TS.43 removes 6-digit SMS codes from routine login.'
  }
];

const CONSUMER_HACKERS = [
  {
    id: 'pumper',
    line1: 'SMS',
    line2: 'Pumper',
    shortMobile: 'Pumper',
    attackTag: 'OTP Bots',
    year: 'Ongoing',
    hostile: true,
    color: '#fbbf24',
    accent: '#fb7185',
    story: 'Automated toll-fraud bots (e.g., $60M/yr reported at X/Twitter) flood B2C signup and reset forms with revenue-sharing phone prefixes, draining SMS and RCS messaging budgets.',
    stoppedBy: ['Silent Auth / TS.43 (1st Gate)', 'Full Signals: Line Type (2A)'],
    counter: 'Silent Auth (Cell IP or TS.43) verifies the device with zero outbound text to pump. Full Signals in 2A also catches VoIP and high-risk carrier prefixes before an OTP fires.'
  },
  {
    id: 'coinbase',
    line1: 'Coinbase',
    line2: 'eSIM',
    shortMobile: 'Coinbase',
    attackTag: '5-Min eSIM',
    year: '2021 + eSIM',
    hostile: true,
    color: '#ff9442',
    accent: '#ffd257',
    story: 'Exploited SMS account recovery across 6,000+ accounts; today remote eSIM transfers let attackers move a number onto a burner phone in under 5 minutes while the victim drops to SOS.',
    stoppedBy: ['SIM Swap / Full Signals (2A)', 'TS.43 Step-Up (2B)'],
    counter: 'Scope SIM Swap Detection to the 2nd Gate (recovery and high-value payouts) to block fresh eSIM takeovers without paying a per-login carrier tax on 100% of routine shoppers.'
  },
  {
    id: 'scamcall',
    line1: 'Bank',
    line2: 'Scam Call',
    shortMobile: 'Scam Call',
    attackTag: 'APP Scam',
    year: '$1B+/yr',
    hostile: true,
    color: '#ff427b',
    accent: '#ffd257',
    story: 'Authorized Push Payment (APP) voice scams: fraudsters impersonate a bank fraud team on a live call, coaching the real customer through approving a wire or reading back an OTP.',
    stoppedBy: ['Full Signals: Scam Signal (2A)', 'TS.43 Step-Up (2B)'],
    counter: 'Even Passkey-authenticated users can be coached on a live call. Full Signals (Scam Signal) detects the customer is on an active call with an unknown number right when they attempt a payout.'
  },
  {
    id: 'smisher',
    line1: 'Brand',
    line2: 'Smisher',
    shortMobile: 'Smisher',
    attackTag: 'Fake Text',
    year: 'Ongoing',
    hostile: true,
    color: '#cf6bff',
    accent: '#ff4d6a',
    story: 'Fake delivery, toll-road, airline, and bank texts from random 10-digit numbers lure shoppers into lookalike login pages that harvest credentials and 6-digit codes.',
    stoppedBy: ['TS.43 (1st & 2B)', 'Verified RCS (partial)'],
    counter: 'Silent Auth Adv. (TS.43) removes 6-digit codes completely so there is nothing to paste into a phishing site. Verified RCS adds a brand logo and checkmark that cuts smishing clicks.'
  },
  {
    id: 'fakeid',
    line1: 'Fake ID',
    line2: 'Recycled',
    shortMobile: 'Fake ID',
    attackTag: 'KYC / Reclaim',
    year: 'Ongoing',
    hostile: true,
    color: '#38bdf8',
    accent: '#fbbf24',
    story: 'Fraudsters sign up with synthetic PII or claim a recycled phone number abandoned by an earlier subscriber to trigger password resets and hijack stored payment methods.',
    stoppedBy: ['Recovery: Carrier KYC + ID (2B)', 'Full Signals: KYC Match, Age & Tenure (2A)'],
    counter: 'Flip Lost-Phone Recovery to Carrier KYC + ID and turn on Full Signals (KYC / Subscriber Match, Number Recycling, and Device Swap) so recycled lines and synthetic identities cannot hijack accounts. CAMARA KYC Age Verification also checks 18+/21+ eligibility silently without forcing ID uploads that hurt B2C conversion.'
  }
];

export const CHARACTER_ROSTER = [...WORKFORCE_HACKERS, ...FRIENDLY_ROSTER];

export const API_GLOSSARY = [
  {
    name: 'Passkeys (FIDO2)',
    slot: '1st Gate | Free per login',
    desc: 'Device-bound biometric login with zero per-login API cost. Ideal for Workforce IT where enrollment can be mandated, but forcing Passkey Only on new B2C shoppers hurts conversion.'
  },
  {
    name: 'Carrier Signals (CAMARA)',
    slot: '2A: SIM Swap & Full Signals',
    desc: 'One composite carrier risk layer combining SIM Swap, Device Swap, Scam Signal (active call and forwarding), KYC / Subscriber Match, KYC Age Verification (18+/21+ without ID uploads), Carrier Location, and Line Type / Number Recycling.'
  },
  {
    name: 'Silent Auth (Cell IP)',
    slot: '1st Gate | Mobile Data',
    desc: 'Verifies SIM possession silently over mobile data with zero code to phish and zero SMS to pump. Smooth on cellular, while Wi-Fi and VPN traffic falls back cleanly to the 2nd Gate.'
  },
  {
    name: 'Silent Auth Adv. (GSMA TS.43)',
    slot: '1st Gate & 2B Step-Up',
    desc: 'Hardware SIM cryptographic proof across both cellular and Wi-Fi/VPN with no 6-digit code to steal or read aloud. Top conversion choice for B2C and seamless step-up for Workforce.'
  },
  {
    name: 'Verified RCS OTP',
    slot: '1st Gate & 2B Step-Up',
    desc: 'Adds a verified brand logo and checkmark that improves trust and reduces smishing clicks, though it still sends a 6-digit code over the phone number (exposed to SIM swap and voice coaching).'
  },
  {
    name: 'Recovery Policy Guardrail',
    slot: '2B Switch | Workforce & B2C',
    desc: 'Closes the lost-phone side door: Manager Callback + 1-hour pass for Workforce IT (stops Scattered Spider), or Carrier KYC Match + live ID step-up for Consumer recovery (stops recycled-line takeovers).'
  }
];

// Object keys ['radar', 'shield', 'door'] preserved for tests; UI renders left-to-right ['shield', 'radar', 'door']
export const GATE_INFO = {
  radar: {
    num: 2,
    shortTitle: '2A. Carrier Signals',
    title: '2ND GATE (A): CARRIER SIGNALS',
    filters: 'Filters: SIM/eSIM swaps, fake hires (KYC/Loc), VoIP bots & live scam calls',
    maxLevel: 3
  },
  shield: {
    num: 1,
    shortTitle: '1. Front Login',
    title: '1ST GATE: FRONT LOGIN',
    filters: 'Filters: Routine logins (routes risk & fallbacks to 2nd Gate)',
    maxLevel: 5
  },
  door: {
    num: 3,
    shortTitle: '2B. Step-Up',
    title: '2ND GATE (B): STEP-UP & RECOVERY',
    filters: 'Filters: High-risk actions, Wi-Fi fallbacks & lost-phone recovery',
    maxLevel: 4
  }
};

export const SWITCH_MODES = {
  radar: [
    { id: 'off', level: 0, stepTag: 'OFF', short: 'Off', label: 'Off', sub: 'No carrier risk signals (swaps, fake hires & scam calls pass)', tone: 'danger' },
    { id: 'risk', level: 1, stepTag: 'SIM', short: 'SIM Swap', label: 'SIM Swap', sub: 'Flags recent SIM/eSIM swaps in 2nd Gate (misses DPRK & call scams)', tone: 'warn' },
    { id: 'insights', level: 2, stepTag: 'FULL', short: 'Full', label: 'Full Signals', sub: 'SIM + Device Swap + Scam Signal + KYC / Subscriber Match, Age Verify, Location & Line Type', tone: 'ok' },
    { id: 'all', level: 3, stepTag: 'ALL', short: 'All Logins', label: 'All Logins', sub: 'Runs carrier signals on 100% of routine logins (high API cost)', tone: 'warn' }
  ],
  shield: [
    { id: 'sms', level: 1, stepTag: 'LVL 1', short: 'SMS', label: 'SMS OTP', sub: '6-digit text code (easy to phish, SIM-swap, or pump)', tone: 'danger' },
    { id: 'rcs', level: 2, stepTag: 'LVL 2', short: 'RCS', label: 'RCS OTP', sub: 'Verified brand badge, still sends a 6-digit code', tone: 'warn' },
    { id: 'silent_ip', level: 3, stepTag: 'LVL 3', short: 'Cell IP', label: 'Silent Auth (Cell)', sub: 'Fast on cellular; Wi-Fi users divert to 2nd Gate', tone: 'warn' },
    { id: 'ts43', level: 4, stepTag: 'LVL 4', short: 'TS.43', label: 'Silent Auth Adv.', sub: 'Zero-code SIM proof on both Cell and Wi-Fi (high conversion)', tone: 'ok' },
    { id: 'passkeys', level: 5, stepTag: 'LVL 5', short: 'Passkey', label: 'Passkeys', sub: 'Free FIDO2 biometric login (zero per-login API cost)', tone: 'ok' }
  ],
  door: [
    { id: 'sms_open', level: 1, stepTag: 'LVL 1', short: 'SMS', label: 'Basic SMS', sub: 'Open SMS reset (attackers walk right through)', tone: 'danger' },
    { id: 'rcs_check', level: 2, stepTag: 'LVL 2', short: 'RCS', label: 'RCS Card', sub: 'Branded card cuts simple smishing, not voice scams', tone: 'warn' },
    { id: 'hard_lock', level: 3, stepTag: 'LVL 3', short: 'Block', label: 'Hard Block', sub: 'Blocks attackers, but locks out Wi-Fi and reset users', tone: 'warn' },
    { id: 'ts43_step', level: 4, stepTag: 'LVL 4', short: 'TS.43', label: 'Silent Adv. Link', sub: 'Zero-code SIM verification over Wi-Fi or cellular', tone: 'ok' }
  ]
};

export const DEFEND_PRESETS = [
  {
    id: 'legacy_sms',
    label: 'Legacy SMS',
    stack: { shield: 'sms', radar: 'off', door: 'sms_open', helpDesk: false }
  },
  {
    id: 'passkey_gap',
    label: 'Passkeys + Weak 2nd Gate',
    stack: { shield: 'passkeys', radar: 'off', door: 'sms_open', helpDesk: false }
  },
  {
    id: 'passkey_sim_only',
    label: 'Passkeys + SIM Only (DPRK Gap)',
    stack: { shield: 'passkeys', radar: 'risk', door: 'ts43_step', helpDesk: false }
  },
  {
    id: 'rcs_api_only',
    label: 'RCS + Full Signals (Open Desk)',
    stack: { shield: 'rcs', radar: 'insights', door: 'ts43_step', helpDesk: false }
  },
  {
    id: 'cfo_tax',
    label: '1st-Gate Signal Tax (High Cost)',
    stack: { shield: 'ts43', radar: 'all', door: 'ts43_step', helpDesk: true }
  },
  {
    id: 'optimal',
    label: 'Optimal Workforce Stack',
    stack: { shield: 'passkeys', radar: 'insights', door: 'ts43_step', helpDesk: true }
  }
];

const CONSUMER_PRESETS = [
  {
    id: 'legacy_sms',
    label: 'Legacy SMS (Pumping + eSIM)',
    stack: { shield: 'sms', radar: 'off', door: 'sms_open', helpDesk: false }
  },
  {
    id: 'rcs_sim_only',
    label: 'RCS + SIM Swap Only (Scam Call Gap)',
    stack: { shield: 'rcs', radar: 'risk', door: 'rcs_check', helpDesk: false }
  },
  {
    id: 'passkey_cliff',
    label: 'Passkey Only (Conversion Cliff)',
    stack: { shield: 'passkeys', radar: 'insights', door: 'ts43_step', helpDesk: true }
  },
  {
    id: 'ts43_open_recovery',
    label: 'TS.43 + Full Signals (Open Recovery)',
    stack: { shield: 'ts43', radar: 'insights', door: 'ts43_step', helpDesk: false }
  },
  {
    id: 'cfo_tax',
    label: '1st-Gate Signal Tax (High Cost)',
    stack: { shield: 'ts43', radar: 'all', door: 'ts43_step', helpDesk: true }
  },
  {
    id: 'optimal',
    label: 'Optimal B2C Conversion Stack',
    stack: { shield: 'ts43', radar: 'insights', door: 'ts43_step', helpDesk: true }
  }
];

export const ATTACK_TARGETS = [
  {
    id: 'weak',
    label: 'Legacy SMS Corp',
    sub: 'SMS login + open 2nd Gate',
    stack: { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false }
  },
  {
    id: 'passkey_sim',
    label: 'Passkeys + SIM Only',
    sub: 'Misses DPRK hire & Spider desk',
    stack: { radar: 'risk', shield: 'passkeys', door: 'ts43_step', helpDesk: false }
  },
  {
    id: 'api_no_desk',
    label: 'Full Signals (Open Desk)',
    sub: 'Strong APIs, KBA lost-phone desk',
    stack: { radar: 'insights', shield: 'rcs', door: 'ts43_step', helpDesk: false }
  },
  {
    id: 'strong',
    label: 'Hardened Workforce',
    sub: 'Passkeys + Full Signals + Mgr Pass',
    stack: { radar: 'insights', shield: 'passkeys', door: 'ts43_step', helpDesk: true }
  },
  {
    id: 'mystery',
    label: 'Mystery Target ???',
    sub: 'Watch both gates to deduce stack',
    stack: null
  }
];

const CONSUMER_TARGETS = [
  {
    id: 'weak',
    label: 'Legacy SMS App',
    sub: 'SMS login + open recovery',
    stack: { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false }
  },
  {
    id: 'rcs_sim',
    label: 'RCS + SIM Swap Only',
    sub: 'Misses APP call scams & pumping',
    stack: { radar: 'risk', shield: 'rcs', door: 'rcs_check', helpDesk: false }
  },
  {
    id: 'open_recovery',
    label: 'TS.43 + Open Recovery',
    sub: 'Strong auth, weak recycled-line reset',
    stack: { radar: 'insights', shield: 'ts43', door: 'ts43_step', helpDesk: false }
  },
  {
    id: 'strong',
    label: 'Optimal B2C Bank',
    sub: 'TS.43 + Full Signals + KYC Recovery',
    stack: { radar: 'insights', shield: 'ts43', door: 'ts43_step', helpDesk: true }
  },
  {
    id: 'mystery',
    label: 'Mystery Target ???',
    sub: 'Watch both gates to deduce stack',
    stack: null
  }
];

export const TRACK_CONFIGS = {
  workforce: {
    id: 'workforce',
    label: 'Workforce',
    fullTitle: 'Workforce (Corporate IT)',
    metric2Label: 'Friction',
    rampLabel: 'HELP DESK',
    legendHeading: 'The 5 Real Workforce Breaches Behind the Game',
    legendSub: 'How each corporate identity attack happened in the real world, and which Network API or policy stops it.',
    slotLabels: {
      shield: '1. Front Login',
      radar: '2A. Carrier Signals',
      door: '2B. Step-Up Gate'
    },
    passkeyShort: 'Passkey',
    passkeySub: 'Free FIDO2 biometric login (IT can mandate enrollment)',
    deskLabel: 'Lost-Phone Desk',
    deskOff: 'Open KBA',
    deskOn: 'Mgr + 1h Pass',
    hackers: WORKFORCE_HACKERS,
    roster: [...WORKFORCE_HACKERS, ...FRIENDLY_ROSTER],
    presets: DEFEND_PRESETS,
    targets: ATTACK_TARGETS
  },
  consumer: {
    id: 'consumer',
    label: 'Consumer',
    fullTitle: 'Consumer (B2C Conversion)',
    metric2Label: 'Conversion',
    rampLabel: 'RECOVERY',
    legendHeading: 'The 5 Real Consumer (B2C) Threats Behind the Game',
    legendSub: 'High-volume B2C attacks where conversion matters and you cannot force passkeys or manager callbacks.',
    slotLabels: {
      shield: '1. Signup & Login',
      radar: '2A. Carrier Signals',
      door: '2B. Step-Up Gate'
    },
    passkeyShort: 'Passkey Only',
    passkeySub: 'Free per login, but forcing enrollment crashes new-user conversion',
    deskLabel: 'Lost-Phone Recovery',
    deskOff: 'SMS Reset',
    deskOn: 'Carrier KYC + ID',
    hackers: CONSUMER_HACKERS,
    roster: [...CONSUMER_HACKERS, ...FRIENDLY_ROSTER],
    presets: CONSUMER_PRESETS,
    targets: CONSUMER_TARGETS
  }
};

// 100% original procedural Web Audio engine (zero external files, zero copyrighted audio)
const MUSIC_BARS = [
  { bass: 73.42, pad: [146.83, 220.0, 329.63], arp: [293.66, 349.23, 440.0, 659.25] },
  { bass: 58.27, pad: [116.54, 174.61, 293.66], arp: [293.66, 349.23, 440.0, 587.33] },
  { bass: 65.41, pad: [130.81, 196.0, 329.63], arp: [329.63, 392.0, 440.0, 523.25] },
  { bass: 55.0, pad: [110.0, 164.81, 261.63], arp: [261.63, 329.63, 392.0, 493.88] },
  { bass: 73.42, pad: [146.83, 220.0, 349.23], arp: [440.0, 523.25, 659.25, 587.33] },
  { bass: 58.27, pad: [116.54, 174.61, 293.66], arp: [349.23, 440.0, 587.33, 523.25] },
  { bass: 65.41, pad: [130.81, 196.0, 329.63], arp: [392.0, 440.0, 523.25, 659.25] },
  { bass: 55.0, pad: [110.0, 146.83, 164.81], arp: [329.63, 293.66, 261.63, 220.0] }
];

class SimpleSfx {
  constructor() {
    this.on = true;
    this.sfxEnabled = true;
    this.musicEnabled = true;
    this.stageRunning = true;
    this.ctx = null;
    this.musicBus = null;
    this.noiseBuf = null;
    this.musicTimer = null;
    this.musicStep = 0;
  }
  ensureCtx() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
        this.musicBus = this.ctx.createGain();
        this.musicBus.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.musicBus.connect(this.ctx.destination);
        const len = Math.floor(this.ctx.sampleRate * 0.045);
        this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().then(() => this.syncMusicState()).catch(() => {});
    }
    return this.ctx;
  }
  shouldPlayMusic() {
    const visible = typeof document === 'undefined' || !document.hidden;
    return this.on && this.musicEnabled && this.stageRunning && visible;
  }
  syncMusicState() {
    if (!this.ctx || !this.musicBus) return;
    const active = this.shouldPlayMusic() && this.ctx.state === 'running';
    const now = this.ctx.currentTime;
    try {
      this.musicBus.gain.cancelScheduledValues(now);
      this.musicBus.gain.setTargetAtTime(active ? 1.0 : 0.0001, now, 0.06);
    } catch {
      // ignore audio graph errors
    }
    if (active && !this.musicTimer) {
      this.triggerMusicStep();
      this.musicTimer = window.setInterval(() => this.triggerMusicStep(), 300);
    } else if (!active && this.musicTimer) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
  unlock() {
    if (!this.on) return;
    this.ensureCtx();
    this.syncMusicState();
  }
  setOn(v) {
    this.on = Boolean(v);
    if (this.on) this.ensureCtx();
    this.syncMusicState();
  }
  setSfxEnabled(v) {
    this.sfxEnabled = Boolean(v);
  }
  setMusicEnabled(v) {
    this.musicEnabled = Boolean(v);
    if (this.on && this.musicEnabled) this.ensureCtx();
    this.syncMusicState();
  }
  setStageRunning(running) {
    this.stageRunning = Boolean(running);
    this.syncMusicState();
  }
  scheduleMusicTone(f1, f2, dur, type, vol, cutoff = null, attack = 0.012) {
    if (!this.ctx || !this.musicBus || this.ctx.state !== 'running') return;
    try {
      const t = this.ctx.currentTime + 0.015;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, t);
      if (f2 !== f1) {
        o.frequency.exponentialRampToValueAtTime(Math.max(35, f2), t + dur);
      }
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + Math.min(attack, dur * 0.35));
      g.gain.exponentialRampToValueAtTime(0.0004, t + dur);
      if (cutoff) {
        const flt = this.ctx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(cutoff, t);
        o.connect(flt);
        flt.connect(g);
      } else {
        o.connect(g);
      }
      g.connect(this.musicBus);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch {
      // ignore blocked audio
    }
  }
  scheduleBrushHat() {
    if (!this.ctx || !this.musicBus || !this.noiseBuf || this.ctx.state !== 'running') return;
    try {
      const t = this.ctx.currentTime + 0.015;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'highpass';
      flt.frequency.setValueAtTime(6800, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0042, t);
      g.gain.exponentialRampToValueAtTime(0.0002, t + 0.032);
      src.connect(flt);
      flt.connect(g);
      g.connect(this.musicBus);
      src.start(t);
      src.stop(t + 0.04);
    } catch {
      // ignore blocked audio
    }
  }
  triggerMusicStep() {
    if (!this.shouldPlayMusic() || !this.ctx || this.ctx.state !== 'running') {
      this.syncMusicState();
      return;
    }
    const barIdx = Math.floor(this.musicStep / 8) % MUSIC_BARS.length;
    const sub = this.musicStep % 8;
    const bar = MUSIC_BARS[barIdx];

    if (sub === 0) {
      for (const freq of bar.pad) {
        this.scheduleMusicTone(freq, freq, 2.35, 'sine', 0.011, 780, 0.32);
      }
    }
    if (sub === 0 || sub === 3 || sub === 6) {
      this.scheduleMusicTone(bar.bass, bar.bass, 0.27, 'triangle', 0.042, 240, 0.014);
    }
    if (sub === 0 || sub === 4) {
      this.scheduleMusicTone(92, 42, 0.09, 'sine', 0.03, null, 0.005);
    }
    const arpMap = barIdx < 4 ? { 0: 0, 2: 1, 4: 2, 5: 3, 7: 2 } : { 0: 0, 2: 1, 3: 2, 5: 3, 6: 1 };
    if (sub in arpMap) {
      const note = bar.arp[arpMap[sub]];
      this.scheduleMusicTone(note, note, 0.24, 'triangle', 0.014, 1150, 0.008);
    }
    if (sub % 2 === 1) {
      this.scheduleBrushHat();
    }
    this.musicStep = (this.musicStep + 1) % (MUSIC_BARS.length * 8);
  }
  tone(f1, f2, dur, type = 'triangle', vol = 0.035, delay = 0, cutoff = null) {
    if (!this.on || !this.sfxEnabled || !this.ctx || this.ctx.state !== 'running') return;
    try {
      const t = this.ctx.currentTime + delay;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, t);
      o.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t + dur);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + Math.min(0.006, dur * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0005, t + dur);

      if (cutoff) {
        const flt = this.ctx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(cutoff, t);
        o.connect(flt);
        flt.connect(g);
      } else {
        o.connect(g);
      }
      g.connect(this.ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.01);
    } catch {
      // ignore blocked audio
    }
  }
  play(k) {
    if (!this.on || !this.sfxEnabled) return;
    if (k === 'switch') {
      this.tone(440, 680, 0.048, 'triangle', 0.04);
    } else if (k === 'zap') {
      this.tone(880, 320, 0.095, 'triangle', 0.048, 0, 1800);
      this.tone(1320, 660, 0.065, 'sine', 0.028, 0.015);
    } else if (k === 'ok') {
      this.tone(523.25, 523.25, 0.055, 'sine', 0.018, 0);
      this.tone(659.25, 659.25, 0.075, 'sine', 0.018, 0.045);
    } else if (k === 'bonk') {
      this.tone(220, 135, 0.09, 'triangle', 0.042, 0, 600);
    } else if (k === 'breach') {
      this.tone(185, 115, 0.13, 'sawtooth', 0.045, 0, 580);
      this.tone(145, 88, 0.16, 'sawtooth', 0.045, 0.095, 520);
    }
  }
}

export class ArcadeFiltrationStage {
  constructor(canvas, onScoreChange, initialTrack = 'workforce') {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.w = 1080;
    this.h = 360;
    this.dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    this.canvas.width = this.w * this.dpr;
    this.canvas.height = this.h * this.dpr;
    this.onScoreChange = onScoreChange;
    this.sfx = new SimpleSfx();

    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.track = initialTrack === 'consumer' ? 'consumer' : 'workforce';
    this.running = true;
    this.mode = 'defend';
    this.focusSlot = 'shield';
    this.attackTarget = 'weak';
    this.mysteryRevealed = true;
    this.stack = { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false };
    this.enabledHackers = this.buildEnabledMap(this.track);

    this.frame = 0;
    this.spawnTimer = 0;
    this.spawnSeq = 0;
    this.goodSeq = 0;
    this.vaultFlash = 0;
    this.vaultBanner = null;
    this.shake = 0;

    this.actors = [];
    this.beams = [];
    this.sparks = [];
    this.pops = [];
    this.goodTicks = [];

    this.reset(true);
    this.loop();
  }

  getTrackConfig() {
    return TRACK_CONFIGS[this.track] || TRACK_CONFIGS.workforce;
  }

  buildEnabledMap(trackId) {
    const cfg = TRACK_CONFIGS[trackId] || TRACK_CONFIGS.workforce;
    const map = {};
    for (const h of cfg.hackers) map[h.id] = true;
    return map;
  }

  setTrack(trackId) {
    const next = trackId === 'consumer' ? 'consumer' : 'workforce';
    if (next === this.track) return;
    this.track = next;
    this.enabledHackers = this.buildEnabledMap(next);
    this.stack = { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false };
    this.attackTarget = 'weak';
    this.mysteryRevealed = true;
    this.running = true;
    this.sfx.setStageRunning(true);
    this.sfx.play('switch');
    this.reset(true);
  }

  setSfx(on) { this.sfx.setOn(on); }
  setSfxEnabled(on) { this.sfx.setSfxEnabled(on); }
  setMusicEnabled(on) { this.sfx.setMusicEnabled(on); }
  setFocusSlot(slot) { this.focusSlot = slot || null; }

  setRunning(on) {
    this.running = Boolean(on);
    this.sfx.setStageRunning(this.running);
  }

  toggleRunning() {
    this.running = !this.running;
    this.sfx.setStageRunning(this.running);
    this.emitScore();
    return this.running;
  }

  setMode(mode) {
    this.mode = mode === 'attack' ? 'attack' : 'defend';
    if (this.mode === 'attack') {
      this.applyAttackPreset(this.attackTarget);
    } else {
      this.mysteryRevealed = true;
    }
    this.reset(true);
  }

  setAttackPreset(preset) {
    this.attackTarget = preset;
    if (this.mode === 'attack') {
      this.applyAttackPreset(preset);
      this.reset(true);
    }
  }

  applyDefendPreset(presetId) {
    if (this.mode !== 'defend') return;
    const cfg = this.getTrackConfig();
    const found = cfg.presets.find((p) => p.id === presetId);
    if (!found) return;
    this.stack = { ...found.stack };
    this.vaultBanner = null;
    this.recheckInFlightActors();
    this.sfx.play('switch');
    this.emitScore();
  }

  applyAttackPreset(preset) {
    const cfg = this.getTrackConfig();
    const found = cfg.targets.find((t) => t.id === preset);
    if (preset === 'mystery') {
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
      this.stack = {
        radar: pick(SWITCH_MODES.radar),
        shield: pick(SWITCH_MODES.shield),
        door: pick(SWITCH_MODES.door),
        helpDesk: Math.random() > 0.5
      };
      this.mysteryRevealed = false;
    } else if (found && found.stack) {
      this.stack = { ...found.stack };
      this.mysteryRevealed = true;
    } else {
      this.stack = { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false };
      this.mysteryRevealed = true;
    }
  }

  toggleHacker(charId) {
    if (!(charId in this.enabledHackers)) return false;
    const next = !this.enabledHackers[charId];
    this.enabledHackers[charId] = next;
    this.sfx.play('switch');

    if (!next) {
      this.actors = this.actors.filter((a) => a.id !== charId);
      if (this.vaultBanner && this.vaultBanner.charId === charId) {
        this.vaultBanner = null;
      }
    } else {
      if (!this.running) {
        this.running = true;
        this.sfx.setStageRunning(true);
      }
      if (this.actors.length < 7) {
        this.actors.push(this.createActor(charId, 48, false));
      }
    }
    this.emitScore();
    return next;
  }

  setAllHackers(on = true) {
    for (const k of Object.keys(this.enabledHackers)) {
      this.enabledHackers[k] = Boolean(on);
    }
    this.sfx.play('switch');
    if (!on) {
      this.actors = this.actors.filter((a) => !a.hostile);
      this.vaultBanner = null;
    } else if (this.actors.filter((a) => a.hostile).length === 0) {
      const ids = this.getTrackConfig().hackers.map((h) => h.id);
      if (ids[0]) this.actors.push(this.createActor(ids[0], 52, false));
      if (ids[1]) this.actors.push(this.createActor(ids[1], 176, false));
    }
    this.emitScore();
  }

  soloHacker(charId) {
    if (!(charId in this.enabledHackers)) return;
    for (const k of Object.keys(this.enabledHackers)) {
      this.enabledHackers[k] = k === charId;
    }
    this.running = true;
    this.sfx.setStageRunning(true);
    this.actors = this.actors.filter((a) => !a.hostile || a.id === charId);
    if (!this.actors.some((a) => a.id === charId)) {
      this.actors.push(this.createActor(charId, 52, false));
    }
    this.vaultBanner = null;
    this.sfx.play('switch');
    this.emitScore();
  }

  toggleHelpDesk() {
    if (this.mode !== 'defend') return this.stack.helpDesk;
    this.stack.helpDesk = !this.stack.helpDesk;
    this.vaultBanner = null;
    this.recheckInFlightActors();
    this.sfx.play('switch');
    this.emitScore();
    return this.stack.helpDesk;
  }

  recheckInFlightActors() {
    for (const a of this.actors) {
      if (a.state !== 'walk') continue;
      if (a.x < 215) a.passedFrontSim = false;
      if (a.x < 345) a.passedGate1 = false;
      if (a.x < 595) a.passedStepSim = false;
      if (a.x < 755) a.passedStepAuth = false;
      if (a.hostile && a.x >= 566 && (a.id === 'sec' || a.id === 'coinbase') && this.stack.radar !== 'off') {
        this.zapActor(a, 'SIM Filtered', PAL.green);
      } else if (a.hostile && a.x >= 566 && (a.id === 'dprk' || a.id === 'scamcall') && (this.stack.radar === 'insights' || this.stack.radar === 'all')) {
        this.zapActor(a, a.id === 'dprk' ? 'KYC / Loc Flag' : 'Live Call Alert', PAL.green);
      } else if (a.hostile && a.x >= 732 && this.evaluateHackerProtection(a.id) >= 1) {
        this.zapActor(a, 'Filtered', PAL.green);
      }
    }
  }

  setSwitch(slot, modeId) {
    if (this.mode !== 'defend') return;
    const list = SWITCH_MODES[slot];
    if (!list || !list.some((m) => m.id === modeId)) return;
    this.stack[slot] = modeId;
    this.vaultBanner = null;
    this.recheckInFlightActors();
    this.sfx.play('switch');
    this.emitScore();
  }

  cycleSwitch(slot) {
    if (this.mode !== 'defend') return;
    const list = SWITCH_MODES[slot];
    const idx = list.findIndex((m) => m.id === this.stack[slot]);
    this.setSwitch(slot, list[(idx + 1) % list.length].id);
  }

  hitTestGate(x, y) {
    if (this.mode !== 'defend') return null;
    if (x >= 250 && x <= 425 && y >= 20 && y <= 195) return 'shield';
    if ((x >= 120 && x < 250 && y >= 40 && y <= 195) || (x >= 460 && x <= 645 && y >= 195 && y <= 345)) return 'radar';
    if (x > 645 && x <= 845 && y >= 195 && y <= 345) return 'door';
    return null;
  }

  handleCanvasClick(x, y) {
    const slot = this.hitTestGate(x, y);
    if (!slot) return null;
    this.cycleSwitch(slot);
    return slot;
  }

  getActiveHackerIds() {
    return Object.keys(this.enabledHackers).filter((k) => this.enabledHackers[k]);
  }

  reset(seed = true) {
    this.actors = [];
    this.beams = [];
    this.sparks = [];
    this.pops = [];
    this.goodTicks = [];
    this.vaultBanner = null;
    this.totals = { hackersBlocked: 0, hackersIn: 0, usersIn: 0, usersBlocked: 0 };

    if (seed) {
      const activeH = this.getActiveHackerIds();
      const seedPool = ['user_cell'];
      if (activeH[0]) seedPool.push(activeH[0]);
      seedPool.push('user_wifi');
      if (activeH[1]) seedPool.push(activeH[1]);

      seedPool.forEach((id, i) => {
        this.actors.push(this.createActor(id, 62 + i * 160, false));
      });
    }
    this.emitScore();
  }

  fullReset() {
    this.running = true;
    this.sfx.setStageRunning(true);
    this.enabledHackers = this.buildEnabledMap(this.track);
    if (this.mode === 'attack') {
      this.setAttackPreset('weak');
      return;
    }
    this.stack = { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false };
    this.mysteryRevealed = true;
    this.reset(true);
  }

  createActor(charId, startX = 46, boosted = false) {
    const roster = this.getTrackConfig().roster;
    const meta = roster.find((c) => c.id === charId) || roster[0];
    const seq = this.spawnSeq++;
    const laneJitter = seq % 2 === 0 ? -12 : 12;
    const baseSpeed = charId === 'coinbase' || charId === 'pumper' ? 1.24 : boosted ? 1.18 : 1.02;

    let highValueGood = false;
    let persona = null;
    if (!meta.hostile) {
      persona = GOOD_USER_VARIANTS[this.goodSeq % GOOD_USER_VARIANTS.length];
      this.goodSeq++;
      highValueGood = this.goodSeq % 4 === 0;
    }

    return {
      id: charId,
      meta,
      persona,
      hostile: meta.hostile,
      highValueGood,
      x: startX,
      y: 120 + laneJitter,
      targetY: 120 + laneJitter,
      inStepUpLane: false,
      vx: baseSpeed,
      state: 'walk',
      zapHold: 0,
      passedFrontSim: false,
      passedGate1: false,
      passedStepSim: false,
      passedStepAuth: false,
      life: 1
    };
  }

  recordOutcome(actor, blocked) {
    if (actor.hostile) {
      if (blocked) {
        this.totals.hackersBlocked++;
      } else {
        this.totals.hackersIn++;
        this.vaultBanner = {
          charId: actor.id,
          text: `${actor.meta.line1} ${actor.meta.line2} GOT IN!`,
          color: PAL.red,
          life: 145
        };
      }
    } else {
      if (blocked) this.totals.usersBlocked++;
      else this.totals.usersIn++;
    }
    this.emitScore();
  }

  evaluateHackerProtection(charId) {
    const { radar, shield, door, helpDesk } = this.stack;
    const fullSignals = radar === 'insights' || radar === 'all';

    // SIM Swap / eSIM takeovers (SEC & Coinbase)
    if (charId === 'sec' || charId === 'coinbase') {
      if (radar !== 'off') return 1;
      if (door === 'hard_lock') return 1;
      return 0;
    }

    // Scattered Spider (Workforce lost-phone IT help desk social engineering)
    if (charId === 'spider' || charId === 'mgm') {
      return helpDesk || door === 'hard_lock' ? 1 : 0;
    }

    // DPRK Worker (North Korean fake remote hire: bypasses Passkeys & SIM-only; caught by Full Signals KYC+Loc+VoIP)
    if (charId === 'dprk') {
      if (fullSignals || door === 'hard_lock') return 1;
      return 0;
    }

    // SMS Pumper (B2C automated OTP toll-fraud bots)
    if (charId === 'pumper') {
      if (shield === 'silent_ip' || shield === 'ts43' || shield === 'passkeys') return 1;
      if (fullSignals || door === 'hard_lock') return 1;
      return 0;
    }

    // Bank Scam Call (B2C APP live voice coaching scam: needs Scam Signal active-call check)
    if (charId === 'scamcall') {
      if (fullSignals || door === 'hard_lock') return 1;
      return 0;
    }

    // Fake ID / Recycled Number (B2C synthetic onboarding & recycled-line account recovery)
    if (charId === 'fakeid') {
      if (helpDesk || door === 'hard_lock') return 1;
      if (fullSignals) return 0.5;
      return 0;
    }

    // SMS Phishing / Smishing (Twilio & Brand Smisher)
    if (charId === 'twilio' || charId === 'smisher') {
      if (door === 'ts43_step' || door === 'hard_lock') return 1;
      if (shield === 'passkeys' || shield === 'ts43') {
        return door === 'sms_open' ? 0 : 1;
      }
      if (door === 'rcs_check' || shield === 'rcs') return 0.5;
      return 0;
    }

    // Retool Deepfake (Workforce AI voice clone reading back 6-digit codes)
    if (charId === 'retool') {
      if (fullSignals || door === 'ts43_step' || door === 'hard_lock') return 1;
      if (shield === 'passkeys' || shield === 'ts43') {
        return door === 'sms_open' ? 0 : 1;
      }
      return 0;
    }

    return 0;
  }

  buildDiagnostic(activeHackers, security, friction, spend) {
    const { radar, shield, door, helpDesk } = this.stack;
    const isConsumer = this.track === 'consumer';

    if (this.mode === 'attack' && !this.mysteryRevealed) {
      return 'Mystery target active: watch who takes the Express Lane vs. who gets filtered in the 2nd Gate.';
    }
    if (activeHackers.length === 0) {
      return 'All 5 attackers are toggled OFF above. Toggle any attacker ON to test your gates.';
    }
    if (shield === 'silent_ip' && door === 'hard_lock') {
      return 'Wi-Fi Lockout Trap: Gate 1 diverts Wi-Fi users into the 2nd Gate, where Hard Block rejects them.';
    }
    if (spend >= 76) {
      return 'High Cost: Running Carrier Signals on 100% of routine 1st-Gate logins drives up API spend. Scope 2A to the 2nd Gate!';
    }
    if (isConsumer && shield === 'passkeys') {
      return 'Growth Rollback: Forcing Passkey Only at B2C signup crashes new-user conversion. Use TS.43 or Cell IP at Gate 1!';
    }
    if (door === 'hard_lock' && friction >= 45) {
      return isConsumer
        ? 'Growth Rollback: Hard Block in the 2nd Gate locks out real shoppers during checkout and recovery.'
        : 'Ops Rollback: Hard Block in the 2nd Gate locks out employees during high-risk actions and resets.';
    }

    const leaking = activeHackers.filter((id) => this.evaluateHackerProtection(id) < 1);
    if (leaking.length === 0) {
      if (shield === 'sms' || shield === 'rcs') {
        return '2nd Gate Saving You: Attackers pass weak 1st-Gate OTPs, then divert into the 2nd Gate and get filtered out.';
      }
      return isConsumer
        ? 'Optimal B2C Stack: Shoppers breeze through Gate 1 at high conversion while bots, eSIMs, and scam calls get stopped in Gate 2.'
        : 'Optimal Workforce Stack: Free Passkeys protect routine login while Full Signals and Manager Pass stop DPRK and Spider in Gate 2.';
    }

    if (!isConsumer) {
      if (leaking.length === 1 && leaking[0] === 'spider' && !helpDesk) {
        return 'Only Scattered Spider slips through via a lost-phone help desk call: flip Lost-Phone Desk to Mgr + 1h Pass in 2B.';
      }
      if (leaking.includes('dprk') && radar !== 'insights' && radar !== 'all') {
        return 'DPRK Worker Bypass: Passkeys and SIM-Swap-Only miss fake remote hires. Step 2A up to Full Signals (KYC + Carrier Location)!';
      }
      if ((shield === 'passkeys' || shield === 'ts43') && door === 'sms_open') {
        return '2nd-Gate Bypass: Attackers bounce off Gate 1, drop into the 2nd Gate, and walk right through Basic SMS.';
      }
      if (radar === 'off' && leaking.includes('sec')) {
        return 'SIM-Swap Gap: SEC SIM Swap enters the 2nd Gate unfiltered. Turn on SIM Swap or Full Signals in 2A.';
      }
      if (leaking.includes('spider') && !helpDesk) {
        return 'Help-Desk Gap: Scattered Spider bypasses login via support. Flip Lost-Phone Desk to Mgr + 1h Pass in 2B.';
      }
    } else {
      if (leaking.length === 1 && leaking[0] === 'fakeid' && !helpDesk) {
        return 'Only Fake ID / Recycled slips through open SMS resets: flip Lost-Phone Recovery to Carrier KYC + ID in 2B.';
      }
      if (leaking.includes('pumper') && (shield === 'sms' || shield === 'rcs')) {
        return 'SMS Pumping Tax: Bots are hammering your OTP forms and inflating Cost. Switch Gate 1 to TS.43 / Cell IP or turn on Full Signals!';
      }
      if (leaking.includes('scamcall') && radar !== 'insights' && radar !== 'all') {
        return 'APP Voice Scam Gap: Bank Scam Call coaches real users on live calls. Step 2A up to Full Signals (Scam Signal)!';
      }
      if (radar === 'off' && leaking.includes('coinbase')) {
        return 'eSIM Gap: Coinbase eSIM enters the 2nd Gate unfiltered. Turn on SIM Swap or Full Signals in 2A.';
      }
      if (leaking.includes('fakeid') && !helpDesk) {
        return 'Recovery Gap: Recycled phone numbers hijack SMS resets. Flip Lost-Phone Recovery to Carrier KYC + ID in 2B.';
      }
    }

    return `Breach Alert: ${leaking.length} active threat${leaking.length === 1 ? '' : 's'} getting past the 2nd Gate. Step up 2A and 2B below.`;
  }

  computeScores() {
    const { radar, shield, door, helpDesk } = this.stack;
    const isConsumer = this.track === 'consumer';
    const activeHackers = this.getActiveHackerIds();

    let blockedScore = 0;
    for (const hId of activeHackers) {
      blockedScore += this.evaluateHackerProtection(hId);
    }
    const security =
      activeHackers.length === 0
        ? 100
        : Math.round((blockedScore / activeHackers.length) * 100);
    const defenseDetail =
      activeHackers.length === 0
        ? 'All attackers toggled OFF'
        : `${Math.floor(blockedScore)} of ${activeHackers.length} active threats stopped`;

    let friction;
    if (isConsumer) {
      // B2C Conversion drop-off: TS.43 & Cell IP keep conversion high; mandatory Passkey Only crashes new-user conversion!
      friction =
        shield === 'ts43'
          ? 5
          : shield === 'silent_ip'
            ? 9
            : shield === 'rcs'
              ? 15
              : shield === 'sms'
                ? 24
                : 42; // Passkey Only cliff on B2C signups
      if (radar === 'risk') friction += 1;
      else if (radar === 'insights') friction += 2;
      else if (radar === 'all') friction += 7;

      if (door === 'rcs_check') friction += 2;
      else if (door === 'ts43_step') friction += 1;
      else if (door === 'hard_lock') friction += 38;

      if (helpDesk) friction += 2;
      if (shield === 'silent_ip' && door === 'hard_lock') friction += 24;
    } else {
      friction =
        shield === 'ts43'
          ? 6
          : shield === 'passkeys'
            ? 9
            : shield === 'silent_ip'
              ? 14
              : shield === 'rcs'
                ? 25
                : 34;

      if (radar === 'risk') friction += 2;
      else if (radar === 'insights') friction += 3;
      else if (radar === 'all') friction += 9;

      if (door === 'rcs_check') friction += 3;
      else if (door === 'ts43_step') friction += 2;
      else if (door === 'hard_lock') friction += 42;

      if (helpDesk) friction += 3;
      if (shield === 'silent_ip' && door === 'hard_lock') friction += 30;
    }
    friction = Math.min(100, friction);
    const conversion = Math.max(0, 100 - friction);

    let frictionLabel;
    let frictionTone;
    if (isConsumer) {
      if (conversion <= 65) {
        frictionLabel = 'Low';
        frictionTone = 'danger';
      } else if (conversion < 82) {
        frictionLabel = 'Med';
        frictionTone = 'warn';
      } else {
        frictionLabel = 'High';
        frictionTone = 'ok';
      }
    } else {
      if (friction >= 62) {
        frictionLabel = 'High';
        frictionTone = 'danger';
      } else if (friction >= 25) {
        frictionLabel = 'Med';
        frictionTone = 'warn';
      } else {
        frictionLabel = 'Low';
        frictionTone = 'ok';
      }
    }

    // Relative per-event API & messaging cost (0-100 index, zero fake dollar amounts):
    // Passkeys = 0 per-login API cost; 2nd-Gate Carrier Signals stay lean because they run only on step-ups.
    let spend =
      shield === 'passkeys'
        ? 0
        : shield === 'sms'
          ? 18
          : shield === 'rcs'
            ? 24
            : shield === 'silent_ip'
              ? 32
              : 40;

    if (radar === 'risk') spend += 12;
    else if (radar === 'insights') spend += 18;
    else if (radar === 'all') spend += 74;

    if (door === 'sms_open') spend += 3;
    else if (door === 'rcs_check') spend += 5;
    else if (door === 'hard_lock') spend += 4;
    else if (door === 'ts43_step') spend += 8;

    if (helpDesk) spend += 3;

    // In Consumer mode, unstopped SMS Pumper bots visibly inflate messaging cost!
    if (isConsumer && activeHackers.includes('pumper') && this.evaluateHackerProtection('pumper') < 1) {
      spend += 22;
    }

    spend = Math.min(100, spend);
    let budgetLabel = 'Low';
    let budgetDetail = 'Free Passkeys (low API spend)';
    let budgetTone = 'ok';
    if (spend >= 76) {
      budgetLabel = 'High';
      budgetDetail = '1st-Gate signal tax on all logins';
      budgetTone = 'danger';
    } else if (spend >= 40) {
      budgetLabel = 'Med';
      budgetDetail = 'Moderate API / messaging volume';
      budgetTone = 'warn';
    } else if (spend >= 12) {
      budgetLabel = 'Low';
      budgetDetail = 'Lean scoped APIs';
      budgetTone = 'ok';
    }

    let verdict = 'BREACHING';
    let verdictTone = 'danger';
    if (activeHackers.length > 0 && security < 55) {
      verdict = 'BREACHING';
      verdictTone = 'danger';
    } else if (isConsumer && conversion <= 65) {
      verdict = 'GROWTH ROLLBACK';
      verdictTone = 'danger';
    } else if (!isConsumer && friction >= 62) {
      verdict = 'OPS ROLLBACK';
      verdictTone = 'warn';
    } else if (security === 100 && (isConsumer ? conversion >= 82 : friction < 25) && spend < 76) {
      verdict = 'OPTIMAL STACK';
      verdictTone = 'ok';
    } else if (security === 100) {
      verdict = '2ND GATE HOLDING';
      verdictTone = 'ok';
    } else {
      verdict = 'PARTIAL DEFENSE';
      verdictTone = 'warn';
    }

    const presets = this.getTrackConfig().presets;
    const activePreset =
      presets.find(
        (p) =>
          p.stack.radar === radar &&
          p.stack.shield === shield &&
          p.stack.door === door &&
          Boolean(p.stack.helpDesk) === Boolean(helpDesk)
      )?.id || null;

    return {
      track: this.track,
      running: this.running,
      mode: this.mode,
      attackTarget: this.attackTarget,
      mysteryRevealed: this.mysteryRevealed,
      activePreset,
      stack: { ...this.stack },
      enabledHackers: { ...this.enabledHackers },
      activeHackerCount: activeHackers.length,
      security,
      defenseDetail,
      experience: conversion,
      conversion,
      friction,
      metric2Pct: isConsumer ? conversion : friction,
      frictionLabel,
      frictionTone,
      spend,
      budgetLabel,
      budgetDetail,
      budgetTone,
      verdict,
      verdictTone,
      diagnostic: this.buildDiagnostic(activeHackers, security, friction, spend),
      totals: { ...this.totals }
    };
  }

  emitScore() {
    if (this.onScoreChange) this.onScoreChange(this.computeScores());
  }

  addPop(x, y, text, color) {
    if (this.pops.length > 6) this.pops.shift();
    this.pops.push({ x, y, text, color, life: 74 });
  }

  addGoodTick(x, y, kind = 'check') {
    if (this.goodTicks.length > 8) this.goodTicks.shift();
    this.goodTicks.push({ x, y, kind, life: 42 });
  }

  burst(x, y, color, n = 12) {
    if (this.reducedMotion) return;
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n;
      const spd = 1.3 + (i % 3) * 0.8;
      this.sparks.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, color, life: 24 });
    }
  }

  zapActor(actor, popText, color, beamFromX = null, beamFromY = null) {
    actor.state = 'zapped';
    actor.zapHold = 28;
    this.mysteryRevealed = true;
    if (beamFromX !== null) {
      this.beams.push({ x1: beamFromX, y1: beamFromY, x2: actor.x, y2: actor.y, color, life: 20 });
    }
    this.burst(actor.x, actor.y, color, 14);
    this.addPop(actor.x, actor.y - 38, popText, color);
    this.sfx.play('zap');
    this.recordOutcome(actor, true);
  }

  routeToSecondGate(actor, calloutText = null, calloutColor = PAL.amber) {
    actor.inStepUpLane = true;
    actor.targetY = 256 + (actor.x % 2 === 0 ? -5 : 5);
    if (calloutText && actor.hostile) {
      this.addPop(actor.x, actor.y - 36, calloutText, calloutColor);
    }
  }

  step() {
    if (!this.running) return;
    const { radar, shield, door, helpDesk } = this.stack;
    const fullSignals = radar === 'insights' || radar === 'all';
    const isConsumer = this.track === 'consumer';

    this.spawnTimer++;
    if (this.spawnTimer >= 122 && this.actors.length < 4) {
      this.spawnTimer = 0;
      const activeH = this.getActiveHackerIds();
      let nextId = this.spawnSeq % 2 === 0 ? 'user_cell' : 'user_wifi';
      if (activeH.length > 0 && this.spawnSeq % 3 !== 0) {
        nextId = activeH[this.spawnSeq % activeH.length];
      }
      this.actors.push(this.createActor(nextId, 38, false));
    }

    for (const a of this.actors) {
      if (a.state === 'zapped') {
        if (a.zapHold > 0) a.zapHold--;
        else a.life -= 0.045;
        continue;
      }
      if (a.state === 'vault') {
        a.life -= 0.08;
        continue;
      }
      if (a.state === 'bonk') {
        a.x -= a.vx * 0.95;
        a.life -= 0.025;
        continue;
      }

      a.x += this.reducedMotion ? a.vx * 0.75 : a.vx;
      a.y += (a.targetY - a.y) * 0.11;

      // 0. Early side-door duck into 2nd Gate (Workforce: Scattered Spider -> Help Desk; Consumer: Fake ID -> Recovery)
      if (!a.inStepUpLane && (a.id === 'spider' || a.id === 'fakeid') && a.x >= 165) {
        a.passedFrontSim = true;
        a.passedGate1 = true;
        this.routeToSecondGate(a, a.id === 'spider' ? 'Help Desk' : 'Recycled #', PAL.amber);
        continue;
      }

      // 1A. OPTIONAL 1ST-GATE CARRIER SIGNALS (ONLY active when radar === 'all', taxing 100% of routine logins!)
      if (!a.passedFrontSim && a.x >= 190 && !a.inStepUpLane) {
        a.passedFrontSim = true;
        if (radar === 'all') {
          if (a.id === 'sec' || a.id === 'coinbase') {
            this.zapActor(a, 'SIM Blocked', PAL.amber, 185, 120);
            continue;
          } else if (a.id === 'dprk' || a.id === 'pumper' || a.id === 'scamcall') {
            this.zapActor(a, a.id === 'dprk' ? 'KYC Flagged' : a.id === 'pumper' ? 'Bot Cut' : 'Call Flagged', PAL.amber, 185, 120);
            continue;
          } else if (!a.hostile) {
            this.addGoodTick(a.x, a.y - 34, 'coin');
          }
        }
      }

      // 1B. 1ST GATE: FRONT LOGIN / SIGNUP (x = 335)
      if (!a.passedGate1 && a.x >= 326 && !a.inStepUpLane) {
        a.passedGate1 = true;

        if (!a.hostile) {
          // In Consumer mode, Passkey Only bounces some new/un-enrolled shoppers back!
          if (isConsumer && shield === 'passkeys' && a.highValueGood) {
            a.state = 'bonk';
            this.burst(a.x, a.y, PAL.amber, 8);
            this.addGoodTick(a.x, a.y - 34, 'lockout');
            this.sfx.play('bonk');
            this.recordOutcome(a, true);
            continue;
          }
          if (a.id === 'user_wifi' && shield === 'silent_ip') {
            this.routeToSecondGate(a);
          } else if (a.highValueGood) {
            this.addGoodTick(a.x, a.y - 32, 'check');
            this.routeToSecondGate(a);
          } else {
            a.targetY = 116;
            this.addGoodTick(a.x, a.y - 32, 'check');
          }
          continue;
        }

        // Consumer SMS Pumper: killed at 1st Gate whenever no outbound OTP is sent!
        if (a.id === 'pumper') {
          if (shield === 'silent_ip' || shield === 'ts43' || shield === 'passkeys') {
            this.zapActor(a, 'No OTP to Pump', PAL.green, 335, a.y);
          } else {
            this.routeToSecondGate(a, 'Pumps OTP $$$', PAL.red);
          }
          continue;
        }

        // DPRK Worker: HR hired them, so they sail past Gate 1 (even Passkeys!) into enrollment/2nd Gate
        if (a.id === 'dprk') {
          this.routeToSecondGate(a, shield === 'passkeys' ? 'Hired + Passkey' : 'Fake Hire', PAL.amber);
          continue;
        }

        // Bank Scam Call: victim is coached live into high-risk payout/step-up
        if (a.id === 'scamcall') {
          this.routeToSecondGate(a, 'Coached Call', PAL.amber);
          continue;
        }

        // SIM Swap / eSIM takeovers
        if (a.id === 'sec' || a.id === 'coinbase') {
          this.routeToSecondGate(a, shield === 'passkeys' ? 'Tries Reset' : 'To Step-Up', PAL.amber);
          continue;
        }

        // Phishing / Deepfake (Twilio, Retool, Brand Smisher)
        if (a.id === 'twilio' || a.id === 'retool' || a.id === 'smisher') {
          if (shield === 'passkeys' || shield === 'ts43') {
            if (door === 'sms_open' || a.x % 2 === 0) {
              this.routeToSecondGate(a, 'Tries Reset', PAL.amber);
            } else {
              this.zapActor(a, shield === 'passkeys' ? 'Passkey Stop' : 'TS.43 Stop', PAL.green, 335, a.y);
            }
            continue;
          }
          if (shield === 'silent_ip') {
            this.routeToSecondGate(a, 'Wi-Fi Step-Up', PAL.amber);
            continue;
          }
          if (shield === 'rcs' && (a.id === 'twilio' || a.id === 'smisher') && this.spawnSeq % 2 === 0) {
            this.zapActor(a, 'RCS Blocked', PAL.green, 335, a.y);
            continue;
          }
          this.routeToSecondGate(a, 'To Step-Up', PAL.red);
          continue;
        }
      }

      // 2A. 2ND GATE (CHECKPOINT A, x = 575): CARRIER SIGNALS RADAR!
      if (a.inStepUpLane && !a.passedStepSim && a.x >= 566) {
        a.passedStepSim = true;
        if (radar !== 'off' && (a.id === 'sec' || a.id === 'coinbase')) {
          this.zapActor(a, a.id === 'coinbase' ? 'eSIM Filtered' : 'SIM Filtered', PAL.green, 575, 268);
          continue;
        }
        if (fullSignals) {
          if (a.id === 'dprk') {
            this.zapActor(a, 'KYC / Loc Flag', PAL.green, 575, 268);
            continue;
          }
          if (a.id === 'retool' || a.id === 'scamcall') {
            this.zapActor(a, 'Live Call Alert', PAL.green, 575, 268);
            continue;
          }
          if (a.id === 'pumper') {
            this.zapActor(a, 'VoIP / Bot Cut', PAL.green, 575, 268);
            continue;
          }
        }
      }

      // 2B. 2ND GATE (CHECKPOINT B, x = 740): API STEP-UP + RECOVERY POLICY!
      if (a.inStepUpLane && !a.passedStepAuth && a.x >= 732) {
        a.passedStepAuth = true;

        if (!a.hostile) {
          if (door === 'hard_lock') {
            a.state = 'bonk';
            this.burst(a.x, a.y, PAL.amber, 10);
            this.addGoodTick(a.x, a.y - 34, 'lockout');
            this.sfx.play('bonk');
            this.recordOutcome(a, true);
            continue;
          } else {
            this.addGoodTick(a.x, a.y - 30, 'check');
          }
        } else {
          if (door === 'hard_lock') {
            this.zapActor(a, 'Blocked', PAL.cyan, 740, a.y);
            continue;
          }
          if (a.id === 'sec' || a.id === 'coinbase') {
            this.addPop(a.x, a.y - 36, 'No SIM Check', PAL.red);
          } else if (a.id === 'dprk') {
            this.addPop(a.x, a.y - 36, 'Need Full Signals', PAL.red);
          } else if (a.id === 'scamcall') {
            this.addPop(a.x, a.y - 36, 'Need Scam Signal', PAL.red);
          } else if (a.id === 'pumper') {
            this.addPop(a.x, a.y - 36, 'OTP Pumped', PAL.red);
          } else if (a.id === 'spider') {
            if (helpDesk) {
              this.zapActor(a, 'Mgr Blocked', PAL.green, 740, a.y);
              continue;
            } else {
              this.addPop(a.x, a.y - 36, 'Lost Phone Lie', PAL.red);
            }
          } else if (a.id === 'fakeid') {
            if (helpDesk) {
              this.zapActor(a, 'KYC + ID Stop', PAL.green, 740, a.y);
              continue;
            } else {
              this.addPop(a.x, a.y - 36, 'Open SMS Reset', PAL.red);
            }
          } else if (a.id === 'twilio' || a.id === 'retool' || a.id === 'smisher') {
            if (door === 'ts43_step') {
              this.zapActor(a, 'TS.43 Blocked', PAL.green, 740, a.y);
              continue;
            } else if (door === 'rcs_check' && (a.id === 'twilio' || a.id === 'smisher')) {
              this.zapActor(a, 'RCS Blocked', PAL.green, 740, a.y);
              continue;
            } else {
              this.addPop(a.x, a.y - 36, 'Bypassed', PAL.red);
            }
          }
        }
      }

      if (a.inStepUpLane && a.x >= 820) {
        a.targetY = 140;
      }

      // 3. VAULT (x >= 905)
      if (a.x >= 905) {
        a.state = 'vault';
        if (a.hostile) {
          this.vaultFlash = -24;
          if (!this.reducedMotion) this.shake = 6;
          this.burst(940, 140, PAL.red, 16);
          this.sfx.play('breach');
          this.recordOutcome(a, false);
        } else {
          this.vaultFlash = 12;
          this.burst(940, 140, PAL.green, 7);
          this.sfx.play('ok');
          this.recordOutcome(a, false);
        }
      }
    }

    this.actors = this.actors.filter((a) => a.life > 0 && a.x > -20);
  }

  drawPillText(text, x, y, fg, bg = 'rgba(5, 11, 16, 0.96)', borderCol = null, font = '700 16px "JetBrains Mono", monospace') {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = font;
    ctx.textAlign = 'center';
    const w = Math.ceil(ctx.measureText(text).width) + 20;
    const rx = Math.round(x - w / 2);
    const ry = Math.round(y - 18);
    ctx.fillStyle = bg;
    ctx.fillRect(rx, ry, w, 26);
    if (borderCol) {
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 1.8;
      ctx.strokeRect(rx, ry, w, 26);
    }
    ctx.fillStyle = fg;
    ctx.fillText(text, x, y + 1);
    ctx.restore();
  }

  drawCrispLabel(text, x, y, fillCol, font) {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(6, 11, 18, 0.92)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = fillCol;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  drawChevron(x, y, dx, dy, col) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(dy, dx));
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-6, -7);
    ctx.lineTo(4, 0);
    ctx.lineTo(-6, 7);
    ctx.lineTo(-1, 7);
    ctx.lineTo(9, 0);
    ctx.lineTo(-1, -7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawStage() {
    const ctx = this.ctx;
    const cfg = this.getTrackConfig();

    ctx.fillStyle = PAL.bg;
    ctx.fillRect(0, 0, this.w, this.h);

    ctx.fillStyle = PAL.floor;
    ctx.fillRect(20, 14, 1040, 332);

    ctx.fillStyle = PAL.laneExpress;
    ctx.fillRect(34, 68, 872, 106);

    ctx.fillStyle = PAL.ramp;
    ctx.beginPath();
    ctx.moveTo(155, 174); ctx.lineTo(235, 174); ctx.lineTo(305, 220); ctx.lineTo(225, 220);
    ctx.closePath(); ctx.fill();

    ctx.beginPath();
    ctx.moveTo(342, 174); ctx.lineTo(428, 174); ctx.lineTo(498, 220); ctx.lineTo(412, 220);
    ctx.closePath(); ctx.fill();

    ctx.beginPath();
    ctx.moveTo(790, 220); ctx.lineTo(862, 220); ctx.lineTo(904, 174); ctx.lineTo(834, 174);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = PAL.laneStepUp;
    ctx.fillRect(225, 218, 640, 102);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(225, 218, 640, 102);

    // Whisper-quiet directional lane guides (recede completely behind characters & gates)
    const faintArrow = 'rgba(148, 163, 184, 0.11)';
    for (let cx = 465; cx <= 835; cx += 115) {
      this.drawChevron(cx, 118, 1, 0, faintArrow);
    }
    this.drawChevron(228, 198, 1.3, 0.9, faintArrow);
    this.drawChevron(415, 196, 1.3, 0.9, faintArrow);
    this.drawChevron(505, 270, 1, 0, faintArrow);
    this.drawChevron(660, 270, 1, 0, faintArrow);
    this.drawChevron(854, 198, 1.2, -0.9, faintArrow);

    const wall = (x, y, bw, bh) => {
      ctx.fillStyle = PAL.wall;
      ctx.fillRect(x, y, bw, bh);
      ctx.fillStyle = PAL.wallTop;
      ctx.fillRect(x, y, bw, Math.min(4, bh));
    };
    wall(20, 10, 1040, 10);
    wall(20, 344, 1040, 10);
    wall(20, 10, 12, 344);
    wall(1048, 10, 12, 344);
    wall(242, 176, 94, 18);
    wall(494, 176, 300, 18);

    // Subtle blueprint hint ONLY for the early side-ramp; zero noisy corridor banners
    ctx.save();
    ctx.font = '600 13.5px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#526580';
    ctx.fillText(cfg.rampLabel, 134, 206);
    ctx.restore();

    if (this.getActiveHackerIds().length === 0) {
      this.drawPillText(
        'ALL ATTACKERS OFF (Open Threats below to toggle ON)',
        540,
        120,
        PAL.amber,
        'rgba(8, 16, 24, 0.94)',
        PAL.amber
      );
    }
  }

  drawRadarDish(cx, cy, radius, col, sweep, label, labelY, doubleRing = false) {
    const ctx = this.ctx;
    ctx.save();
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius);
    grad.addColorStop(0, col === PAL.amber ? 'rgba(255, 210, 87, 0.38)' : col === PAL.cyan ? 'rgba(56, 189, 248, 0.38)' : 'rgba(52, 211, 153, 0.38)');
    grad.addColorStop(1, 'rgba(46, 232, 158, 0.01)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, Math.PI - 0.48 + sweep, Math.PI + 0.48 + sweep);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    if (doubleRing) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = '#142b38';
    ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx - Math.cos(sweep) * 5, cy - Math.sin(sweep) * 5, 3.8, 0, Math.PI * 2); ctx.fill();

    this.drawCrispLabel(label, cx, labelY, col, '700 17.5px "JetBrains Mono", monospace');
    ctx.restore();
  }

  drawGates() {
    const ctx = this.ctx;
    const sweep = this.reducedMotion ? 0.2 : Math.sin(this.frame * 0.035) * 0.45;
    const isConsumer = this.track === 'consumer';

    if (!this.mysteryRevealed) {
      [
        { gx: 335, y1: 68, y2: 174, ly: 57 },
        { gx: 575, y1: 218, y2: 320, ly: 210 },
        { gx: 740, y1: 218, y2: 320, ly: 210 }
      ].forEach(({ gx, y1, y2, ly }) => {
        ctx.save();
        ctx.strokeStyle = PAL.purple;
        ctx.lineWidth = 4;
        ctx.setLineDash([7, 7]);
        ctx.beginPath(); ctx.moveTo(gx, y1); ctx.lineTo(gx, y2); ctx.stroke();
        this.drawCrispLabel('???', gx, ly, PAL.purple, '700 17.5px "JetBrains Mono", monospace');
        ctx.restore();
      });
      return;
    }

    const { radar, shield, door, helpDesk } = this.stack;

    // Subtle glowing focus zone around the gate currently selected in the control deck
    if (this.mode === 'defend' && this.focusSlot) {
      ctx.save();
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.42)';
      ctx.fillStyle = 'rgba(34, 211, 238, 0.06)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      if (this.focusSlot === 'shield') {
        ctx.beginPath(); ctx.roundRect(286, 32, 98, 150, 10); ctx.fill(); ctx.stroke();
      } else if (this.focusSlot === 'radar') {
        if (radar === 'all') {
          ctx.beginPath(); ctx.roundRect(102, 32, 156, 142, 10); ctx.fill(); ctx.stroke();
        } else {
          ctx.beginPath(); ctx.roundRect(470, 188, 184, 138, 10); ctx.fill(); ctx.stroke();
        }
      } else if (this.focusSlot === 'door') {
        ctx.beginPath(); ctx.roundRect(688, 188, 136, 138, 10); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    // 1ST GATE: FRONT LOGIN / SIGNUP (x = 335)
    let col = PAL.red; let beams = 1; let dash = true; let name = 'SMS OTP';
    if (shield === 'passkeys') { col = isConsumer ? PAL.amber : PAL.cyan; beams = 3; dash = false; name = isConsumer ? 'PASSKEY ONLY' : 'PASSKEYS'; }
    else if (shield === 'ts43') { col = PAL.green; beams = 3; dash = false; name = 'SILENT ADV.'; }
    else if (shield === 'silent_ip') { col = PAL.amber; beams = 2; dash = true; name = 'SILENT CELL'; }
    else if (shield === 'rcs') { col = PAL.amber; beams = 2; dash = true; name = 'RCS OTP'; }

    ctx.fillStyle = PAL.wallTop;
    ctx.fillRect(321, 63, 28, 7);
    ctx.fillRect(321, 172, 28, 7);

    ctx.save();
    ctx.shadowColor = col;
    ctx.shadowBlur = dash ? 4 : 12;
    ctx.strokeStyle = col;
    ctx.lineWidth = beams === 3 ? 3.4 : 2.5;
    if (dash) ctx.setLineDash([7, 5]);
    (beams === 3 ? [-7, 0, 7] : beams === 2 ? [-4, 4] : [0]).forEach((dx) => {
      ctx.beginPath(); ctx.moveTo(335 + dx, 70); ctx.lineTo(335 + dx, 172); ctx.stroke();
    });
    ctx.restore();

    this.drawCrispLabel(name, 335, 57, col, '700 18px "JetBrains Mono", monospace');

    // 2A: CARRIER SIGNALS RADAR
    if (radar === 'all') {
      this.drawRadarDish(180, 120, 100, PAL.amber, sweep, 'SIGNALS (HIGH COST)', 57, true);
      this.drawCrispLabel('SIGNALS AT 1ST GATE', 542, 210, '#cbd5e1', '700 16.5px "JetBrains Mono", monospace');
    } else if (radar === 'insights') {
      this.drawRadarDish(575, 266, 114, PAL.green, sweep, 'FULL SIGNALS', 210, true);
    } else if (radar === 'risk') {
      this.drawRadarDish(575, 266, 105, PAL.amber, sweep, 'SIM SWAP ONLY', 210, false);
    } else {
      ctx.fillStyle = '#15232d';
      ctx.beginPath(); ctx.arc(575, 266, 12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#476275'; ctx.lineWidth = 2; ctx.stroke();
      this.drawCrispLabel('SIGNALS: OFF', 550, 210, PAL.red, '700 17.5px "JetBrains Mono", monospace');
    }

    // 2B: API STEP-UP + RECOVERY POLICY (x = 740)
    ctx.save();
    const policyTag = isConsumer ? 'KYC' : 'MGR';
    let dCol = PAL.red; let dName = helpDesk ? `SMS + ${policyTag}` : 'SMS';
    if (door === 'ts43_step') {
      dCol = PAL.green;
      dName = helpDesk ? `TS.43 + ${policyTag}` : 'SILENT ADV.';
    } else if (door === 'hard_lock') {
      dCol = PAL.cyan;
      dName = 'HARD BLOCK';
    } else if (door === 'rcs_check') {
      dCol = PAL.amber;
      dName = helpDesk ? `RCS + ${policyTag}` : 'RCS';
    }

    if (door === 'ts43_step' || door === 'hard_lock') {
      ctx.fillStyle = PAL.wallTop;
      ctx.fillRect(727, 214, 26, 6);
      ctx.fillRect(727, 318, 26, 6);
      ctx.shadowColor = dCol;
      ctx.shadowBlur = 10;
      ctx.strokeStyle = dCol;
      ctx.lineWidth = 3.2;
      const offsets = helpDesk ? [-6, 0, 6] : [-4, 4];
      offsets.forEach((dx) => {
        ctx.beginPath(); ctx.moveTo(740 + dx, 220); ctx.lineTo(740 + dx, 318); ctx.stroke();
      });
    } else {
      ctx.strokeStyle = dCol;
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(740, 220); ctx.lineTo(740, 318); ctx.stroke();
    }
    ctx.restore();

    this.drawCrispLabel(dName, 760, 210, dCol, '700 17.5px "JetBrains Mono", monospace');
  }

  drawVault() {
    const ctx = this.ctx;
    const cx = 960; const cy = 140;
    const col = this.vaultFlash < 0 ? PAL.red : this.vaultFlash > 0 ? PAL.green : PAL.cyan;
    if (this.vaultFlash > 0) this.vaultFlash--;
    if (this.vaultFlash < 0) this.vaultFlash++;

    const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 78);
    g.addColorStop(
      0,
      this.vaultFlash < 0
        ? 'rgba(255, 77, 106, 0.46)'
        : this.vaultFlash > 0
          ? 'rgba(46, 232, 158, 0.36)'
          : 'rgba(75, 224, 255, 0.25)'
    );
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - 78, cy - 78, 156, 156);

    ctx.fillStyle = '#132a3a';
    ctx.fillRect(cx - 44, cy - 50, 88, 100);
    ctx.strokeStyle = col;
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 44, cy - 50, 88, 100);

    ctx.strokeStyle = PAL.white;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 21, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI / 2) * i + (this.running && !this.reducedMotion ? this.frame * 0.01 : 0);
      ctx.beginPath();
      ctx.moveTo(cx, cy - 6);
      ctx.lineTo(cx + Math.cos(a) * 17, cy - 6 + Math.sin(a) * 17);
      ctx.stroke();
    }
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 5, 0, Math.PI * 2); ctx.fill();

    this.drawCrispLabel('VAULT', cx, cy + 38, PAL.white, '700 18px "JetBrains Mono", monospace');

    if (this.vaultBanner && this.vaultBanner.life > 0) {
      this.drawPillText(
        this.vaultBanner.text,
        cx - 18,
        cy - 64,
        this.vaultBanner.color,
        'rgba(5, 11, 16, 0.96)',
        this.vaultBanner.color,
        '700 12.5px "JetBrains Mono", monospace'
      );
      this.vaultBanner.life--;
    }
  }

  drawCharacters() {
    const ctx = this.ctx;
    for (const a of this.actors) {
      if (a.x < 10 || a.x > 985) continue;
      const x = Math.round(a.x);
      const y = Math.round(a.y);
      const walking = this.running && !this.reducedMotion && a.state === 'walk';
      const step = walking ? Math.sin(this.frame * 0.19 + x * 0.05) * 3.5 : 0;
      const bob = walking ? Math.abs(Math.sin(this.frame * 0.19 + x * 0.05)) * -2.5 : 0;

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, a.life));

      // Scale characters ~1.16x larger so Good Users & Attackers own visual priority on the dark board
      ctx.translate(x, y);
      ctx.scale(1.16, 1.16);
      ctx.translate(-x, -y);

      if (a.state === 'zapped') {
        ctx.strokeStyle = PAL.cyan;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(x, y - 4, 26, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!a.hostile) {
        // TEXT-FREE GOOD USERS (100% VISUAL, MIXED FEMALE & MALE PERSONAS, HIGH CONTRAST)
        const p = a.persona || GOOD_USER_VARIANTS[0];

        ctx.fillStyle = 'rgba(52, 211, 153, 0.32)';
        ctx.beginPath(); ctx.ellipse(x, y + 17, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.ellipse(x, y + 17, 19, 6.4, 0, 0, Math.PI * 2); ctx.stroke();

        ctx.fillStyle = '#0c261d';
        ctx.fillRect(x - 8 + step, y + 9, 6, 8);
        ctx.fillRect(x + 2 - step, y + 9, 6, 8);

        // Back hair layer (behind head & shoulders for female hairstyles)
        if (p.hairStyle === 'long') {
          ctx.fillStyle = p.hair;
          ctx.beginPath();
          ctx.roundRect(x - 13, y - 22 + bob, 14.5, 22, 6);
          ctx.fill();
        } else if (p.hairStyle === 'bob') {
          ctx.fillStyle = p.hair;
          ctx.beginPath();
          ctx.roundRect(x - 12, y - 22 + bob, 14, 15.5, 6);
          ctx.fill();
        } else if (p.hairStyle === 'ponytail') {
          ctx.fillStyle = p.hair;
          ctx.beginPath();
          ctx.ellipse(x - 12.2, y - 16 + bob, 5.4, 3.2, -0.45, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.ellipse(x - 15.2, y - 11.8 + bob, 3.3, 5.2, 0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = p.tie || PAL.amber;
          ctx.beginPath();
          ctx.arc(x - 8.8, y - 18.2 + bob, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = PAL.green;
        ctx.beginPath();
        ctx.roundRect(x - 11, y - 7 + bob, 22, 18, 5);
        ctx.fill();

        ctx.fillStyle = PAL.white;
        ctx.beginPath(); ctx.arc(x, y + 2 + bob, 6.4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = PAL.greenDark;
        ctx.lineWidth = 2.3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 3, y + 2 + bob);
        ctx.lineTo(x - 0.8, y + 4.4 + bob);
        ctx.lineTo(x + 3.4, y - 0.6 + bob);
        ctx.stroke();

        // Head & smiling face
        ctx.fillStyle = p.skin;
        ctx.beginPath(); ctx.arc(x, y - 14 + bob, 8.8, 0, Math.PI * 2); ctx.fill();

        // Front/top hair crown layer
        ctx.fillStyle = p.hair;
        if (p.hairStyle === 'long' || p.hairStyle === 'bob') {
          ctx.beginPath();
          ctx.arc(x - 0.5, y - 15.2 + bob, 9.2, Math.PI * 0.92, Math.PI * 2.02);
          ctx.fill();
          ctx.fillRect(x - 9.5, y - 16 + bob, 4.5, 9);
        } else if (p.hairStyle === 'ponytail') {
          ctx.beginPath();
          ctx.arc(x - 0.4, y - 15.4 + bob, 9.1, Math.PI * 0.96, Math.PI * 2.02);
          ctx.fill();
        } else if (p.hairStyle === 'short') {
          ctx.beginPath();
          ctx.arc(x - 0.4, y - 16.4 + bob, 8.8, Math.PI * 1.04, Math.PI * 1.98);
          ctx.fill();
        } else if (p.hairStyle === 'curly') {
          ctx.beginPath();
          ctx.arc(x - 4.8, y - 21.6 + bob, 4.1, 0, Math.PI * 2);
          ctx.arc(x, y - 22.8 + bob, 4.5, 0, Math.PI * 2);
          ctx.arc(x + 4.8, y - 21.4 + bob, 3.8, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.hairStyle === 'spiky') {
          ctx.beginPath();
          ctx.moveTo(x - 8.5, y - 18 + bob);
          ctx.lineTo(x - 6, y - 24.5 + bob);
          ctx.lineTo(x - 2, y - 21 + bob);
          ctx.lineTo(x + 1, y - 25.5 + bob);
          ctx.lineTo(x + 4.5, y - 21 + bob);
          ctx.lineTo(x + 8, y - 23.5 + bob);
          ctx.lineTo(x + 8.5, y - 17.5 + bob);
          ctx.closePath();
          ctx.fill();
        }

        ctx.fillStyle = '#0d222e';
        ctx.fillRect(x + 1, y - 16.2 + bob, 2.3, 2.3);
        ctx.fillRect(x + 5, y - 16.2 + bob, 2.3, 2.3);
        ctx.strokeStyle = '#0d222e';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x + 3.8, y - 12.1 + bob, 2.5, 0.15, Math.PI - 0.15); ctx.stroke();

        if (a.id === 'user_wifi') {
          ctx.strokeStyle = PAL.cyan;
          ctx.lineWidth = 2.3;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.arc(x, y - 26.5 + bob, 6, Math.PI * 1.22, Math.PI * 1.78); ctx.stroke();
          ctx.beginPath(); ctx.arc(x, y - 26.5 + bob, 11, Math.PI * 1.22, Math.PI * 1.78); ctx.stroke();
          ctx.fillStyle = PAL.cyan;
          ctx.beginPath(); ctx.arc(x, y - 26.5 + bob, 2, 0, Math.PI * 2); ctx.fill();
        }

        if (a.highValueGood) {
          ctx.fillStyle = PAL.amber;
          ctx.fillRect(x + 11, y - 4 + bob, 10, 8);
          ctx.strokeStyle = '#4a3000';
          ctx.lineWidth = 1.3;
          ctx.strokeRect(x + 11, y - 4 + bob, 10, 8);
          ctx.beginPath();
          ctx.arc(x + 16, y - 4 + bob, 2.5, Math.PI, 0);
          ctx.stroke();
        } else if (a.id !== 'user_wifi') {
          ctx.fillStyle = '#07291c';
          ctx.fillRect(x + 12, y - 6 + bob, 7, 11);
          ctx.strokeStyle = PAL.white;
          ctx.lineWidth = 1.4;
          ctx.strokeRect(x + 12, y - 6 + bob, 7, 11);
        }

        ctx.restore();
        continue;
      }

      // STYLIZED GENDER-NEUTRAL ARCADE VILLAIN CARICATURES (HIGH-CONTRAST CRIMSON RING)
      ctx.fillStyle = 'rgba(255, 64, 98, 0.34)';
      ctx.beginPath(); ctx.ellipse(x, y + 17, 19, 6.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ff5270';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(x, y + 17, 18.5, 6, 0, 0, Math.PI * 2); ctx.stroke();

      ctx.fillStyle = '#0b131a';
      ctx.fillRect(x - 8 + step, y + 9, 6, 8);
      ctx.fillRect(x + 2 - step, y + 9, 6, 8);

      if (a.id === 'sec') {
        // SEC SIM Swap: hooded cyber-bandit silhouette with crimson mask + gold SIM chip
        ctx.fillStyle = '#36131c';
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = PAL.red;
        ctx.fillRect(x - 11, y - 7 + bob, 22, 4);
        ctx.fillStyle = '#141926';
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = PAL.red;
        ctx.fillRect(x - 6, y - 17.2 + bob, 14, 4.8);
        ctx.fillStyle = PAL.white;
        ctx.fillRect(x - 2, y - 16 + bob, 2.6, 2.4);
        ctx.fillRect(x + 4, y - 16 + bob, 2.6, 2.4);
        ctx.fillStyle = PAL.amber;
        ctx.fillRect(x + 11, y - 12 + bob, 11, 14);
        ctx.fillStyle = '#5c3c00';
        ctx.fillRect(x + 13, y - 7 + bob, 7, 6);
      } else if (a.id === 'twilio' || a.id === 'smisher') {
        // Purple hooded phantom
        ctx.fillStyle = '#40185c';
        ctx.fillRect(x - 11, y - 6 + bob, 22, 16);
        ctx.fillStyle = '#b44cff';
        ctx.beginPath(); ctx.arc(x, y - 15 + bob, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(x - 10, y - 9 + bob, 4, 5);
        ctx.fillRect(x - 3, y - 8 + bob, 4, 5);
        ctx.fillRect(x + 4, y - 9 + bob, 4, 5);
        ctx.fillStyle = PAL.amber;
        ctx.fillRect(x - 3, y - 17 + bob, 3, 3);
        ctx.fillRect(x + 4, y - 17 + bob, 3, 3);
      } else if (a.id === 'spider') {
        // Scattered Spider: crimson hooded spider-masked operator + amber headset
        ctx.fillStyle = '#7c211b';
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = '#1b0b0d';
        ctx.beginPath(); ctx.arc(x, y + 1 + bob, 4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = PAL.amber;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x - 6, y - 1 + bob); ctx.lineTo(x + 6, y + 3 + bob);
        ctx.moveTo(x - 6, y + 3 + bob); ctx.lineTo(x + 6, y - 1 + bob);
        ctx.stroke();
        // Hood + shadowed spider mask with glowing eyes
        ctx.fillStyle = '#8f241c';
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#130c12';
        ctx.beginPath(); ctx.arc(x + 1, y - 14.2 + bob, 7.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = PAL.amber;
        ctx.fillRect(x - 2, y - 16.8 + bob, 2.5, 2.2);
        ctx.fillRect(x + 3.5, y - 16.8 + bob, 2.5, 2.2);
        ctx.fillRect(x + 1, y - 14.2 + bob, 2, 1.8);
        // Headset arc + mic boom
        ctx.strokeStyle = PAL.amber;
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(x, y - 16 + bob, 10.2, Math.PI, Math.PI * 1.9); ctx.stroke();
        ctx.fillStyle = PAL.amber;
        ctx.fillRect(x + 4, y - 11.5 + bob, 8, 2.5);
      } else if (a.id === 'dprk') {
        // DPRK Worker: hooded cyber-operative with glowing cyan visor + laptop
        ctx.fillStyle = '#1b2b3b';
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = PAL.red;
        ctx.fillRect(x - 11, y - 7 + bob, 22, 3.5);
        ctx.fillStyle = '#101824';
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#334e6b';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.6, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke();
        ctx.fillStyle = PAL.cyan;
        ctx.fillRect(x - 3, y - 16.5 + bob, 11.5, 3.8);
        // Glowing laptop-farm screen held in front
        ctx.fillStyle = '#0d1b26';
        ctx.fillRect(x + 10, y - 9 + bob, 12, 10);
        ctx.strokeStyle = PAL.cyan;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(x + 10, y - 9 + bob, 12, 10);
      } else if (a.id === 'retool') {
        // Synth waveform TV-head robot
        ctx.fillStyle = '#4f1329';
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = '#203344';
        ctx.fillRect(x - 9, y - 23 + bob, 18, 15);
        ctx.strokeStyle = '#ff427b';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 9, y - 23 + bob, 18, 15);
        const eq = walking ? Math.abs(Math.sin(this.frame * 0.25)) * 5 : 3;
        ctx.fillStyle = PAL.cyan;
        ctx.fillRect(x - 5, y - 16 + bob, 10, 2 + eq * 0.5);
      } else if (a.id === 'pumper') {
        // SMS Pumper Bot: amber/crimson metallic bot with antenna + envelope
        ctx.fillStyle = '#5c2b10';
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = '#2b1e16';
        ctx.fillRect(x - 9, y - 22 + bob, 18, 14);
        ctx.strokeStyle = PAL.amber;
        ctx.lineWidth = 1.8;
        ctx.strokeRect(x - 9, y - 22 + bob, 18, 14);
        ctx.fillStyle = PAL.red;
        ctx.fillRect(x - 5, y - 17 + bob, 4, 4);
        ctx.fillRect(x + 2, y - 17 + bob, 4, 4);
        ctx.strokeStyle = PAL.amber;
        ctx.beginPath(); ctx.moveTo(x, y - 22 + bob); ctx.lineTo(x, y - 27 + bob); ctx.stroke();
        ctx.fillStyle = PAL.amber;
        ctx.beginPath(); ctx.arc(x, y - 28 + bob, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = PAL.white;
        ctx.fillRect(x + 11, y - 7 + bob, 11, 8);
      } else if (a.id === 'scamcall') {
        // Bank Scam Caller: hooded shadowed phantom with glowing amber eyes + red handset
        ctx.fillStyle = '#5c1428';
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = '#2c0b18';
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = PAL.red;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.6, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke();
        ctx.fillStyle = PAL.amber;
        ctx.fillRect(x - 2, y - 16.5 + bob, 3, 2.6);
        ctx.fillRect(x + 3.5, y - 16.5 + bob, 3, 2.6);
        ctx.fillStyle = PAL.red;
        ctx.fillRect(x + 8, y - 19 + bob, 5, 13);
        ctx.strokeStyle = PAL.amber;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(x + 14, y - 14 + bob, 5, -0.8, 0.8); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + 14, y - 14 + bob, 9, -0.8, 0.8); ctx.stroke();
      } else if (a.id === 'fakeid') {
        // Fake ID / Recycled: stylized split slate/cyan cyber-mask + forged white ID card
        ctx.fillStyle = '#1b3145';
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = '#27384d';
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = PAL.cyan;
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9, -Math.PI / 2, Math.PI / 2); ctx.fill();
        ctx.fillStyle = '#0a121d';
        ctx.fillRect(x - 4.5, y - 16.5 + bob, 3, 2.5);
        ctx.fillRect(x + 2, y - 16.5 + bob, 3, 2.5);
        ctx.fillStyle = PAL.white;
        ctx.fillRect(x + 10, y - 10 + bob, 12, 10);
        ctx.fillStyle = PAL.red;
        ctx.fillRect(x + 12, y - 8 + bob, 4, 4);
      } else {
        // Coinbase eSIM: shadowed stealth cowl + glowing crimson racing visor + QR code tile
        ctx.fillStyle = '#823110';
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = PAL.amber;
        ctx.fillRect(x - 11, y - 2 + bob, 22, 3);
        ctx.fillStyle = '#171c28';
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = PAL.red;
        ctx.fillRect(x - 5, y - 17.5 + bob, 14, 4.2);
        ctx.fillStyle = PAL.amber;
        ctx.fillRect(x + 3, y - 16.5 + bob, 4, 2);
        ctx.fillStyle = PAL.white;
        ctx.fillRect(x + 11, y - 10 + bob, 11, 11);
        ctx.fillStyle = '#090e14';
        ctx.fillRect(x + 13, y - 8 + bob, 3, 3);
        ctx.fillRect(x + 17, y - 4 + bob, 3, 3);
      }

      // Crisp 17px 2-LINE VERTICAL NAMEPLATE (high legibility on phones & desktop)
      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      const w1 = ctx.measureText(a.meta.line1).width;
      const w2 = ctx.measureText(a.meta.line2).width;
      const pillW = Math.max(w1, w2) + 20;
      const px = Math.round(x - pillW / 2);
      ctx.fillStyle = 'rgba(4, 9, 15, 0.96)';
      ctx.fillRect(px, y + 16, Math.round(pillW), 39);
      ctx.strokeStyle = 'rgba(255, 77, 106, 0.85)';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(px, y + 16, Math.round(pillW), 39);
      ctx.fillStyle = '#ffadb9';
      ctx.fillText(a.meta.line1, x, y + 33);
      ctx.fillStyle = PAL.white;
      ctx.fillText(a.meta.line2, x, y + 50);

      ctx.restore();
    }
  }

  drawVfx() {
    const ctx = this.ctx;

    this.beams = this.beams.filter((b) => b.life > 0);
    for (const b of this.beams) {
      ctx.save(); ctx.globalAlpha = Math.min(1, b.life / 10);
      ctx.strokeStyle = b.color; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
      ctx.strokeStyle = PAL.white; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
      ctx.restore();
      b.life--;
    }

    this.sparks = this.sparks.filter((s) => s.life > 0);
    for (const s of this.sparks) {
      ctx.fillStyle = s.color;
      ctx.fillRect(Math.round(s.x), Math.round(s.y), 4, 4);
      s.x += s.vx; s.y += s.vy; s.life--;
    }

    this.goodTicks = this.goodTicks.filter((g) => g.life > 0);
    for (const g of this.goodTicks) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, g.life / 16);
      if (g.kind === 'check') {
        ctx.fillStyle = PAL.green;
        ctx.beginPath(); ctx.arc(g.x, g.y, 9.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#041a10';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(g.x - 4, g.y);
        ctx.lineTo(g.x - 1, g.y + 3.2);
        ctx.lineTo(g.x + 4.5, g.y - 3);
        ctx.stroke();
      } else if (g.kind === 'coin') {
        ctx.fillStyle = PAL.amber;
        ctx.beginPath(); ctx.arc(g.x, g.y, 10.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3b2500';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = '#291900';
        ctx.font = '700 12.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('$', g.x, g.y + 4.5);
      } else if (g.kind === 'lockout') {
        ctx.fillStyle = PAL.red;
        ctx.beginPath(); ctx.arc(g.x, g.y, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = PAL.white;
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(g.x - 4.5, g.y - 4.5); ctx.lineTo(g.x + 4.5, g.y + 4.5);
        ctx.moveTo(g.x + 4.5, g.y - 4.5); ctx.lineTo(g.x - 4.5, g.y + 4.5);
        ctx.stroke();
      }
      ctx.restore();
      if (!this.reducedMotion) g.y -= 0.24;
      g.life--;
    }

    this.pops = this.pops.filter((p) => p.life > 0);
    for (const p of this.pops) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 20);
      this.drawPillText(p.text, p.x, p.y, p.color, 'rgba(4, 10, 15, 0.94)', p.color);
      ctx.restore();
      if (!this.reducedMotion) p.y -= 0.22;
      p.life--;
    }

    if (!this.running) {
      ctx.fillStyle = 'rgba(6, 14, 20, 0.88)';
      ctx.fillRect(440, 148, 200, 54);
      ctx.strokeStyle = PAL.amber; ctx.lineWidth = 2.5; ctx.strokeRect(440, 148, 200, 54);
      ctx.fillStyle = PAL.amber;
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PAUSED', 540, 182);
    }
  }

  render() {
    this.step();
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (this.shake > 0) {
      ctx.translate(((this.frame % 2) * 2 - 1) * 4, (((this.frame + 1) % 2) * 2 - 1) * 3);
      this.shake--;
    }
    this.drawStage();
    this.drawGates();
    this.drawVault();
    this.drawCharacters();
    this.drawVfx();
    ctx.restore();
  }

  loop() {
    const tick = () => {
      if (this.running) this.frame++;
      this.render();
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  }
}

export function renderGoodUserSvg(wifi = false) {
  if (!wifi) {
    // Cell User legend icon: female Good User with flowing dark hair & warm skin
    return `<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#09241a"/><rect x="10.5" y="9" width="15" height="15" rx="7" fill="#2a1b14"/><circle cx="18" cy="14.5" r="5.5" fill="#e8be9e"/><path d="M12.2 14.5a6 6 0 0 1 11.6 0v-1.2a6 6 0 0 0-11.6 0z" fill="#2a1b14"/><rect x="9" y="21" width="18" height="12" rx="4" fill="#2ee89e"/><circle cx="18" cy="27" r="4.5" fill="#f5fcff"/><path d="M15.8 27l1.5 1.6 2.9-3.1" fill="none" stroke="#0b3b28" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  // Wi-Fi User legend icon: male Good User with short chestnut hair & cyan Wi-Fi arcs
  const wifiArcs = `<path d="M12 6.5a8 8 0 0 1 12 0M14.5 9.2a4.5 4.5 0 0 1 7 0" fill="none" stroke="#4be0ff" stroke-width="2" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#09241a"/>${wifiArcs}<circle cx="18" cy="15.2" r="5.5" fill="#ffe0c4"/><path d="M12.5 14.2a5.8 5.8 0 0 1 11 0c-1.8-1.5-9.2-1.5-11 0z" fill="#4a2e1f"/><rect x="9" y="21.5" width="18" height="11.5" rx="4" fill="#2ee89e"/><circle cx="18" cy="27.2" r="4.4" fill="#f5fcff"/><path d="M15.8 27.2l1.5 1.5 2.9-3" fill="none" stroke="#0b3b28" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

export function renderMiniCharacterSvg(charId) {
  if (charId === 'sec') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#1e0c12"/><circle cx="15" cy="14" r="7.5" fill="#141926"/><rect x="9.5" y="11.5" width="11.5" height="4.2" fill="#fb7185"/><rect x="11.5" y="12.5" width="2.4" height="2.2" fill="#f5fcff"/><rect x="16.5" y="12.5" width="2.4" height="2.2" fill="#f5fcff"/><rect x="7" y="22" width="16" height="12" fill="#36131c"/><rect x="7" y="22" width="16" height="3.5" fill="#fb7185"/><rect x="24" y="13" width="9" height="12" fill="#ffd257"/><rect x="26" y="17" width="5" height="5" fill="#5c3c00"/></svg>`;
  }
  if (charId === 'twilio' || charId === 'smisher') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#1b0d26"/><circle cx="18" cy="14" r="9" fill="#b44cff"/><rect x="10" y="21" width="16" height="13" fill="#40185c"/><rect x="13" y="12" width="3.5" height="3.5" fill="#ffd257"/><rect x="20" y="12" width="3.5" height="3.5" fill="#ffd257"/></svg>`;
  }
  if (charId === 'spider' || charId === 'mgm') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#21100c"/><circle cx="18" cy="14" r="8" fill="#8f241c"/><circle cx="18" cy="14.2" r="5.6" fill="#130c12"/><rect x="14.5" y="12.2" width="2.4" height="2" fill="#ffd257"/><rect x="19.2" y="12.2" width="2.4" height="2" fill="#ffd257"/><path d="M9 14a9 9 0 0 1 18 0" fill="none" stroke="#ffd257" stroke-width="2.4"/><rect x="20" y="16.5" width="8" height="2.4" fill="#ffd257"/><rect x="9" y="22" width="18" height="12" fill="#7c211b"/><circle cx="18" cy="27.5" r="3" fill="#1b0b0d"/></svg>`;
  }
  if (charId === 'dprk') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#0d1924"/><circle cx="15" cy="14" r="7.6" fill="#101824" stroke="#334e6b" stroke-width="1.4"/><rect x="10.5" y="12" width="10" height="3.4" fill="#38bdf8"/><rect x="7" y="22" width="16" height="12" fill="#1b2b3b"/><rect x="7" y="22" width="16" height="3" fill="#fb7185"/><rect x="23" y="16" width="10" height="10" fill="#0d1b26" stroke="#38bdf8" stroke-width="1.6"/></svg>`;
  }
  if (charId === 'retool') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#210a16"/><rect x="9" y="7" width="18" height="14" fill="#203344" stroke="#ff427b" stroke-width="2"/><rect x="13" y="13" width="10" height="3.5" fill="#4be0ff"/><rect x="9" y="22" width="18" height="12" fill="#4f1329"/></svg>`;
  }
  if (charId === 'pumper') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#241608"/><line x1="18" y1="4" x2="18" y2="9" stroke="#fbbf24" stroke-width="2"/><circle cx="18" cy="4" r="2.2" fill="#fbbf24"/><rect x="9" y="9" width="18" height="12" fill="#2b1e16" stroke="#fbbf24" stroke-width="1.8"/><rect x="13" y="13" width="3.5" height="3.5" fill="#fb7185"/><rect x="19.5" y="13" width="3.5" height="3.5" fill="#fb7185"/><rect x="9" y="22" width="18" height="12" fill="#5c2b10"/></svg>`;
  }
  if (charId === 'scamcall') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#220b14"/><circle cx="15" cy="14" r="7.6" fill="#2c0b18" stroke="#fb7185" stroke-width="1.4"/><rect x="12" y="12.4" width="2.4" height="2.2" fill="#fbbf24"/><rect x="16.5" y="12.4" width="2.4" height="2.2" fill="#fbbf24"/><rect x="7" y="22" width="16" height="12" fill="#5c1428"/><rect x="22" y="10" width="4.5" height="12" rx="1.5" fill="#fb7185"/><path d="M28 12a6 6 0 0 1 0 8M31 9.5a9.5 9.5 0 0 1 0 13" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  }
  if (charId === 'fakeid') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#0d1c28"/><circle cx="15" cy="14" r="7.4" fill="#27384d"/><path d="M15 6.6a7.4 7.4 0 0 1 0 14.8z" fill="#38bdf8"/><rect x="11.2" y="12.5" width="2.6" height="2.2" fill="#0a121d"/><rect x="16.4" y="12.5" width="2.6" height="2.2" fill="#0a121d"/><rect x="7" y="22" width="16" height="12" fill="#1b3145"/><rect x="23" y="15" width="10" height="8" fill="#f1f5f9"/><rect x="24.5" y="16.5" width="3.5" height="3.5" fill="#fb7185"/></svg>`;
  }
  return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#241308"/><circle cx="15" cy="14" r="7.6" fill="#171c28"/><rect x="9.5" y="11.5" width="12" height="3.8" fill="#ff4d6a"/><rect x="16.5" y="12.3" width="3.2" height="2" fill="#ffd257"/><rect x="8" y="22" width="16" height="12" fill="#823110"/><rect x="8" y="26" width="16" height="2.5" fill="#fbbf24"/><rect x="24" y="14" width="9" height="9" fill="#f5fcff"/><rect x="26" y="16" width="3" height="3" fill="#090e14"/></svg>`;
}
