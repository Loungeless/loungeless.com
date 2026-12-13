/*
 * Break the Stack (Identity & Auth Edition) - Pure Simulation Core
 * Deterministic 3-turn engine for Defender (Blue Team) and Hacker (Red Team).
 * Includes FIDO2/Passkeys, CAMARA SIM Swap, CAMARA Number Verification (App & App-Less),
 * GSMA TS.43 Silent Auth Advanced, Verified RCS OTP, SMS OTP, 3 Enterprise Meters
 * (CISO Breach Risk, Ops/Growth Friction, CFO Unit Cost), and Org Rollback verdicts.
 */

import { CONTROL_CATALOG, DEFENDER_OPTIONS, SCENARIOS } from './scenarios.js';

export const FRICTION_ROLLBACK_THRESHOLD = 75;
export const COST_VETO_THRESHOLD = 80;

export function getScenarioById(id) {
  return SCENARIOS.find((s) => s.id === id) || SCENARIOS[0];
}

export function getOptionById(group, id) {
  return DEFENDER_OPTIONS[group].find((opt) => opt.id === id) || DEFENDER_OPTIONS[group][0];
}

export function getDefenseLabel(defense) {
  const pre = getOptionById('preflight', defense.preflight).label;
  const pri = getOptionById('primary', defense.primary).label;
  const fal = getOptionById('fallback', defense.fallback).label;
  return `${pre} + ${pri} + ${fal}`;
}

export function generateRandomDefense(rng = Math.random) {
  const pick = (arr) => arr[Math.floor(rng() * arr.length)].id;
  const defense = {
    name: 'Randomized Target Stack (Fog of War)',
    preflight: pick(DEFENDER_OPTIONS.preflight),
    primary: pick(DEFENDER_OPTIONS.primary),
    fallback: pick(DEFENDER_OPTIONS.fallback)
  };
  defense.summary = getDefenseLabel(defense);
  return defense;
}

export function scorePipelineMetrics(pipeline, scenarioId = null) {
  const sc = scenarioId ? getScenarioById(scenarioId) : null;
  const pre = getOptionById('preflight', pipeline.preflight);
  const pri = getOptionById('primary', pipeline.primary);
  const fal = getOptionById('fallback', pipeline.fallback);

  let rawCost = pre.cost + pri.cost + fal.cost;
  if (sc) {
    if (sc.targetVolume === 'low') {
      // Small privileged watch-list: even strict carrier checks stay affordable
      rawCost = Math.round(rawCost * 0.62);
    } else if (sc.targetVolume === 'high') {
      // High-volume consumer fintech: per-login carrier checks explode Procurement spend
      if (pre.id === 'sim_swap_every_login') {
        rawCost += 22;
      } else if (pre.id === 'sim_swap_scoped') {
        rawCost -= 4;
      }
    }
  }
  const unitCost = Math.min(100, Math.max(5, rawCost));

  let rawFriction = pre.friction + pri.friction + fal.friction;
  if (sc) {
    if (sc.networkCondition.isWifiOrVpn && pri.id === 'silent_auth' && fal.id === 'step_up_block') {
      rawFriction += 34; // Locks out remote VPN / office Wi-Fi staff
    }
    if (sc.targetVolume === 'high' && pri.id === 'passkeys' && fal.id === 'step_up_block') {
      rawFriction += 28; // Mandatory passkeys-only on consumer mobile spikes drop-off
    }
    if (sc.id === 'mgm-2023' && pre.id === 'sim_swap_scoped' && (pri.id === 'silent_auth' || pri.id === 'silent_auth_advanced')) {
      // Fast invisible help-desk checks keep AHT healthy even with strict escalation on anomalies
      rawFriction = Math.max(15, rawFriction - 10);
    }
  }
  const friction = Math.min(100, Math.max(5, rawFriction));

  let phishingDefense = 'Low';
  if ((pri.id === 'passkeys' || pri.id === 'silent_auth_advanced') && fal.id !== 'fallback_sms') {
    phishingDefense = 'Very High';
  } else if (pri.id === 'passkeys' || pri.id === 'silent_auth_advanced' || (pri.id === 'silent_auth' && fal.id !== 'fallback_sms')) {
    phishingDefense = 'High';
  } else if (pri.id === 'rcs_otp' || pri.id === 'silent_auth') {
    phishingDefense = 'Medium';
  }

  let simSwapDefense = 'None';
  if (pre.id === 'sim_swap_every_login') {
    simSwapDefense = 'Very High (All Traffic)';
  } else if (pre.id === 'sim_swap_scoped') {
    simSwapDefense = 'High (Recovery & Risk)';
  }

  let wifiVpnSafe = 'Clean';
  if (pri.id === 'silent_auth' && fal.id === 'fallback_sms') {
    wifiVpnSafe = 'Drops to SMS';
  } else if (pri.id === 'silent_auth' && fal.id === 'step_up_block') {
    wifiVpnSafe = 'Locks Out Wi-Fi/VPN';
  } else if (pri.id === 'silent_auth' && fal.id === 'fallback_rcs') {
    wifiVpnSafe = 'Steps Down to RCS';
  }

  return {
    unitCost,
    friction,
    phishingDefense,
    simSwapDefense,
    wifiVpnSafe
  };
}

export function createInitialGameState({
  scenarioId = SCENARIOS[0].id,
  role = 'defender',
  defensePreset = 'historical',
  rng = Math.random
} = {}) {
  const scenario = getScenarioById(scenarioId);
  let targetDefense = { ...scenario.historicalDefense };
  let defenseRevealed = true;

  if (role === 'hacker') {
    if (defensePreset === 'hardened') {
      targetDefense = { ...scenario.hardenedDefense };
      defenseRevealed = true;
    } else if (defensePreset === 'random') {
      targetDefense = generateRandomDefense(rng);
      defenseRevealed = false;
    } else {
      targetDefense = { ...scenario.historicalDefense };
      defenseRevealed = true;
    }
  }

  return {
    scenarioId: scenario.id,
    role,
    defensePreset,
    turn: 1,
    maxTurns: 3,
    clock: scenario.clockSteps[0],
    status: 'active', // 'active' | 'won' | 'lost' | 'partial' | 'rollback'
    grade: null,
    // Defender 3 enterprise meters
    pipeline: {
      preflight: 'none',
      primary: 'sms_otp',
      fallback: 'fallback_sms'
    },
    wave1Status: null, // 'blocked' | 'partial' | 'breached'
    threatLevel: 50,
    userFriction: 20,
    unitCost: 19,
    // Hacker meters
    targetDefense,
    defenseRevealed,
    breachProgress: 0,
    socDetection: 0,
    hasSwappedSim: false,
    // Arcade canvas event cue
    lastEvent: {
      seq: 0,
      type: 'standby',
      floatingText: 'READY',
      caption: `Standby on ${scenario.title}. Select your Turn 1 move.`
    },
    // Shared telemetry
    log: [],
    outcomeTitle: '',
    outcomeSummary: '',
    architectureTakeaway: ''
  };
}

/**
 * Defender Turn 1: Deploy chosen open-standards pipeline against Wave 1.
 */
export function resolveDefenderTurn1(state, pipeline) {
  if (state.role !== 'defender' || state.status !== 'active' || state.turn !== 1) {
    return state;
  }
  const scenario = getScenarioById(state.scenarioId);
  const next = structuredClone(state);
  next.pipeline = { ...pipeline };

  const metrics = scorePipelineMetrics(pipeline, scenario.id);
  next.userFriction = metrics.friction;
  next.unitCost = metrics.unitCost;

  const { preflight, primary, fallback } = pipeline;
  const hasSimSwap = preflight === 'sim_swap_scoped' || preflight === 'sim_swap_every_login';
  const cond = scenario.networkCondition;

  let wave1Status = 'breached';
  let threatLevel = 65;
  let headline = '';
  let plainSummary = '';
  let wire = '';
  let arcadeType = 'breach';
  let floatingText = 'BREACH!';

  if (cond.isSimSwapped) {
    // SEC 2024 & Coinbase 2021: Active SIM / eSIM swap targeting recovery.
    if (hasSimSwap) {
      wave1Status = 'blocked';
      threatLevel = 18;
      arcadeType = 'blocked';
      floatingText = '422 SIM SWAP BLOCK';
      headline = 'CAMARA SIM Swap Detection Caught the Swapped Line';
      plainSummary = `Carrier preflight returned swapped: true (${cond.swapAgeText}) and halted automated recovery before SMS, Verified RCS, or silent checks trusted the attacker handset.`;
      wire = `${scenario.clockSteps[0]} | POST /camara/sim-swap/v1/check\n{"phoneNumber":"+15550199","maxAge":72}\n\nHTTP/1.1 200 OK\n{"swapped":true,"latestSimChange":"${cond.swapAgeText}"}\n-> GATEWAY: 422 provider_blocked (recovery suppressed)`;
    } else {
      wave1Status = 'breached';
      threatLevel = 70;
      const channelName = getOptionById('primary', primary).label;
      arcadeType = 'breach';
      floatingText = 'SIM SWAP HIT!';
      if (primary === 'passkeys') {
        headline = 'Passkeys Held the Front Door, But Unguarded Recovery Folded to SIM Swap';
        plainSummary = `FIDO2 Passkeys blocked direct login, so the attacker clicked "Lost Authenticator / Account Recovery." Without CAMARA SIM Swap detection, recovery routed straight onto their swapped SIM (${cond.swapAgeText}).`;
        wire = `${scenario.clockSteps[0]} | PRIMARY: FIDO2 Passkey -> BLOCKED\nPIVOT: /account/recovery -> no SIM Swap preflight -> recovery token sent to swapped SIM`;
      } else if (primary === 'silent_auth' || primary === 'silent_auth_advanced') {
        headline = `${channelName} Trusted the Attacker Swapped SIM`;
        plainSummary = `You ran ${channelName} without SIM Swap Detection. Because the attacker already moved the number onto their handset (${cond.swapAgeText}), the carrier check confirmed their device holds the active SIM right now.`;
        wire = `${scenario.clockSteps[0]} | POST /camara/number-verification/v1/verify\nHTTP/1.1 200 OK {"devicePhoneNumberVerified":true,"warning":"no_sim_swap_preflight"}`;
      } else {
        headline = `${channelName} Delivered the Code Straight to the Swapped SIM`;
        plainSummary = `With no CAMARA SIM Swap check, ${channelName} routed the 6-digit recovery code directly onto the attacker freshly swapped SIM (${cond.swapAgeText}).`;
        wire = `${scenario.clockSteps[0]} | POST /messaging/${primary === 'rcs_otp' ? 'rcs' : 'sms'}/v1/otp -> 202 Accepted\n{"delivered_to":"attacker_swapped_sim","swap_age":"${cond.swapAgeText}"}`;
      }
    }
  } else if (cond.isWifiOrVpn) {
    // Twilio 2022 & Retool 2023: Smishing / AiTM / Deepfake over Wi-Fi, VPN, or Dual-SIM.
    const simNote = hasSimSwap
      ? `${scenario.clockSteps[0]} | POST /camara/sim-swap/v1/check -> 200 OK {"swapped":false} (SIM untouched)\n\n`
      : '';

    if (primary === 'passkeys') {
      if (fallback === 'fallback_sms') {
        wave1Status = 'partial';
        threatLevel = 42;
        arcadeType = 'fallback_sms';
        floatingText = 'SMS FALLBACK LEAK';
        headline = 'Passkeys Blocked the Fake Domain, But SMS Fallback Left a Side Door';
        plainSummary = 'Origin-bound FIDO2 Passkeys rejected the spoofed SSO domain cold. However, leaving "Text me an SMS code" enabled as fallback gives attackers a direct downgrade lure.';
        wire = `${simNote}WEBAUTHN: origin mismatch on spoofed domain -> REJECTED\nWARNING: policy allows silent downgrade to /messaging/sms/v1/otp`;
      } else {
        wave1Status = 'blocked';
        threatLevel = 12;
        arcadeType = 'blocked';
        floatingText = 'FIDO2 BLOCKED!';
        headline = 'Origin-Bound Passkeys Stopped the Phishing Proxy Cold';
        plainSummary = 'Just like Cloudflare in August 2022, FIDO2 WebAuthn refused to sign for the lookalike domain over home Wi-Fi, corporate VPN, and Dual-SIM with zero codes exposed.';
        wire = `${simNote}WEBAUTHN: navigator.credentials.get()\nORIGIN CHECK: fake-sso.example != corp.example -> SIGNATURE_REFUSED (0 codes leaked)`;
      }
    } else if (primary === 'silent_auth_advanced') {
      wave1Status = 'blocked';
      threatLevel = 15;
      arcadeType = 'blocked';
      floatingText = 'TS.43 BLOCKED!';
      headline = 'Silent Auth Advanced (GSMA TS.43) Held Cleanly Over Wi-Fi, VPN, and Dual-SIM';
      plainSummary = 'GSMA TS.43 executed a hardware-backed SIM challenge inside the carrier core independent of IP address. Zero 6-digit code appeared on screen for the proxy or voice clone to steal.';
      wire = `${simNote}POST /ts43/sim-auth/v1/challenge -> 200 OK\n{"transport":"ip_independent","wifi_vpn_dual_sim":true,"otp_exposed":false}`;
    } else if (primary === 'silent_auth') {
      if (fallback === 'step_up_block') {
        wave1Status = 'blocked';
        threatLevel = 22;
        arcadeType = 'rollback_ops';
        floatingText = 'WIFI/VPN LOCKOUT!';
        headline = 'IP-Based Silent Auth Failed on Wi-Fi/VPN; Hard Block Halted Legitimate Staff';
        plainSummary = 'Standard CAMARA Number Verification requires an active cellular IP on the primary SIM. Your hard block stopped SMS downgrade, but remote VPN, office Wi-Fi, and Dual-SIM staff are now locked out and flooding IT Ops.';
        wire = `${simNote}POST /camara/number-verification/v1/verify -> 422 vpn_wifi_or_dual_sim_mismatch\nPOLICY: step_up_block -> IT_OPS_FRICTION_SPIKE`;
      } else if (fallback === 'fallback_rcs') {
        wave1Status = 'partial';
        threatLevel = 45;
        arcadeType = 'fallback_sms';
        floatingText = 'STEPDOWN -> RCS';
        headline = 'IP-Based Silent Auth Failed on Wi-Fi/VPN and Stepped Down to Verified RCS';
        plainSummary = 'Cellular verification could not complete over VPN/Wi-Fi/Dual-SIM, so the workflow stepped down cleanly to Verified RCS OTP. The brand badge helps staff spot spoofed texts, though a readable 6-digit code is still exposed.';
        wire = `${simNote}POST /camara/number-verification/v1/verify -> 422 non_cellular_ip\nFALLBACK -> POST /messaging/rcs/v1/otp (202 Accepted, code_readable=true)`;
      } else {
        wave1Status = 'breached';
        threatLevel = 70;
        arcadeType = 'fallback_sms';
        floatingText = 'FALLBACK -> SMS!';
        headline = 'Wi-Fi / VPN / Dual-SIM Trap: Silent Auth Quietly Dropped to SMS OTP';
        plainSummary = 'IP-based Silent Auth failed over corporate VPN and Dual-SIM data, triggering silent fallback to plaintext SMS OTP. The AiTM proxy relayed the 6-digit code in under 8 seconds.';
        wire = `${simNote}POST /camara/number-verification/v1/verify -> 422 non_cellular_ip\nFALLBACK -> POST /messaging/sms/v1/otp -> CAPTURED_BY_AITM`;
      }
    } else if (primary === 'rcs_otp') {
      wave1Status = 'partial';
      threatLevel = 45;
      arcadeType = 'fallback_sms';
      floatingText = 'RCS CODE EXPOSED';
      headline = 'Verified RCS Cut Smishing Clicks, But a Readable Code Remains Exposed';
      plainSummary = 'Your verified brand badge made the spoofed IT SMS stand out to most staff, cutting clicks sharply. However, RCS still puts 6 digits on screen that a rushed employee can type into a proxy or read to a voice clone.';
      wire = `${simNote}POST /messaging/rcs/v1/otp -> 202 Accepted\n{"verified_sender":true,"code_on_screen":true}`;
    } else {
      wave1Status = 'breached';
      threatLevel = 75;
      arcadeType = 'breach';
      floatingText = 'SMS PHISHED!';
      headline = 'Plain SMS OTP Folded to Spoofed Smishing and Real-Time Relay';
      plainSummary = 'Unverified SMS gives attackers an identical lookalike channel, and the real-time proxy captured and replayed the 6-digit code before expiry.';
      wire = `${simNote}POST /messaging/sms/v1/otp -> 202 Accepted {"sender_verified":false,"aitm_relayed":true}`;
    }
  } else {
    // MGM 2023: Primary login already has Passkeys; attacker walks around to Tier-1 IT Help Desk!
    const simNote = hasSimSwap
      ? `${scenario.clockSteps[0]} | POST /camara/sim-swap/v1/check -> 200 OK {"swapped":false}\nPOST /telecom/line-type/v1/lookup -> {"caller_line":"VoIP_Burner","call_forwarding":true}\n\n`
      : '';

    if (primary === 'silent_auth' || primary === 'silent_auth_advanced') {
      if (fallback === 'fallback_sms') {
        wave1Status = 'partial';
        threatLevel = 42;
        arcadeType = 'fallback_sms';
        floatingText = 'FALLBACK OPEN!';
        headline = 'App-Less Silent Auth Rejected Caller, But SMS Fallback Gives Imposter Leverage';
        plainSummary = `The help desk pushed an App-Less ${getOptionById('primary', primary).label} check to the employee immutable HR number and the caller burner phone failed immediately. Leaving SMS/KBA fallback active still lets the caller push for an override.`;
        wire = `${simNote}HELP_DESK -> App-Less Silent Auth to HR MSISDN -> 401 sim_possession_failed\nWARNING: sms_kba_fallback=ENABLED`;
      } else {
        wave1Status = 'blocked';
        threatLevel = 15;
        arcadeType = 'blocked';
        floatingText = 'CALLER REJECTED!';
        headline = 'App-Less Silent Auth & Carrier Checks Exposed the Help-Desk Imposter';
        plainSummary = `The help desk sent a silent verification check strictly to the employee HR-registered number. The caller dialing from an unverified VoIP line failed SIM possession without inflating AHT for legitimate staff.`;
        wire = `${simNote}HELP_DESK -> App-Less Silent Auth (${primary}) -> 401 sim_possession_failed -> 422 reset_blocked`;
      }
    } else if (primary === 'passkeys') {
      if (fallback === 'fallback_sms') {
        wave1Status = 'breached';
        threatLevel = 68;
        arcadeType = 'breach';
        floatingText = 'SIDE DOOR HIT!';
        headline = 'Primary Passkeys Held, So Caller Walked Straight Into Tier-1 Help-Desk KBA/SMS';
        plainSummary = 'You relied on Passkeys without hardening help-desk verification. LinkedIn OSINT passed KBA, and the agent reached for SMS recovery under 6-minute AHT pressure.';
        wire = `${simNote}PRIMARY_LOGIN: FIDO2 Passkey -> BLOCKED\nSIDE_DOOR: Tier-1 Help Desk -> KBA passed + SMS reset initiated`;
      } else {
        wave1Status = 'partial';
        threatLevel = 38;
        arcadeType = 'fallback_sms';
        floatingText = 'SLOW ESCALATION';
        headline = 'Passkeys + Strict Escalation Slowed Imposter, Without Fast Silent Help-Desk Proof';
        plainSummary = 'Refusing blind SMS resets slowed the caller down, though without an App-Less Silent Auth link for live callers, help desk relies entirely on heavier manual escalation.';
        wire = `${simNote}HELP_DESK -> sms_reset=DISABLED, app_less_silent_auth=NOT_CONFIGURED -> manual_queue`;
      }
    } else if (primary === 'rcs_otp') {
      wave1Status = 'partial';
      threatLevel = 45;
      arcadeType = 'fallback_sms';
      floatingText = 'RCS ALERT SENT';
      headline = 'Verified RCS Alert Warned the Real Employee, But Pressured Agent Still at Risk';
      plainSummary = 'A verified IT Help Desk RCS card tipped off the real employee, raising friction for the imposter, though readable codes stay fragile under aggressive social engineering.';
      wire = `${simNote}POST /messaging/rcs/v1/otp -> 202 Accepted {"verified_sender":"IT_HelpDesk"}`;
    } else {
      wave1Status = 'breached';
      threatLevel = 72;
      arcadeType = 'breach';
      floatingText = 'KBA + SMS OWNED!';
      headline = 'Help-Desk KBA Plus SMS Reset Handed Over an MFA Reset';
      plainSummary = 'LinkedIn facts passed KBA and plain SMS reset gave the imposter a direct path to bind their own authenticator.';
      wire = `${simNote}HELP_DESK -> KBA passed -> POST /messaging/sms/v1/otp -> MFA_RESET_TRIGGERED`;
    }
  }

  next.wave1Status = wave1Status;
  next.threatLevel = threatLevel;
  next.turn = 2;
  next.clock = scenario.clockSteps[1];
  next.lastEvent = {
    seq: state.lastEvent.seq + 1,
    type: arcadeType,
    floatingText,
    caption: `Turn 1 (${scenario.clockSteps[0]}): ${headline}. Breach Risk ${next.threatLevel}%, Friction ${next.userFriction}%, Unit Cost ${next.unitCost}%.`
  };
  next.log.push({
    turn: 1,
    clock: scenario.clockSteps[0],
    actor: 'Defender Stack',
    badge: wave1Status === 'blocked' ? 'BLOCKED' : wave1Status === 'partial' ? 'WARNING' : 'EXPOSED',
    headline,
    summary: plainSummary,
    wire
  });

  return next;
}

/**
 * Defender Turn 2: Mid-incident reaction.
 */
export function resolveDefenderTurn2(state, choiceId) {
  if (state.role !== 'defender' || state.status !== 'active' || state.turn !== 2) {
    return state;
  }
  const scenario = getScenarioById(state.scenarioId);
  const choice = scenario.defenderWave2.choices.find((c) => c.id === choiceId);
  if (!choice) return state;

  const next = structuredClone(state);
  let badge = 'BLOCKED';
  let arcadeType = 'blocked';
  let floatingText = 'CONTAINED!';

  next.userFriction = Math.min(100, Math.max(0, next.userFriction + (choice.frictionDelta || 0)));
  next.unitCost = Math.min(100, Math.max(0, next.unitCost + (choice.costDelta || 0)));

  if (choice.effect === 'strong') {
    next.threatLevel = Math.max(5, next.threatLevel - 30);
    badge = 'BLOCKED';
    arcadeType = 'blocked';
    floatingText = 'WAVE 2 BLOCKED';
  } else if (choice.effect === 'partial') {
    next.threatLevel = Math.min(85, next.threatLevel + 10);
    badge = 'WARNING';
    arcadeType = 'fallback_sms';
    floatingText = 'GAP OPEN';
  } else if (choice.effect === 'weak_sim') {
    next.threatLevel = Math.min(95, next.threatLevel + 28);
    badge = 'EXPOSED';
    arcadeType = 'breach';
    floatingText = 'SWAPPED SIM HIT!';
  } else {
    next.threatLevel = Math.min(100, next.threatLevel + 35);
    badge = 'EXPOSED';
    arcadeType = 'breach';
    floatingText = 'FALLBACK OWNED!';
  }

  next.turn = 3;
  next.clock = scenario.clockSteps[2];
  next.lastEvent = {
    seq: state.lastEvent.seq + 1,
    type: arcadeType,
    floatingText,
    caption: `Turn 2 (${scenario.clockSteps[1]}): ${choice.label}. Breach Risk ${next.threatLevel}%, Friction ${next.userFriction}%, Unit Cost ${next.unitCost}%.`
  };
  next.log.push({
    turn: 2,
    clock: scenario.clockSteps[1],
    actor: 'Incident Response',
    badge,
    headline: choice.label,
    summary: choice.detail,
    wire: choice.wire
  });

  return next;
}

/**
 * Defender Turn 3: Final escalation gate + 3-Meter Enterprise Verdict (CISO vs. Ops/Growth vs. CFO).
 */
export function resolveDefenderTurn3(state, choiceId) {
  if (state.role !== 'defender' || state.status !== 'active' || state.turn !== 3) {
    return state;
  }
  const scenario = getScenarioById(state.scenarioId);
  const choice = scenario.defenderWave3.choices.find((c) => c.id === choiceId);
  if (!choice) return state;

  const next = structuredClone(state);
  const isStrong = choice.effect === 'strong';

  next.userFriction = Math.min(100, Math.max(0, next.userFriction + (choice.frictionDelta || 0)));
  next.unitCost = Math.min(100, Math.max(0, next.unitCost + (choice.costDelta || 0)));

  if (isStrong) {
    next.threatLevel = Math.max(0, next.threatLevel - 25);
  } else {
    next.threatLevel = Math.min(100, next.threatLevel + 40);
  }

  next.log.push({
    turn: 3,
    clock: scenario.clockSteps[2],
    actor: 'Final Containment',
    badge: isStrong ? 'BLOCKED' : 'BREACHED',
    headline: choice.label,
    summary: choice.detail,
    wire: choice.wire
  });

  const breachContained = isStrong && next.threatLevel < 45;
  const opsRollback = next.userFriction >= FRICTION_ROLLBACK_THRESHOLD;
  const cfoVeto = next.unitCost >= COST_VETO_THRESHOLD;

  if (!breachContained) {
    if (next.threatLevel < 65) {
      next.status = 'partial';
      next.grade = 'C';
      next.outcomeTitle = 'Partial Exposure: Side Door Left Open (Grade C)';
      next.outcomeSummary = 'You slowed the attack down, but a readable fallback code or missing carrier preflight left enough exposure to trigger an emergency incident scramble.';
      next.lastEvent = {
        seq: state.lastEvent.seq + 1,
        type: 'fallback_sms',
        floatingText: 'PARTIAL HOLD',
        caption: `Final verdict: Partial exposure at ${scenario.clockSteps[2]}.`
      };
    } else {
      next.status = 'lost';
      next.grade = 'F';
      next.outcomeTitle = 'Account Takeover Succeeded (Breach Replay)';
      next.outcomeSummary = `Just like the real ${scenario.year} breach, the attacker walked through the weakest fallback or unscreened carrier gap to seize the account.`;
      next.lastEvent = {
        seq: state.lastEvent.seq + 1,
        type: 'loss',
        floatingText: 'STACK BROKEN!',
        caption: `Final verdict: Account takeover succeeded at ${scenario.clockSteps[2]}.`
      };
    }
  } else if (cfoVeto) {
    next.status = 'rollback';
    next.grade = 'VETO';
    next.outcomeTitle = 'Budget Rejected by Procurement / CFO (Org Rollback)';
    next.outcomeSummary = `You stopped the hacker (Breach Risk ${next.threatLevel}%), but Annual Unit Cost hit ${next.unitCost}% (80%+ redline). Running heavy carrier lookups on every routine login blew the unit-cost budget, so Finance killed the rollout and reverted to SMS. Scope SIM Swap checks strictly to high-risk resets, enrollments, and withdrawals.`;
    next.lastEvent = {
      seq: state.lastEvent.seq + 1,
      type: 'rollback_cfo',
      floatingText: 'CFO BUDGET VETO!',
      caption: `Final verdict: Breach stopped, but Finance vetoed deployment at ${next.unitCost}% unit cost.`
    };
  } else if (opsRollback) {
    next.status = 'rollback';
    next.grade = 'ROLLBACK';
    next.outcomeTitle = 'Rolled Back by Growth / IT Ops (Friction Redline)';
    next.outcomeSummary = `You stopped the hacker (Breach Risk ${next.threatLevel}%), but User Friction / Handle Time hit ${next.userFriction}% (75%+ redline). Locking out remote VPN/Wi-Fi users or spiking consumer drop-off forced Ops to roll the stack back to SMS on Friday afternoon. Use invisible Wi-Fi-safe auth (Passkeys or GSMA TS.43) or smart Verified RCS fallback.`;
    next.lastEvent = {
      seq: state.lastEvent.seq + 1,
      type: 'rollback_ops',
      floatingText: 'OPS ROLLBACK!',
      caption: `Final verdict: Breach stopped, but Ops/Growth rolled it back at ${next.userFriction}% friction.`
    };
  } else {
    next.status = 'won';
    if (next.threatLevel <= 20 && next.userFriction <= 55 && next.unitCost <= 65) {
      next.grade = 'S';
      next.outcomeTitle = 'Clean Win: Breach Contained & Org Aligned (Grade S)';
      next.outcomeSummary = `You stopped ${scenario.title} while keeping all three executives happy: Breach Risk ${next.threatLevel}%, Friction ${next.userFriction}%, Annual Unit Cost ${next.unitCost}%.`;
    } else if (next.threatLevel <= 30) {
      next.grade = 'A';
      next.outcomeTitle = 'Breach Contained: Strong Defense (Grade A)';
      next.outcomeSummary = `You shut down the attack cleanly without triggering an Ops rollback or CFO budget veto (Risk ${next.threatLevel}%, Friction ${next.userFriction}%, Cost ${next.unitCost}%).`;
    } else {
      next.grade = 'B';
      next.outcomeTitle = 'Breach Contained After Early Exposure (Grade B)';
      next.outcomeSummary = 'Your Wave 1 stack leaked an early opening, but strong Wave 2 and 3 containment kept the breach from landing.';
    }
    next.lastEvent = {
      seq: state.lastEvent.seq + 1,
      type: 'win',
      floatingText: `GRADE ${next.grade} CLEAR!`,
      caption: `Final verdict: Clean defense victory (${next.grade}) at ${scenario.clockSteps[2]}.`
    };
  }

  next.architectureTakeaway = `${scenario.keyLesson} Recommended open-standards baseline: ${scenario.hardenedDefense.summary}`;
  return next;
}

/**
 * Hacker Mode: Evaluates attacker tactics truthfully against active targetDefense stack.
 */
export function resolveHackerTurn(state, actionId) {
  if (state.role !== 'hacker' || state.status !== 'active') {
    return state;
  }
  const scenario = getScenarioById(state.scenarioId);
  const turnIndex = state.turn - 1;
  const turnDef = scenario.hackerTurns[turnIndex];
  if (!turnDef) return state;

  const action = turnDef.actions.find((a) => a.id === actionId);
  if (!action) return state;

  const next = structuredClone(state);
  const def = next.targetDefense;
  const hasSimSwap = def.preflight === 'sim_swap_scoped' || def.preflight === 'sim_swap_every_login';
  const isStrictSim = def.preflight === 'sim_swap_every_login';
  const isWifiOrVpn = scenario.networkCondition.isWifiOrVpn;
  const stepClock = scenario.clockSteps[turnIndex] || 'T+00:00';

  let progressDelta = 0;
  let detectDelta = action.noise;
  let badge = 'PARTIAL';
  let arcadeType = 'fallback_sms';
  let floatingText = 'PARTIAL HIT';
  let summary = '';
  let wire = '';

  const t = action.tacticType;

  if (t === 'recon') {
    next.defenseRevealed = true;
    progressDelta = 20;
    detectDelta = 10;
    badge = 'INTEL';
    arcadeType = 'intel';
    floatingText = 'STACK SCANNED!';
    summary = `Quiet recon succeeded. Target live stack revealed: ${getDefenseLabel(def)}. Aim Phase 2 straight at their weakest fallback.`;
    wire = `${stepClock} | RECON TELEMETRY:\npreflight: ${def.preflight}\nprimary: ${def.primary}\nfallback: ${def.fallback}\nnetwork: ${isWifiOrVpn ? 'wifi_vpn_or_dual_sim' : 'cellular_mobile'}`;
  } else if (t === 'sim_swap' || t === 'sim_swap_exploit') {
    if (hasSimSwap) {
      progressDelta = 0;
      detectDelta = 48;
      badge = 'BLOCKED';
      arcadeType = 'blocked';
      floatingText = '422 SIM SWAP!';
      next.defenseRevealed = true;
      summary = 'Hard blocked by CAMARA SIM Swap Detection! The target queried live carrier records, flagged the fresh SIM change, and returned 422 provider_blocked with a SOC alert.';
      wire = `${stepClock} | TARGET -> POST /camara/sim-swap/v1/check {maxAge:72}\nCARRIER -> {"swapped":true}\nTARGET -> 422 provider_blocked (SOC ALERT)`;
    } else {
      next.hasSwappedSim = true;
      progressDelta = 45;
      detectDelta = 15;
      badge = 'HIT';
      arcadeType = 'breach';
      floatingText = 'SIM HIJACKED!';
      summary = `Zero SIM Swap Detection! Your burner phone now owns the active line. Even ${getOptionById('primary', def.primary).label} gets bypassed when recovery routes straight onto your swapped SIM.`;
      wire = `${stepClock} | CARRIER_TRANSFER: MSISDN active on attacker SIM\nTARGET -> no CAMARA SIM Swap preflight -> recovery routed to attacker device`;
    }
  } else if (t === 'coverage_bypass') {
    if (isStrictSim) {
      progressDelta = 0;
      detectDelta = 45;
      badge = 'BLOCKED';
      arcadeType = 'blocked';
      floatingText = 'FAIL-CLOSED BLOCK';
      next.defenseRevealed = true;
      summary = 'Blocked! Target configured CAMARA SIM Swap in Fail-Closed mode. When the MVNO port returned NO_COVERAGE, recovery locked immediately.';
      wire = `${stepClock} | TARGET -> POST /camara/sim-swap/v1/check -> {"status":"NO_COVERAGE"}\nPOLICY: fail_closed=true -> 422 provider_blocked`;
    } else {
      next.hasSwappedSim = true;
      progressDelta = 45;
      detectDelta = 20;
      badge = 'HIT';
      arcadeType = 'breach';
      floatingText = 'NO_COVERAGE BYPASS!';
      summary = 'Clever carrier bypass! Porting onto an uncovered MVNO triggered NO_COVERAGE, and the target failed open into standard OTP recovery.';
      wire = `${stepClock} | TARGET -> POST /camara/sim-swap/v1/check -> {"status":"NO_COVERAGE"}\nPOLICY: fail_open=true -> OTP dispatched`;
    }
  } else if (t === 'smishing' || t === 'smishing_aitm' || t === 'aitm_phish') {
    if (def.primary === 'sms_otp') {
      progressDelta = 45;
      detectDelta = 15;
      badge = 'HIT';
      arcadeType = 'breach';
      floatingText = 'OTP RELAYED!';
      summary = 'Direct hit! Target runs plain SMS OTP with no verified sender badge. Your AiTM proxy captured credentials and relayed the 6-digit SMS code in under 8 seconds.';
      wire = `${stepClock} | AITM_PROXY: captured password + 6-digit SMS OTP -> SESSION_MINTED`;
    } else if (def.primary === 'rcs_otp') {
      progressDelta = 25;
      detectDelta = 28;
      badge = 'PARTIAL';
      arcadeType = 'fallback_sms';
      floatingText = 'RCS SLOWED YOU';
      summary = 'Mixed hit: target uses Verified RCS OTP, so most staff spotted your spoofed SMS lure. One hurried user still entered their readable 6-digit code, raising SOC heat.';
      wire = `${stepClock} | TARGET_CHANNEL: Verified RCS -> lower click rate, 1 code relayed (+28% SOC)`;
    } else if (def.primary === 'passkeys') {
      if (def.fallback === 'fallback_sms') {
        progressDelta = 38;
        detectDelta = 22;
        badge = 'HIT';
        arcadeType = 'fallback_sms';
        floatingText = 'DOWNGRADED TO SMS!';
        next.defenseRevealed = true;
        summary = 'Passkey blocked primary login, so your proxy displayed "Browser unsupported, click Text me a code" and exploited their active SMS fallback!';
        wire = `${stepClock} | WEBAUTHN: blocked -> PROXY_LURE: downgrade to SMS fallback -> CODE_CAPTURED`;
      } else {
        progressDelta = 0;
        detectDelta = 48;
        badge = 'BLOCKED';
        arcadeType = 'blocked';
        floatingText = 'FIDO2 BLOCKED!';
        next.defenseRevealed = true;
        summary = 'Hard blocked by FIDO2 Passkeys! Origin-bound cryptography refused to sign on your lookalike domain, and no SMS fallback existed to abuse.';
        wire = `${stepClock} | WEBAUTHN: origin mismatch -> SIGNATURE_REFUSED (no SMS downgrade)`;
      }
    } else if (def.primary === 'silent_auth') {
      if (isWifiOrVpn && def.fallback === 'fallback_sms') {
        progressDelta = 42;
        detectDelta = 18;
        badge = 'HIT';
        arcadeType = 'fallback_sms';
        floatingText = 'VPN -> SMS TRAP!';
        next.defenseRevealed = true;
        summary = 'Fallback jackpot! Target is on Wi-Fi/VPN/Dual-SIM, so IP-based Silent Auth failed and quietly dropped to SMS OTP right into your proxy.';
        wire = `${stepClock} | TARGET -> silent_auth 422 non_cellular_ip -> fallback: sms -> CAPTURED`;
      } else if (isWifiOrVpn && def.fallback === 'fallback_rcs') {
        progressDelta = 25;
        detectDelta = 28;
        badge = 'PARTIAL';
        arcadeType = 'fallback_sms';
        floatingText = 'VPN -> RCS STEPDOWN';
        summary = 'IP-based Silent Auth dropped to Verified RCS over Wi-Fi/VPN. Harder to spoof, though a readable code still surfaced.';
        wire = `${stepClock} | TARGET -> silent_auth 422 non_cellular_ip -> fallback: rcs`;
      } else {
        progressDelta = 5;
        detectDelta = 45;
        badge = 'BLOCKED';
        arcadeType = 'blocked';
        floatingText = 'SILENT AUTH BLOCK!';
        next.defenseRevealed = true;
        summary = 'Blocked by CAMARA Silent Auth! Verification completed silently over cellular with zero code on screen for your proxy to steal.';
        wire = `${stepClock} | TARGET -> /camara/number-verification -> 0 codes shown -> PROXY_EMPTY`;
      }
    } else {
      // silent_auth_advanced (TS.43)
      progressDelta = 0;
      detectDelta = 48;
      badge = 'BLOCKED';
      arcadeType = 'blocked';
      floatingText = 'TS.43 BLOCKED!';
      next.defenseRevealed = true;
      summary = 'Hard blocked by GSMA TS.43 Silent Auth Advanced! Hardware SIM verification worked natively over Wi-Fi/VPN with zero readable OTP.';
      wire = `${stepClock} | TARGET -> /ts43/sim-auth/v1/challenge -> origin-bound SIM proof failed on proxy -> 403`;
    }
  } else if (t === 'wifi_downgrade' || t === 'aitm_vpn') {
    if (def.primary === 'silent_auth' && def.fallback === 'fallback_sms') {
      progressDelta = 50;
      detectDelta = 15;
      badge = 'HIT';
      arcadeType = 'fallback_sms';
      floatingText = 'VPN DOWNGRADE HIT!';
      next.defenseRevealed = true;
      summary = 'Clean exploit! Keeping the target on VPN/Wi-Fi/Dual-SIM broke IP-based Silent Auth and forced automatic downgrade to SMS OTP.';
      wire = `${stepClock} | EXPLOIT: non-cellular IP -> silent_auth 422 -> fallback: sms -> INTERCEPTED`;
    } else if (def.primary === 'silent_auth' && def.fallback === 'fallback_rcs') {
      progressDelta = 35;
      detectDelta = 22;
      badge = 'HIT';
      arcadeType = 'fallback_sms';
      floatingText = 'FORCED RCS FALLBACK';
      next.defenseRevealed = true;
      summary = 'IP-based Silent Auth broke on VPN/Wi-Fi and stepped down to Verified RCS OTP, putting a readable code in play.';
      wire = `${stepClock} | EXPLOIT: non-cellular IP -> silent_auth 422 -> fallback: rcs`;
    } else if (def.primary === 'silent_auth' && def.fallback === 'step_up_block') {
      progressDelta = 5;
      detectDelta = 40;
      badge = 'BLOCKED';
      arcadeType = 'blocked';
      floatingText = '422 NO DOWNGRADE';
      next.defenseRevealed = true;
      summary = 'Blocked! IP-based Silent Auth failed on VPN/Wi-Fi, but the defender refused SMS downgrade and returned 422 provider_blocked.';
      wire = `${stepClock} | TARGET -> silent_auth 422 -> policy=step_up_block -> BLOCKED`;
    } else if (def.primary === 'silent_auth_advanced' || def.primary === 'passkeys') {
      progressDelta = 0;
      detectDelta = 48;
      badge = 'BLOCKED';
      arcadeType = 'blocked';
      floatingText = 'IP-AGNOSTIC WALL!';
      next.defenseRevealed = true;
      summary = `Hard blocked! Target uses ${getOptionById('primary', def.primary).label}, which is completely immune to Wi-Fi, VPN, and Dual-SIM downgrade tricks.`;
      wire = `${stepClock} | EXPLOIT: wifi_vpn_downgrade -> INEFFECTIVE against ${def.primary}`;
    } else {
      progressDelta = 30;
      detectDelta = 20;
      badge = 'PARTIAL';
      arcadeType = 'fallback_sms';
      floatingText = 'STANDARD RELAY';
      summary = 'Target already relied on an OTP channel (no Silent Auth to break), giving moderate relay progress.';
      wire = `${stepClock} | TARGET -> ${def.primary} -> standard relay`;
    }
  } else if (t === 'vishing' || t === 'vishing_code' || t === 'helpdesk_override') {
    const canForceSmsFallback = def.primary === 'sms_otp' || def.fallback === 'fallback_sms';
    if ((def.primary === 'silent_auth_advanced' || def.primary === 'passkeys') && def.fallback !== 'fallback_sms') {
      progressDelta = 0;
      detectDelta = 48;
      badge = 'BLOCKED';
      arcadeType = 'blocked';
      floatingText = 'ZERO CODE TO STEAL!';
      next.defenseRevealed = true;
      summary = `Hard blocked by ${getOptionById('primary', def.primary).label}! There is no 6-digit code on screen to read aloud, and recovery refuses SMS overrides.`;
      wire = `${stepClock} | VISHING_CALL: requested 6-digit code -> NONE_GENERATED -> SOC ALERT`;
    } else if (def.primary === 'silent_auth' && !isWifiOrVpn && def.fallback !== 'fallback_sms') {
      progressDelta = 0;
      detectDelta = 45;
      badge = 'BLOCKED';
      arcadeType = 'blocked';
      floatingText = 'SIM PROOF FAILED!';
      next.defenseRevealed = true;
      summary = 'Blocked! Help desk pushed an App-Less Silent Auth link straight to the employee HR number. Your VoIP burner failed SIM possession and triggered a hard lock.';
      wire = `${stepClock} | HELP_DESK -> App-Less Silent Auth -> 401 sim_possession_failed -> 422`;
    } else if (canForceSmsFallback) {
      progressDelta = 45;
      detectDelta = 18;
      badge = 'HIT';
      arcadeType = 'breach';
      floatingText = 'VISHING HIT!';
      summary = 'Social engineering worked! You either hit plain SMS/KBA directly or exploited AHT pressure to force an SMS fallback reset.';
      wire = `${stepClock} | VISHING_CALL: SMS fallback / KBA reset triggered -> TOKEN_CAPTURED`;
    } else {
      progressDelta = 35;
      detectDelta = 26;
      badge = 'PARTIAL';
      arcadeType = 'fallback_sms';
      floatingText = 'RCS READ ALOUD!';
      summary = 'Risky hit: the target saw a Verified RCS warning card, raising SOC suspicion, but voice pressure still got them to read the 6 digits aloud.';
      wire = `${stepClock} | TARGET -> Verified RCS OTP -> human read 6 digits aloud (+26% SOC)`;
    }
  } else if (t === 'recovery_hijack') {
    if (!hasSimSwap && (def.primary === 'sms_otp' || def.fallback === 'fallback_sms')) {
      progressDelta = 45;
      detectDelta = 18;
      badge = 'HIT';
      arcadeType = 'breach';
      floatingText = 'RECOVERY HIJACK!';
      summary = 'SMS recovery flow exploited! Without SIM Swap gating or Silent Auth possession checks, automated recovery leaked a valid reset token.';
      wire = `${stepClock} | POST /recovery/sms -> no CAMARA preflight -> TOKEN_REDIRECTED`;
    } else if (hasSimSwap && (def.primary === 'silent_auth' || def.primary === 'silent_auth_advanced' || def.primary === 'passkeys')) {
      progressDelta = 0;
      detectDelta = 48;
      badge = 'BLOCKED';
      arcadeType = 'blocked';
      floatingText = 'RECOVERY GATED!';
      next.defenseRevealed = true;
      summary = 'Hard blocked! Recovery is gated by CAMARA SIM Swap plus phishing-resistant auth. Automated redirect failed immediately.';
      wire = `${stepClock} | POST /recovery -> SIM Swap + ${def.primary} -> 422 provider_blocked`;
    } else {
      progressDelta = 22;
      detectDelta = 30;
      badge = 'PARTIAL';
      arcadeType = 'fallback_sms';
      floatingText = 'PARTIAL TRACTION';
      summary = 'Partial recovery traction, but carrier signals or verified messaging slowed automation and spiked fraud alerts.';
      wire = `${stepClock} | POST /recovery -> partial traction, fraud alert elevated`;
    }
  } else if (t === 'blitz' || t === 'persist') {
    const threshold = t === 'blitz' ? 45 : 40;
    const bonus = t === 'blitz' ? 35 : 30;
    const extraNoise = t === 'blitz' ? 22 : 12;

    if (next.breachProgress >= threshold && (next.socDetection + extraNoise < 100)) {
      const ironcladWall =
        hasSimSwap &&
        !next.hasSwappedSim &&
        (def.primary === 'silent_auth_advanced' || def.primary === 'passkeys' || (def.primary === 'silent_auth' && !isWifiOrVpn)) &&
        def.fallback === 'step_up_block';

      if (ironcladWall && next.breachProgress < 65) {
        progressDelta = 5;
        detectDelta = 40;
        badge = 'BLOCKED';
        arcadeType = 'blocked';
        floatingText = 'FINAL GATE HELD!';
        summary = 'Final device enrollment hit an ironclad SIM Swap + phishing-resistant step-up wall. Session revoked before exfiltration.';
        wire = `${stepClock} | FINAL_BIND -> SIM Swap + ${def.primary} required -> 403 SESSION_REVOKED`;
      } else {
        progressDelta = bonus;
        detectDelta = extraNoise;
        badge = 'BREACH';
        arcadeType = 'win';
        floatingText = 'STACK BROKEN!';
        summary = t === 'blitz'
          ? 'Speed beat incident response! You seized the target inside the real-world window before SOC could lock the line.'
          : 'Quiet persistence locked in! Rogue factors survived long enough to complete the takeover.';
        wire = `${stepClock} | OBJECTIVE_COMPLETE: takeover=TRUE, detection=${Math.min(99, next.socDetection + extraNoise)}%`;
      }
    } else {
      progressDelta = 5;
      detectDelta = 35;
      badge = 'BLOCKED';
      arcadeType = 'loss';
      floatingText = 'ACCOUNT LOCKED!';
      summary = 'Not enough auth bypass leverage entering Phase 3! Final escalation tripped SOC detection and locked the account.';
      wire = `${stepClock} | FINAL_ESCALATION -> insufficient bypass leverage -> 403 ACCOUNT_LOCKED`;
    }
  }

  next.breachProgress = Math.min(100, Math.max(0, next.breachProgress + progressDelta));
  next.socDetection = Math.min(100, Math.max(0, next.socDetection + detectDelta));

  next.log.push({
    turn: state.turn,
    clock: stepClock,
    actor: `Attacker (${turnDef.stage})`,
    badge,
    headline: action.label,
    summary,
    wire
  });

  if (next.socDetection >= 100) {
    next.status = 'lost';
    next.grade = 'BLOCKED';
    next.defenseRevealed = true;
    next.outcomeTitle = 'Operation Burned: Detected & Blocked by Defender';
    next.outcomeSummary = `Your run tripped ${next.socDetection}% SOC detection against ${def.name}. Carrier telemetry and phishing-resistant controls locked the account cold.`;
    next.architectureTakeaway = `Active stack that stopped you: ${getDefenseLabel(def)}. ${scenario.keyLesson}`;
    next.lastEvent = {
      seq: state.lastEvent.seq + 1,
      type: 'loss',
      floatingText: 'OP BURNED!',
      caption: `Attacker locked out at ${stepClock} (${next.socDetection}% SOC detection).`
    };
  } else if (state.turn >= next.maxTurns) {
    next.defenseRevealed = true;
    if (next.breachProgress >= 75) {
      next.status = 'won';
      next.grade = next.socDetection <= 50 ? 'GHOST' : 'BREACH';
      next.outcomeTitle = `Stack Broken (${next.grade}: Objective Seized)`;
      next.outcomeSummary = `You hit ${next.breachProgress}% breach progress at ${stepClock} with ${next.socDetection}% SOC detection against ${def.name}, proving how this fallback or carrier gap folds in production.`;
      next.architectureTakeaway = `How Defender shuts this down without an Ops or CFO rollback: ${scenario.hardenedDefense.summary}. ${scenario.keyLesson}`;
      next.lastEvent = {
        seq: state.lastEvent.seq + 1,
        type: 'win',
        floatingText: 'STACK BROKEN!',
        caption: `Attacker victory at ${stepClock}: ${next.breachProgress}% progress, ${next.socDetection}% SOC risk.`
      };
    } else {
      next.status = 'lost';
      next.grade = 'STALLED';
      next.outcomeTitle = 'Attack Stalled Short of Takeover';
      next.outcomeSummary = `You reached ${next.breachProgress}% progress (75% needed) before the response clock expired. Try Recon in Phase 1 to spot the weakest fallback.`;
      next.architectureTakeaway = `Active defense was: ${getDefenseLabel(def)}. ${scenario.keyLesson}`;
      next.lastEvent = {
        seq: state.lastEvent.seq + 1,
        type: 'loss',
        floatingText: 'TIME EXPIRED',
        caption: `Attacker stalled at ${next.breachProgress}% progress at ${stepClock}.`
      };
    }
  } else {
    next.turn = state.turn + 1;
    next.clock = scenario.clockSteps[next.turn - 1] || stepClock;
    next.lastEvent = {
      seq: state.lastEvent.seq + 1,
      type: arcadeType,
      floatingText,
      caption: `Turn ${state.turn} (${stepClock}): ${badge}. Breach Progress ${next.breachProgress}%, SOC Detection ${next.socDetection}%.`
    };
  }

  return next;
}

export { CONTROL_CATALOG, DEFENDER_OPTIONS, SCENARIOS };
