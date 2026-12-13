/*
 * BREAK THE STACK - Tactical Arcade Vector Icons & Concise Command Labels
 * Communicates controls, signals, and threats visually with minimal text.
 */

export const ICONS = {
  radar: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 12L18 6"/><circle cx="12" cy="12" r="3"/></svg>`,
  radarOff: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/><path d="M4 4l16 16"/></svg>`,
  sim: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h8l4 4v14H6V3z"/><rect x="9" y="11" width="6" height="6"/><path d="M12 11v6M9 14h6"/></svg>`,
  key: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M17 12v3M20 12v2"/></svg>`,
  ts43: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg>`,
  cell: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20V8M8 20v-7M16 20v-4M5 10a9 9 0 0 1 14 0M8 13a5 5 0 0 1 8 0"/></svg>`,
  rcs: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16v11H8l-4 4V5z"/><path d="M9 10.5l2 2 4-4"/></svg>`,
  sms: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16v11H8l-4 4V5z"/><path d="M8 10h8M8 13h5"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  phish: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="M7 14l-2 6M10 14l-1 6M14 14l1 6M17 14l2 6"/><circle cx="10" cy="8.5" r="1" fill="currentColor"/><circle cx="14" cy="8.5" r="1" fill="currentColor"/></svg>`,
  voice: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h2M8 8v8M12 4v16M16 7v10M20 12h-2"/></svg>`,
  wifi: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>`,
  skull: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3a7 7 0 0 0-7 7c0 2.6 1.4 4.8 3 6v3h8v-3c1.6-1.2 3-3.4 3-6a7 7 0 0 0-7-7z"/><circle cx="9.5" cy="10" r="1.2" fill="currentColor"/><circle cx="14.5" cy="10" r="1.2" fill="currentColor"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/></svg>`
};

// Visual weapon/equip card definitions (icon + 2-word title + visual stat tags, ZERO paragraphs)
export const EQUIP_META = {
  preflight: {
    none: { name: 'RADAR OFF', icon: 'radarOff', tone: 'danger', pips: ['SIM: OPEN', '$0'] },
    sim_swap_scoped: { name: 'SIM RADAR', icon: 'radar', tone: 'armed', pips: ['72H RISK', '$ LOW'] },
    sim_swap_every_login: { name: 'ALL TRAFFIC', icon: 'sim', tone: 'warn', pips: ['FAIL-CLOSED', '$$$ HIGH'] }
  },
  primary: {
    sms_otp: { name: 'SMS OTP', icon: 'sms', tone: 'danger', pips: ['PHISHABLE', '$0.01'] },
    rcs_otp: { name: 'RCS BADGE', icon: 'rcs', tone: 'warn', pips: ['BRAND OK', 'CODE SHOWN'] },
    silent_auth: { name: 'SILENT IP', icon: 'cell', tone: 'armed', pips: ['CELL ONLY', 'NO CODE'] },
    silent_auth_advanced: { name: 'TS.43 SIM', icon: 'ts43', tone: 'armed', pips: ['WIFI/VPN OK', 'NO CODE'] },
    passkeys: { name: 'PASSKEYS', icon: 'key', tone: 'armed', pips: ['FIDO2', 'WIFI/VPN OK'] }
  },
  fallback: {
    fallback_sms: { name: 'SMS OPEN', icon: 'sms', tone: 'danger', pips: ['SIDE DOOR', 'LOW FRIC'] },
    fallback_rcs: { name: 'RCS GATE', icon: 'rcs', tone: 'armed', pips: ['BRANDED', 'SMART HOLD'] },
    step_up_block: { name: '422 SEAL', icon: 'lock', tone: 'warn', pips: ['HARD BLOCK', 'HIGH FRIC'] },
    mgr_tap: { name: 'MGR + 1H TAP', icon: 'ts43', tone: 'armed', pips: ['KILL KBA', 'DESK SAFE'] }
  }
};

// Short arcade command labels (icon + 2-4 words + crisp badges) for Wave 2/3 & Hacker waves
export const ACTION_VISUALS = {
  // SEC 2024 Defender
  freeze_and_stepup: { title: '422 HOLD + MANAGER', icon: 'lock', tag: 'NO FALLBACK', tone: 'ok' },
  send_rcs_check: { title: 'SEND VERIFIED RCS', icon: 'rcs', tag: 'HITS SIM', tone: 'warn' },
  allow_sms_fallback: { title: 'SMS OVERRIDE', icon: 'sms', tag: 'FAST / RISKY', tone: 'danger' },
  lock_account_passkey: { title: '72H FREEZE + FIDO2', icon: 'key', tag: 'HARD LOCK', tone: 'ok' },
  recheck_silent_only: { title: 'SILENT AUTH ONLY', icon: 'cell', tag: 'NO SIM GATE', tone: 'warn' },
  trust_session: { title: 'PASSIVE LOGGING', icon: 'eye', tag: 'NO BLOCK', tone: 'danger' },
  // Twilio 2022 Defender
  enforce_ts43_or_passkey_only: { title: 'FIDO2 / TS.43 ONLY', icon: 'ts43', tag: 'VPN SAFE', tone: 'ok' },
  push_rcs_alert: { title: 'VERIFIED RCS ONLY', icon: 'rcs', tag: '6-DIGIT CODE', tone: 'warn' },
  keep_sms_fallback: { title: 'KEEP SMS FALLBACK', icon: 'sms', tag: 'VPN -> SMS', tone: 'danger' },
  bind_sim_and_revoke: { title: 'GATE ENROLL + SIM', icon: 'lock', tag: 'ZERO ROGUE', tone: 'ok' },
  sim_swap_only_gate: { title: 'SIM CHECK ALONE', icon: 'radar', tag: 'MISSES PHISH', tone: 'warn' },
  sms_confirm_enroll: { title: 'SMS CONFIRM CODE', icon: 'sms', tag: 'PROXY RELAY', tone: 'danger' },
  // MGM 2023 Defender
  process_bolster_tap: { title: 'MGR CALL + 1H TAP', icon: 'lock', tag: 'KILL KBA', tone: 'ok' },
  send_rcs_warning_registered: { title: 'RCS ALERT TO HR #', icon: 'rcs', tag: 'AHT RISK', tone: 'warn' },
  issue_sms_loaner: { title: 'KBA + LOANER SMS', icon: 'sms', tag: '6M AHT', tone: 'danger' },
  require_sim_clear_and_inperson: { title: '72H HOLD + HR VIDEO', icon: 'ts43', tag: 'ADMIN LOCK', tone: 'ok' },
  allow_callback_sms: { title: 'CALLBACK + SMS', icon: 'cell', tag: 'CALLS ATTACKER', tone: 'danger' },
  rcs_code_readback: { title: 'RCS READ-BACK', icon: 'voice', tag: 'VISHABLE', tone: 'warn' },
  // Retool 2023 Defender
  ts43_zero_code: { title: 'ZERO-CODE TS.43/FIDO2', icon: 'ts43', tag: 'WIFI SAFE', tone: 'ok' },
  rcs_anti_vishing_card: { title: 'RCS WARNING CARD', icon: 'rcs', tag: 'READ ALOUD', tone: 'warn' },
  sms_fallback_office: { title: 'OFFICE SMS FALLBACK', icon: 'sms', tag: 'DEEPFAKE HIT', tone: 'danger' },
  hardware_ts43_lock: { title: 'BLOCK SYNC + TS.43', icon: 'key', tag: 'NO EXPORT', tone: 'ok' },
  cellular_silent_retry: { title: 'RETRY SILENT IP', icon: 'wifi', tag: 'WIFI BREAKS', tone: 'warn' },
  sim_swap_check_only: { title: 'SIM SWAP ONLY', icon: 'radar', tag: 'MISSES VOICE', tone: 'warn' },
  // Coinbase 2021 Defender
  sim_swap_plus_silent_freeze: { title: '48H HOLD + SILENT', icon: 'ts43', tag: 'RISK SCOPED', tone: 'ok' },
  rcs_only_upgrade: { title: 'VERIFIED RCS ONLY', icon: 'rcs', tag: 'HITS ESIM', tone: 'warn' },
  keep_cheap_sms: { title: 'KEEP $0.01 SMS', icon: 'sms', tag: 'NO FRICTION', tone: 'danger' },
  fail_closed_high_value: { title: 'FAIL-CLOSED $85K+', icon: 'lock', tag: 'TARGETED', tone: 'ok' },
  fail_open_sms: { title: 'FAIL-OPEN TO SMS', icon: 'sms', tag: 'MVNO HOLE', tone: 'danger' },
  trust_email_confirm: { title: 'EMAIL LINK OK', icon: 'eye', tag: 'INBOX OWNED', tone: 'danger' },
  // Hacker Actions (All 5 Breaches)
  retail_sim_swap: { title: 'RETAIL SIM SWAP', icon: 'sim', tag: 'FAKE ID' },
  smishing_link: { title: 'SMISHING LURE', icon: 'phish', tag: 'SPOOF SMS' },
  probe_recovery: { title: 'SOLITON RECON', icon: 'eye', tag: 'SCAN STACK' },
  intercept_on_swapped_sim: { title: 'CAPTURE ON SIM', icon: 'sim', tag: 'ACTIVE LINE' },
  social_override_desk: { title: 'PRESSURE OPS DESK', icon: 'voice', tag: 'FORCE SMS' },
  wifi_downgrade_proxy: { title: 'VPN DOWNGRADE', icon: 'wifi', tag: 'BREAK IP' },
  fast_post_etf: { title: 'BLITZ FAKE POST', icon: 'bolt', tag: 'MAX SPEED' },
  swap_backup_email: { title: 'STEALTH PERSIST', icon: 'skull', tag: 'LOW NOISE' },
  sms_it_lure: { title: '0KTAPUS SMISH', icon: 'phish', tag: 'AITM PROXY' },
  sim_swap_dev: { title: 'DIRECT ESIM SWAP', icon: 'sim', tag: 'CARRIER HIT' },
  recon_sso: { title: 'SCAN SSO STACK', icon: 'eye', tag: 'RECON' },
  relay_otp_live: { title: 'RELAY LIVE OTP', icon: 'phish', tag: '<8 SEC' },
  force_vpn_fallback: { title: 'VPN/DUAL-SIM JAM', icon: 'wifi', tag: 'FORCE SMS' },
  esim_pivot: { title: 'ESIM RECOVERY', icon: 'sim', tag: 'BYPASS FIDO2' },
  register_rogue_mfa: { title: 'BIND ROGUE MFA', icon: 'skull', tag: 'PERSIST' },
  fast_cookie_exfil: { title: 'COOKIE DUMP', icon: 'bolt', tag: 'BLITZ' },
  vishing_kba_call: { title: 'VISH HELP DESK', icon: 'voice', tag: 'HEATHROW LIE' },
  preemptive_esim_swap: { title: '4-MIN ESIM SWAP', icon: 'sim', tag: 'SEIZE LINE' },
  probe_helpdesk_policy: { title: 'PRETEXT RECON', icon: 'eye', tag: 'MAP DESK' },
  request_loaner_sms: { title: 'LOANER SMS RESET', icon: 'sms', tag: 'AHT PRESSURE' },
  pass_on_swapped_sim: { title: 'TAP ON ESIM', icon: 'sim', tag: 'HIJACKED' },
  parallel_vishing_code: { title: 'VISH OTP ALOUD', icon: 'voice', tag: 'READ CODE' },
  bind_okta_superadmin: { title: 'SEIZE SUPER ADMIN', icon: 'bolt', tag: 'BLITZ' },
  stealth_sync_agent: { title: 'CLONE FEDERATION', icon: 'skull', tag: 'STEALTH' },
  payroll_smish: { title: 'PAYROLL SMISH', icon: 'phish', tag: 'FAKE OKTA' },
  direct_deepfake_call: { title: 'AI VOICE CLONE', icon: 'voice', tag: 'COWORKER AI' },
  recon_migration: { title: 'SCAN MIGRATION', icon: 'eye', tag: 'RECON' },
  deepfake_read_otp: { title: 'DEEPFAKE VISH', icon: 'voice', tag: 'EXTRACT 6 DIGITS' },
  exploit_wifi_fallback: { title: 'OFFICE WIFI TRAP', icon: 'wifi', tag: 'BREAK SILENT IP' },
  pivot_esim: { title: 'PIVOT TO ESIM', icon: 'sim', tag: 'CARRIER SWAP' },
  hijack_synced_totp: { title: 'STEAL SYNC SEEDS', icon: 'skull', tag: '27 TENANTS' },
  quick_reset_crypto: { title: 'MASS CRYPTO RESET', icon: 'bolt', tag: 'BLITZ' },
  esim_qr_takeover: { title: '4-MIN ESIM QR', icon: 'sim', tag: 'DROP TO SOS' },
  abuse_sms_recovery: { title: 'SMS RECOVERY BUG', icon: 'sms', tag: 'REDIRECT 2FA' },
  probe_mvno_coverage: { title: 'SCAN CARRIER API', icon: 'eye', tag: 'RECON' },
  capture_on_esim: { title: 'CAPTURE ON ESIM', icon: 'sim', tag: '4M OLD SIM' },
  port_to_voip_mvno: { title: 'MVNO NO_COVERAGE', icon: 'wifi', tag: 'FAIL-OPEN' },
  phish_withdrawal_otp: { title: 'FAKE ALERT SMISH', icon: 'phish', tag: 'STEAL OTP' },
  instant_batch_sweep: { title: 'SWEEP ALL WALLETS', icon: 'bolt', tag: 'BLITZ' },
  staged_small_transfers: { title: 'STAGED TRANSFERS', icon: 'skull', tag: 'LOW NOISE' }
};
