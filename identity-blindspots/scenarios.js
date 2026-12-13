/*
 * Break the Stack (Identity & Auth Edition) - Data & Tactical Model
 * Vendor-neutral open standards (FIDO2/Passkeys, CAMARA SIM Swap, CAMARA Number Verification,
 * GSMA TS.43 Silent Auth Advanced, Verified RCS OTP, SMS OTP) across 5 real corporate breaches.
 * Pure client-side simulation. Zero em-dashes or en-dashes.
 */

export const CONTROL_CATALOG = [
  {
    id: 'passkeys',
    name: 'Passkeys (FIDO2 / WebAuthn)',
    suite: 'W3C WebAuthn / FIDO2 Standard',
    endpoint: 'navigator.credentials.get() (origin-bound public key)',
    shortDesc: 'Phishing-resistant cryptographic login bound to the real domain and device authenticator. Stops credential stuffing and real-time AiTM proxies cold on primary sign-in.',
    strengths: 'Origin-bound cryptography means a fake domain (like company-okta.com) gets zero valid signature, and there is no 6-digit code to read aloud to a deepfake caller.',
    blindSpots: 'Protects the front door, not Tuesday morning recovery. Drop your phone, call IT Help Desk, or hit "Can not access authenticator," and weak SMS recovery or KBA resets walk straight around your passkey.',
    latency: '~300ms (biometric tap)',
    friction: 'Very Low after enrollment (higher consumer onboarding drop if mandatory-only)',
    costTier: 'Zero per-login telecom fee'
  },
  {
    id: 'sim_swap',
    name: 'SIM Swap Detection',
    suite: 'CAMARA Network API (SIM Swap)',
    endpoint: 'POST /camara/sim-swap/v1/check',
    shortDesc: 'Queries live mobile carrier records to check whether a phone number moved to a new physical SIM or remote eSIM within your lookback window (for example, 72 hours).',
    strengths: 'Catches retail fake-ID SIM swaps and sub-5-minute remote eSIM transfers before you trust any phone-bound login, recovery flow, or high-value wire.',
    blindSpots: 'Returns swapped: false during pure phishing or voice cloning because nobody touched the SIM. Running it on every routine consumer login also blows Procurement unit-cost budgets; scope it to high-risk resets, enrollment, withdrawals, and privileged watch-lists.',
    latency: '~250ms',
    friction: 'Zero (background preflight)',
    costTier: 'Low when risk-scoped; high if run on every login'
  },
  {
    id: 'silent_auth_advanced',
    name: 'Silent Auth Advanced',
    suite: 'GSMA TS.43 (SIM-Based Cryptographic Auth)',
    endpoint: 'POST /ts43/sim-auth/v1/challenge',
    shortDesc: 'Hardware-backed SIM cryptographic challenge-response executed inside the carrier core via GSMA TS.43. Works independently of IP address across cellular, Wi-Fi, and corporate VPN.',
    strengths: 'Zero user-typed codes (defeats AiTM proxies and AI voice clones) and never breaks when remote staff are on office Wi-Fi, airplane Wi-Fi, corporate VPN, or Dual-SIM data.',
    blindSpots: 'Proves the active SIM is present right now, not whether that SIM was stolen 4 minutes ago. Always pair with SIM Swap Detection for recovery, and verify carrier/OS support coverage.',
    latency: '~1.2s',
    friction: 'Zero (invisible SIM handshake)',
    costTier: 'Medium'
  },
  {
    id: 'silent_auth',
    name: 'Silent Auth (App & App-Less)',
    suite: 'CAMARA Number Verification (Cellular IP)',
    endpoint: 'POST /camara/number-verification/v1/verify',
    shortDesc: 'Verifies live SIM possession silently over mobile data, either inside a native mobile app SDK or app-less via a mobile browser redirect / desktop QR scan.',
    strengths: 'Sub-second (~400ms to 3s), zero code typing, works without forcing an app install in app-less browser mode, and defeats AiTM proxies and voice readback on cellular data.',
    blindSpots: 'Requires an active cellular data path on the target SIM. Corporate VPN, airplane/office Wi-Fi, or Dual-SIM phones routing data through SIM 2 break the IP check and drop straight into your fallback channel. Also requires SIM Swap Detection ahead of it.',
    latency: '~400ms - 3s',
    friction: 'Zero on cellular',
    costTier: 'Low-Medium'
  },
  {
    id: 'rcs_otp',
    name: 'Verified RCS OTP',
    suite: 'GSMA RCS Business Messaging (RBM)',
    endpoint: 'POST /messaging/rcs/v1/otp',
    shortDesc: 'Delivers a one-time code from a carrier-vetted business sender with verified logo, checkmark badge, and encrypted IP transport.',
    strengths: 'Stops lookalike smishing spoofing because attackers cannot forge your verified brand badge. Strong branded fallback when silent cellular checks are unavailable on Wi-Fi or Dual-SIM.',
    blindSpots: 'Still displays a human-readable 6-digit code that a panicked employee can type into an AiTM proxy or read aloud to an AI voice clone, and it still routes straight to an attacker phone after a 4-minute eSIM swap.',
    latency: '~1.5s',
    friction: 'Low (autofill code)',
    costTier: 'Low'
  },
  {
    id: 'sms_otp',
    name: 'SMS OTP',
    suite: 'Legacy Telecom Fallback',
    endpoint: 'POST /messaging/sms/v1/otp',
    shortDesc: 'Plaintext 6-digit code over SMS. Near-universal global reach at roughly one cent per message, which is why companies still leave it wired into login and recovery fallbacks.',
    strengths: 'Universal fallback reach and cheap direct per-message unit price on paper.',
    blindSpots: 'No verified sender badge (trivial to spoof), trivially relayed by $20 AiTM proxies or read aloud in vishing calls, exposed to sub-5-minute eSIM swaps, and a magnet for SMS pumping fraud.',
    latency: '~2s - 8s',
    friction: 'Medium (manual code entry)',
    costTier: '~$0.01 / send (until fraud hits)'
  }
];

export const DEFENDER_OPTIONS = {
  preflight: [
    {
      id: 'none',
      label: 'No Carrier Preflight',
      apiTag: 'None',
      cost: 5,
      friction: 0,
      summary: 'Skip CAMARA carrier checks and go straight into authentication or recovery.'
    },
    {
      id: 'sim_swap_scoped',
      label: 'SIM Swap Check: High-Risk Recovery & Watch-List (72h)',
      apiTag: 'CAMARA SIM Swap (Scoped)',
      cost: 18,
      friction: 5,
      summary: 'Run POST /camara/sim-swap/v1/check (maxAge: 72h) on resets, device enrollments, withdrawals, and privileged accounts. Keeps Procurement happy.'
    },
    {
      id: 'sim_swap_every_login',
      label: 'SIM Swap Check: Every Routine Login (72h, Fail-Closed)',
      apiTag: 'CAMARA Strict (All Traffic)',
      cost: 58,
      friction: 22,
      summary: 'Run fail-closed SIM swap + carrier checks on every single routine login and block all NO_COVERAGE lines. Bulletproof against MVNO ports, but expensive at consumer scale.'
    }
  ],
  primary: [
    {
      id: 'sms_otp',
      label: 'SMS OTP',
      apiTag: 'Legacy SMS',
      cost: 8,
      friction: 24,
      summary: 'Plain 6-digit SMS code. Cheap per message, universal reach, zero sender badge, phishable.'
    },
    {
      id: 'rcs_otp',
      label: 'Verified RCS OTP',
      apiTag: 'RBM Verified Sender',
      cost: 16,
      friction: 14,
      summary: 'Verified brand badge + encrypted transport. Cuts lookalike smishing, still exposes a readable 6-digit code.'
    },
    {
      id: 'silent_auth',
      label: 'Silent Auth (App / App-Less Cellular IP)',
      apiTag: 'CAMARA Number Verification',
      cost: 24,
      friction: 6,
      summary: 'Sub-second SIM check over cellular data (mobile SDK or browser/QR redirect). Zero code to phish, but fails on Wi-Fi, VPN, or Dual-SIM data on SIM 2.'
    },
    {
      id: 'silent_auth_advanced',
      label: 'Silent Auth Advanced (GSMA TS.43)',
      apiTag: 'GSMA TS.43 SIM Core',
      cost: 34,
      friction: 6,
      summary: 'Hardware-backed SIM cryptographic challenge inside the carrier core. IP-independent: works seamlessly over Wi-Fi, VPN, Dual-SIM, and cellular with zero codes.'
    },
    {
      id: 'passkeys',
      label: 'Passkeys (FIDO2 / WebAuthn)',
      apiTag: 'FIDO2 / WebAuthn',
      cost: 12,
      friction: 12,
      summary: 'Origin-bound cryptographic login. Crushes phishing proxies and deepfake code readback on primary login, but lives or dies by your recovery fallback.'
    }
  ],
  fallback: [
    {
      id: 'fallback_sms',
      label: 'Silent Auto-Fallback to SMS OTP / KBA Recovery',
      apiTag: 'Fallback -> SMS',
      cost: 6,
      friction: 8,
      summary: 'Whenever Wi-Fi, VPN, Dual-SIM, or lost devices block primary auth, silently drop down to SMS OTP or KBA so nobody complains.'
    },
    {
      id: 'fallback_rcs',
      label: 'Smart Fallback to Verified RCS + Risk Hold on Swap',
      apiTag: 'Fallback -> Verified RCS',
      cost: 14,
      friction: 14,
      summary: 'Step down cleanly on Wi-Fi/Dual-SIM to a branded Verified RCS warning card, while holding codes whenever carrier SIM Swap flags an anomaly.'
    },
    {
      id: 'step_up_block',
      label: 'Hard Block & Manual Step-Up (Zero Phone Fallback)',
      apiTag: '422 Hard Block + Manual ID',
      cost: 22,
      friction: 38,
      summary: 'Refuse all automated phone fallbacks and force manual live ID / ticket review on every failure. Ultra-safe, but spikes friction if primary auth fails on Wi-Fi or consumer logins.'
    }
  ]
};

export const SCENARIOS = [
  {
    id: 'sec-2024',
    title: 'SEC @SECGov Account Hijack',
    year: 'January 2024',
    category: 'SIM Swap & Account Recovery',
    targetOrg: 'U.S. Securities and Exchange Commission (@SECGov)',
    targetVolume: 'low', // small privileged watch-list, strict carrier checks do not blow CFO budget
    arcadeTheme: 'tower',
    clockSteps: ['T+00:00', 'T+07:40', 'T+14:55'],
    clockLabel: '15-Minute Market Window',
    networkContext: 'Cellular carrier line (retail fake-ID SIM swap moved the staffer number to a burner iPhone; victim phone dropped to SOS mode).',
    realWorldSummary: 'On January 9, 2024, conspirators printed a fake ID, walked into a retail carrier store, and SIM-swapped the mobile number tied to @SECGov. With MFA disabled and phone recovery open, they reset credentials and posted a fake spot Bitcoin ETF approval. Bitcoin spiked over $1,000 before falling over $2,000 once corrected. Co-conspirator Eric Council Jr. was later sentenced to 14 months in federal prison.',
    keyLesson: 'Even Passkeys, Verified RCS OTP, and Silent Auth fail if account recovery trusts a freshly swapped SIM. A single CAMARA SIM Swap check ahead of recovery stops the takeover before a code or silent handshake runs.',
    networkCondition: {
      isWifiOrVpn: false,
      isSimSwapped: true,
      swapAgeText: '18 minutes ago',
      dualSimEdge: false
    },
    historicalDefense: {
      name: 'Historical SEC Posture (Jan 2024)',
      preflight: 'none',
      primary: 'sms_otp',
      fallback: 'fallback_sms',
      summary: 'No SIM swap check, plain SMS recovery wide open to whoever holds the line.'
    },
    hardenedDefense: {
      name: 'Hardened Open-Standards Stack',
      preflight: 'sim_swap_scoped',
      primary: 'passkeys',
      fallback: 'step_up_block',
      summary: 'CAMARA SIM Swap (72h) preflight + FIDO2 Passkeys + hard block on phone recovery during swaps.'
    },
    defenderBrief: 'You own authentication and recovery for @SECGov minutes before the spot Bitcoin ETF window. Conspirators already hold a staffer PII and just swapped their mobile line at a retail carrier store.',
    hackerBrief: 'You are running the @SECGov takeover crew. You printed a fake ID, moved the staffer mobile number to a fresh iPhone, and have under 15 minutes before the victim notices SOS mode. Seize the feed.',
    defenderWave2: {
      blockedContext: 'T+07:40: Your CAMARA SIM Swap preflight flagged swapped: true (changed 18 minutes ago) and returned 422 provider_blocked. The crew pivots: they call comms ops pretending to be the traveling staffer and demand a one-time phone reset.',
      breachedContext: 'T+07:40: With no SIM Swap preflight, the carrier handed the number to the attacker iPhone 18 minutes ago. Your recovery path just routed straight to the attacker active SIM! A password reset is in flight.',
      choices: [
        {
          id: 'freeze_and_stepup',
          label: 'Enforce 422 Recovery Hold & Verify Staffer Out-of-Band via Agency Manager',
          apiAction: 'HTTP 422 sim_swap_hold + revoke reset tokens',
          effect: 'strong',
          frictionDelta: 8,
          costDelta: 0,
          detail: 'You suppress every SMS, RCS, and silent phone fallback while swapped is true and verify the real employee through an independent agency channel.',
          wire: 'T+07:40 | HTTP/1.1 422 Unprocessable Entity\n{"error":"provider_blocked","reason":"sim_swap_detected_18m_ago","fallback_suppressed":true}'
        },
        {
          id: 'send_rcs_check',
          label: 'Send a Verified RCS Approval Card to the Phone Number Instead of SMS',
          apiAction: 'POST /messaging/rcs/v1/otp (verified brand badge)',
          effect: 'weak_sim',
          frictionDelta: 0,
          costDelta: 5,
          detail: 'Plot twist: Verified RCS displays your official agency badge, but RCS still routes to the active phone number. The attacker hijacked SIM receives the Verified RCS card and taps Approve.',
          wire: 'T+07:40 | POST /messaging/rcs/v1/otp -> 202 Accepted\n{"verified_sender":true,"warning":"routed_to_swapped_sim_18m_old"}'
        },
        {
          id: 'allow_sms_fallback',
          label: 'Override the Hold and Fire an SMS Reset Code so Staff Can Post on Time',
          apiAction: 'POST /messaging/sms/v1/otp',
          effect: 'fail',
          frictionDelta: -5,
          costDelta: 2,
          detail: 'Ops caves to deadline pressure and fires a plaintext SMS code directly into the attacker burner phone.',
          wire: 'T+07:40 | POST /messaging/sms/v1/otp -> 202 Accepted\n{"status":"delivered_to_attacker_sim"}'
        }
      ]
    },
    defenderWave3: {
      prompt: 'T+14:55 (Market Close): A final automated takeover attempt hits @SECGov from a residential proxy right as the victim notices their phone has zero bars.',
      choices: [
        {
          id: 'lock_account_passkey',
          label: 'Require Clean 72h SIM-Swap Status Plus Hardware FIDO2 Passkey to Unlock Recovery',
          effect: 'strong',
          frictionDelta: 5,
          costDelta: 0,
          detail: 'Automated phone recovery stays frozen until the carrier restores the legitimate SIM and the staffer re-authenticates with a hardware passkey.',
          wire: 'T+14:55 | POLICY: recovery_locked=true, sim_swap_hold=72h, fido2_required=true -> ATTACK_NEUTRALIZED'
        },
        {
          id: 'recheck_silent_only',
          label: 'Run Standalone CAMARA Silent Auth Without SIM Swap Gating',
          effect: 'fail',
          frictionDelta: 0,
          costDelta: 5,
          detail: 'The attacker is sitting on cellular data with the swapped SIM. Standalone Silent Auth proves the active SIM matches the number and lets them straight in.',
          wire: 'T+14:55 | POST /camara/number-verification/v1/verify -> 200 OK {"devicePhoneNumberVerified":true,"sim_swap_checked":false}'
        },
        {
          id: 'trust_session',
          label: 'Stay Passive and Log the Session for Forensics',
          effect: 'fail',
          frictionDelta: 0,
          costDelta: 0,
          detail: 'Ninety seconds later the fake Bitcoin ETF post goes live. Markets whip billions of dollars before comms pulls the plug.',
          wire: 'T+14:55 | POST /2/tweets -> 201 Created {"text":"Today the SEC grants approval for #Bitcoin ETFs..."}'
        }
      ]
    },
    hackerTurns: [
      {
        stage: 'Phase 1 (T+00:00): Recon & Carrier Swap',
        prompt: 'You have the staffer name, DOB, and phone number. Start the clock.',
        actions: [
          {
            id: 'retail_sim_swap',
            label: 'Execute Retail SIM Swap with Fake ID (Move Line to Burner iPhone)',
            tacticType: 'sim_swap',
            noise: 25,
            desc: 'Walk into a carrier retail store with a printed fake ID and move the line onto your SIM.'
          },
          {
            id: 'smishing_link',
            label: 'Blast Spoofed "Security Alert" Smishing Text to Fake Login Portal',
            tacticType: 'smishing',
            noise: 30,
            desc: 'Try phishing the staffer directly instead of touching the carrier.'
          },
          {
            id: 'probe_recovery',
            label: 'Quietly Probe Account Recovery Endpoint First (Recon)',
            tacticType: 'recon',
            noise: 10,
            desc: 'Map whether the target runs Passkeys, SIM Swap checks, or open SMS recovery before moving.'
          }
        ]
      },
      {
        stage: 'Phase 2 (T+07:40): Beat Recovery Auth',
        prompt: 'You are at the password reset gate with 7 minutes left on the clock.',
        actions: [
          {
            id: 'intercept_on_swapped_sim',
            label: 'Trigger Phone Reset & Capture SMS / Verified RCS / Silent Check on Swapped SIM',
            tacticType: 'sim_swap_exploit',
            noise: 25,
            desc: 'Even Verified RCS and standalone Silent Auth route straight to your swapped SIM if SIM Swap Detection is off.'
          },
          {
            id: 'social_override_desk',
            label: 'Call Agency Comms Ops Posing as Locked-Out Staffer to Force SMS Fallback',
            tacticType: 'vishing',
            noise: 35,
            desc: 'Pressure ops with deadline urgency to override network holds.'
          },
          {
            id: 'wifi_downgrade_proxy',
            label: 'Route Reset Over VPN / AiTM Proxy to Force Cellular Silent Auth Downgrade',
            tacticType: 'aitm_vpn',
            noise: 25,
            desc: 'Exploit IP-based Silent Auth if it falls back to SMS.'
          }
        ]
      },
      {
        stage: 'Phase 3 (T+14:55): Seize the Feed',
        prompt: 'Last 60 seconds before the staffer realizes their phone went to SOS.',
        actions: [
          {
            id: 'fast_post_etf',
            label: 'Publish Fake Bitcoin ETF Approval Immediately',
            tacticType: 'blitz',
            noise: 30,
            desc: 'Strike inside the sub-15-minute window for maximum speed.'
          },
          {
            id: 'swap_backup_email',
            label: 'Change Backup Email & Enroll Rogue MFA First',
            tacticType: 'persist',
            noise: 20,
            desc: 'Lower alert spike while locking out the real owner.'
          }
        ]
      }
    ]
  },
  {
    id: 'twilio-2022',
    title: '0ktapus Cloud Workforce Smishing',
    year: 'August 2022',
    category: 'Smishing + AiTM Proxy over VPN & Dual-SIM',
    targetOrg: 'Cloud Communications Workforce SSO (Twilio / 130+ Targets)',
    targetVolume: 'medium',
    arcadeTheme: 'cloud',
    clockSteps: ['T+00:00', 'T+03:10', 'T+08:25'],
    clockLabel: 'Real-Time AiTM Relay Window',
    networkContext: 'Remote staff on home Wi-Fi, corporate VPN, and Dual-SIM work/personal phones (data on SIM 2). IP-based cellular Silent Auth fails here without GSMA TS.43 or Passkeys.',
    realWorldSummary: 'In August 2022, the 0ktapus campaign blasted SMS phishing texts posing as IT ("password expired / schedule changed") pointing to fake Okta portals across 130+ organizations, including Twilio (209 customers accessed, 93 Authy accounts hit, ~1,900 Signal users exposed). In the exact same campaign, Cloudflare stopped the attack cold with origin-bound FIDO2 hardware keys.',
    keyLesson: 'Origin-bound FIDO2 Passkeys and GSMA TS.43 Silent Auth Advanced defeat real-time AiTM proxies over Wi-Fi, VPN, and Dual-SIM. Standard IP-based Silent Auth either falls back to SMS (breach) or locks out every remote VPN employee (IT Ops rollback).',
    networkCondition: {
      isWifiOrVpn: true,
      isSimSwapped: false,
      swapAgeText: 'No recent swap',
      dualSimEdge: true
    },
    historicalDefense: {
      name: 'Historical Workforce Stack (Aug 2022)',
      preflight: 'none',
      primary: 'sms_otp',
      fallback: 'fallback_sms',
      summary: 'Password + SMS/OTP codes with spoofable IT text alerts.'
    },
    hardenedDefense: {
      name: 'Hardened Open-Standards Stack',
      preflight: 'sim_swap_scoped',
      primary: 'passkeys',
      fallback: 'fallback_rcs',
      summary: 'FIDO2 Passkeys (or GSMA TS.43 Silent Auth Advanced) + scoped SIM Swap preflight + Verified RCS / recovery gating (zero SMS downgrade).'
    },
    defenderBrief: 'Remote engineers log in over home Wi-Fi, corporate VPN, and Dual-SIM phones (personal data on SIM 2). The 0ktapus group just launched lookalike SSO domains and mass IT smishing texts. Stop the breach without locking out your remote VPN workforce.',
    hackerBrief: 'You run the 0ktapus reverse-proxy phishing kit with 400 employee numbers and a live spoofed SSO login page. Capture a session cookie before IT locks down remote logins.',
    defenderWave2: {
      blockedContext: 'T+03:10: Your primary layer held Wave 1 cleanly (either Passkeys rejected the fake domain or TS.43 ran silently over VPN with zero codes). Now 0ktapus pivots: they send a second urgent lure telling staff to stay on VPN and click "Can not use passkey / Text me a code".',
      breachedContext: 'T+03:10: An engineer on home Wi-Fi + VPN clicked the lookalike SSO link. Because your stack handed out a readable code (or IP-based Silent Auth broke on VPN/Dual-SIM and dropped to SMS), the AiTM proxy just grabbed a live session token.',
      choices: [
        {
          id: 'enforce_ts43_or_passkey_only',
          label: 'Disable SMS Downgrade & Require Passkeys or GSMA TS.43 Over VPN/Wi-Fi',
          apiAction: 'FIDO2 origin check / POST /ts43/sim-auth/v1/challenge (IP-agnostic)',
          effect: 'strong',
          frictionDelta: 5,
          costDelta: 5,
          detail: 'Both FIDO2 Passkeys and GSMA TS.43 work cleanly over home Wi-Fi, VPN, and Dual-SIM with zero codes to relay. Remote staff stay productive and the proxy gets nothing.',
          wire: 'T+03:10 | POST /ts43/sim-auth/v1/challenge -> 200 Verified\n{"transport":"wifi_vpn_dual_sim_agnostic","otp_exposed":false,"aitm_relay":"IMPOSSIBLE"}'
        },
        {
          id: 'push_rcs_alert',
          label: 'Keep OTPs Active but Enforce Verified RCS Business Sender Only',
          apiAction: 'POST /messaging/rcs/v1/otp (verified IT badge)',
          effect: 'partial',
          frictionDelta: 8,
          costDelta: 5,
          detail: 'The verified corporate RCS badge helps most staff spot fake smishing texts, but a stressed engineer who still lands on the AiTM proxy can still type the 6 digits in.',
          wire: 'T+03:10 | POST /messaging/rcs/v1/otp -> 202 Accepted\n{"verified_sender":true,"code_still_human_readable":true}'
        },
        {
          id: 'keep_sms_fallback',
          label: 'Keep Auto-Fallback to SMS Enabled so VPN Users Never Open Tickets',
          apiAction: 'Workflow fallback -> SMS OTP',
          effect: 'fail',
          frictionDelta: -5,
          costDelta: 2,
          detail: 'Every VPN and Dual-SIM user drops straight into SMS fallback. 0ktapus relays the 6-digit SMS code in under 8 seconds.',
          wire: 'T+03:10 | EVENT: silent_auth_failed (vpn_dual_sim) -> fallback: sms -> AITM_SESSION_MINTED'
        }
      ]
    },
    defenderWave3: {
      prompt: 'T+08:25: Attackers attempt to register a rogue second MFA authenticator inside the employee profile to lock in persistence.',
      choices: [
        {
          id: 'bind_sim_and_revoke',
          label: 'Gate New Device Enrollment on Passkey/TS.43 Plus Scoped CAMARA SIM Swap Check',
          effect: 'strong',
          frictionDelta: 4,
          costDelta: 4,
          detail: 'Stolen passwords alone cannot enroll a new device. The phishing proxy fails origin-bound FIDO2 / TS.43 validation and the session is revoked.',
          wire: 'T+08:25 | ENROLL_GATE: sim_swap=false, origin_bound_proof=FAILED_ON_PROXY -> 403 DENIED'
        },
        {
          id: 'sim_swap_only_gate',
          label: 'Gate Enrollment on CAMARA SIM Swap Detection Alone',
          effect: 'fail',
          frictionDelta: 0,
          costDelta: 4,
          detail: 'SIM Swap returns swapped: false because 0ktapus never touched the employee SIM. They phished the session directly. Rogue device binds cleanly.',
          wire: 'T+08:25 | POST /camara/sim-swap/v1/check -> 200 OK {"swapped":false} -> ROGUE_DEVICE_ALLOWED'
        },
        {
          id: 'sms_confirm_enroll',
          label: 'Send an SMS Confirmation Code to Approve the New Device',
          effect: 'fail',
          frictionDelta: 5,
          costDelta: 2,
          detail: 'The AiTM proxy prompts the victim for "one final confirmation code" and registers the attacker authenticator.',
          wire: 'T+08:25 | POST /messaging/sms/v1/otp -> relayed -> ROGUE_DEVICE_REGISTERED'
        }
      ]
    },
    hackerTurns: [
      {
        stage: 'Phase 1 (T+00:00): Smishing Lure',
        prompt: 'You have 400 employee numbers and a lookalike SSO domain live. Open the attack.',
        actions: [
          {
            id: 'sms_it_lure',
            label: 'Blast Spoofed IT Smishing Texts ("Password Expires Today") to AiTM Proxy',
            tacticType: 'smishing_aitm',
            noise: 25,
            desc: 'Classic 0ktapus move: unverified SMS pointing to a reverse proxy that steals password + OTP live.'
          },
          {
            id: 'sim_swap_dev',
            label: 'Skip Smishing and Attempt Direct eSIM Swap on One Support Engineer',
            tacticType: 'sim_swap',
            noise: 35,
            desc: 'Attack the carrier line directly instead of the inbox.'
          },
          {
            id: 'recon_sso',
            label: 'Probe SSO Login Flow First to Detect Passkeys, RCS, or Silent Auth',
            tacticType: 'recon',
            noise: 10,
            desc: 'Uncover the exact auth stack and fallback path before burning stealth.'
          }
        ]
      },
      {
        stage: 'Phase 2 (T+03:10): Break the Auth Layer',
        prompt: 'An engineer on home Wi-Fi + corporate VPN entered credentials on your proxy. Bypass MFA.',
        actions: [
          {
            id: 'relay_otp_live',
            label: 'Relay Live 6-Digit OTP Through AiTM Reverse Proxy',
            tacticType: 'aitm_phish',
            noise: 20,
            desc: 'Crushes SMS OTP, partially hits RCS OTP; hard-blocked by Passkeys and Silent Auth Advanced.'
          },
          {
            id: 'force_vpn_fallback',
            label: 'Exploit Corporate VPN & Dual-SIM to Break IP-Based Silent Auth Into SMS Fallback',
            tacticType: 'wifi_downgrade',
            noise: 20,
            desc: 'Forces standard cellular Silent Auth to fail over VPN/Dual-SIM and drop to SMS. Fails against TS.43 and Passkeys.'
          },
          {
            id: 'esim_pivot',
            label: 'Pivot to Recovery Flow via Emergency eSIM Swap',
            tacticType: 'sim_swap_exploit',
            noise: 35,
            desc: 'Walks straight around Passkeys if recovery lacks SIM Swap Detection!'
          }
        ]
      },
      {
        stage: 'Phase 3 (T+08:25): Persistence & Customer Access',
        prompt: 'Lock in access to internal customer support consoles.',
        actions: [
          {
            id: 'register_rogue_mfa',
            label: 'Enroll Rogue Authenticator & Pull Customer Support Console',
            tacticType: 'persist',
            noise: 25,
            desc: 'Keeps access alive even after the employee closes their browser.'
          },
          {
            id: 'fast_cookie_exfil',
            label: 'Use Stolen Session Cookie Immediately to Dump Customer Directory',
            tacticType: 'blitz',
            noise: 30,
            desc: 'Skip enrollment and race SOC revocation.'
          }
        ]
      }
    ]
  },
  {
    id: 'mgm-2023',
    title: 'MGM Resorts Help-Desk MFA Reset',
    year: 'September 2023',
    category: 'Vishing, Help Desk AHT & Recovery Blind Spot',
    targetOrg: 'Hospitality Enterprise IT Service Desk (Okta Super Admin)',
    targetVolume: 'low',
    arcadeTheme: 'desk',
    clockSteps: ['T+00:00', 'T+04:30', 'T+10:00'],
    clockLabel: '10-Minute Help-Desk Call',
    networkContext: 'Primary login already enforces Passkeys, so the imposter walks around the front door to Tier-1 IT Help Desk claiming they smashed their phone at Heathrow.',
    realWorldSummary: 'In September 2023, Scattered Spider scouted an MGM employee on LinkedIn and spent ~10 minutes on the phone with IT support convincing the agent to reset MFA factors. Attackers escalated to Okta Super Admin and Azure, pulling casino floors, digital room keys, and booking systems offline for ~10 days at an estimated ~$100M EBITDAR hit.',
    keyLesson: 'Passkeys fix primary login, not Tuesday morning help-desk recovery. Stopping vishing takes telecom checks (SIM Swap + Line Type/Call Forwarding + App-Less Silent Auth link) PLUS process hardening (kill KBA, manager callback when a phone is truly dead, 1-hour TAP, and zero AHT penalty).',
    networkCondition: {
      isWifiOrVpn: false,
      isSimSwapped: false,
      swapAgeText: 'No recent swap',
      dualSimEdge: false
    },
    historicalDefense: {
      name: 'Historical Help-Desk Flow (Sept 2023)',
      preflight: 'none',
      primary: 'sms_otp',
      fallback: 'fallback_sms',
      summary: 'KBA (LinkedIn facts) + pressured AHT help-desk MFA wipe with zero silent carrier proof.'
    },
    hardenedDefense: {
      name: 'Hardened Open-Standards + Process Stack',
      preflight: 'sim_swap_scoped',
      primary: 'silent_auth',
      fallback: 'step_up_block',
      summary: 'CAMARA SIM Swap + Line Type / Call Forwarding + App-Less Silent Auth to HR number + manager callback / 1h TAP for dead phones.'
    },
    defenderBrief: 'Your CISO already deployed FIDO2 Passkeys on primary login, so attackers pivoted to Tier-1 IT Help Desk. A smooth caller using LinkedIn OSINT just dialed in claiming their phone broke before an executive meeting. Stop the takeover without blowing Help Desk Average Handle Time (AHT).',
    hackerBrief: 'You are Scattered Spider. Primary Passkey login blocked your phish, so you pulled an admin profile from LinkedIn and dialed Tier-1 IT support. Exploit KBA and 6-minute AHT ticket pressure to get MFA reset.',
    defenderWave2: {
      blockedContext: 'T+04:30: Your App-Less Silent Auth verification link + Line Type / Call Forwarding check exposed that the caller is dialing from a VoIP burner and cannot prove SIM possession! Now they pull the classic dead-phone twist: "My phone literally shattered at Heathrow, I can not tap any link! Reset my MFA or send an SMS to my loaner!"',
      breachedContext: 'T+04:30: LinkedIn facts passed KBA and the agent rushed under 6-minute AHT targets (or Passkeys had no help-desk recovery guard). The caller is seconds from receiving a permanent MFA wipe link.',
      choices: [
        {
          id: 'process_bolster_tap',
          label: 'Kill KBA: Require Pre-Registered Manager Callback + 1-Hour Time-Boxed TAP (Waive AHT Penalty)',
          apiAction: 'Network checks failed (dead phone) -> Process Bolster + 1h TAP',
          effect: 'strong',
          frictionDelta: 10,
          costDelta: 4,
          detail: 'Where APIs stop (a genuinely smashed phone), process takes over: kill KBA, call back the employee pre-registered manager, waive agent AHT penalties on high-risk resets, and issue only a 1-hour Temporary Access Pass instead of a permanent MFA wipe.',
          wire: 'T+04:30 | LINE_TYPE: VoIP_Burner | CALL_FWD: flagged | SILENT_AUTH: unavailable\nPROCESS_BOLSTER: kba=DISABLED, manager_callback=REQUIRED, aht_penalty=WAIVED, tap_ttl=60m'
        },
        {
          id: 'send_rcs_warning_registered',
          label: 'Push Verified RCS Alert Card to HR Number Only (No Manager Callback Policy)',
          apiAction: 'POST /messaging/rcs/v1/otp (IT Help Desk alert)',
          effect: 'partial',
          frictionDelta: 6,
          costDelta: 4,
          detail: 'The real employee gets a Verified RCS warning and alerts SOC, which helps if their phone is alive, but leaves agents unscripted when callers claim a dead handset under AHT pressure.',
          wire: 'T+04:30 | POST /messaging/rcs/v1/otp -> 202 Accepted {"verified_sender":"IT_HelpDesk","user_action":"DENY"}'
        },
        {
          id: 'issue_sms_loaner',
          label: 'Accept KBA Answers & Send SMS Reset to Caller Loaner to Hit 6-Minute AHT',
          apiAction: 'POST /messaging/sms/v1/otp (caller-supplied number)',
          effect: 'fail',
          frictionDelta: -10,
          costDelta: 2,
          detail: 'The agent hits their 6-minute AHT bonus and hands Okta Super Admin straight to the imposter.',
          wire: 'T+04:30 | HELP_DESK: kba_passed=true -> POST /messaging/sms/v1/otp -> MFA_WIPED_BY_IMPOSTER'
        }
      ]
    },
    defenderWave3: {
      prompt: 'T+10:00: A second urgent ticket hits the queue claiming the same admin just activated a replacement eSIM at an airport kiosk and wants Super Admin recovery.',
      choices: [
        {
          id: 'require_sim_clear_and_inperson',
          label: 'Enforce 72h SIM-Swap Freeze + Live Video ID Check Against HR Photo for Privileged Roles',
          effect: 'strong',
          frictionDelta: 6,
          costDelta: 4,
          detail: 'Privileged watch-list policy freezes self-service and phone resets for 72h after any SIM change and requires live video ID against HR records. Attack shut down.',
          wire: 'T+10:00 | WATCHLIST: Okta_Super_Admin -> sim_swap_freeze=72h, video_hr_check=REQUIRED -> BLOCKED'
        },
        {
          id: 'allow_callback_sms',
          label: 'Call the Ticket Number Back and Confirm With an SMS Code',
          effect: 'fail',
          frictionDelta: 0,
          costDelta: 2,
          detail: 'Calling back a caller-supplied or SIM-swapped number simply proves you are talking to the attacker handset.',
          wire: 'T+10:00 | HELP_DESK: callback_override=TRUE -> OKTA_SUPER_ADMIN_GRANTED'
        },
        {
          id: 'rcs_code_readback',
          label: 'Send Verified RCS Code to HR Number and Ask Caller to Read It Back',
          effect: 'fail',
          frictionDelta: 5,
          costDelta: 2,
          detail: 'Code readback is broken if the attacker runs a parallel vishing call or swapped the eSIM.',
          wire: 'T+10:00 | POST /messaging/rcs/v1/otp -> code_read_aloud -> MFA_ENROLLED'
        }
      ]
    },
    hackerTurns: [
      {
        stage: 'Phase 1 (T+00:00): Walk Around the Passkey Door',
        prompt: 'Primary FIDO2 Passkey login blocked your phish. Pivot to Tier-1 IT Help Desk.',
        actions: [
          {
            id: 'vishing_kba_call',
            label: 'Dial IT Help Desk with LinkedIn OSINT ("Smashed My Phone at Heathrow")',
            tacticType: 'vishing',
            noise: 20,
            desc: 'Exploit KBA questions and 6-minute AHT ticket pressure to demand an MFA reset.'
          },
          {
            id: 'preemptive_esim_swap',
            label: 'Run a 4-Minute eSIM Swap on the Admin Line Before Calling Support',
            tacticType: 'sim_swap',
            noise: 30,
            desc: 'Seize the carrier number first so SMS, RCS, or standalone App-Less Silent Auth lands on your burner.'
          },
          {
            id: 'probe_helpdesk_policy',
            label: 'Make a Low-Stakes Pretext Call to Map Help-Desk Verification Rules (Recon)',
            tacticType: 'recon',
            noise: 10,
            desc: 'Discover whether agents rely on KBA/SMS or enforce App-Less Silent Auth + SIM Swap.'
          }
        ]
      },
      {
        stage: 'Phase 2 (T+04:30): Break Verification Under Pressure',
        prompt: 'The help-desk agent pulls up the admin account. Push for the MFA wipe.',
        actions: [
          {
            id: 'request_loaner_sms',
            label: 'Pressure Agent Under AHT Clock to Send SMS Fallback to "Loaner Phone"',
            tacticType: 'helpdesk_override',
            noise: 25,
            desc: 'Bypasses weak help desks that allow phone overrides; crushed by hard block + manager callback policy.'
          },
          {
            id: 'pass_on_swapped_sim',
            label: 'Tap the App-Less Silent Auth Link / Code Directly on Your Swapped eSIM',
            tacticType: 'sim_swap_exploit',
            noise: 25,
            desc: 'Beats Silent Auth, RCS, and SMS if SIM Swap Detection is off; instantly trips 422 if SIM Swap is active.'
          },
          {
            id: 'parallel_vishing_code',
            label: 'Call the Real Admin Posing as IT Sec to Trick Them Into Reading the OTP',
            tacticType: 'vishing_code',
            noise: 30,
            desc: 'Works against readable SMS or RCS codes; useless against Silent Auth or Passkeys (no code exists).'
          }
        ]
      },
      {
        stage: 'Phase 3 (T+10:00): Super Admin Escalation',
        prompt: 'Ten minutes on the phone. Lock in Okta Super Admin and cloud federation.',
        actions: [
          {
            id: 'bind_okta_superadmin',
            label: 'Enroll Rogue Authenticator & Elevate to Okta Super Admin Immediately',
            tacticType: 'blitz',
            noise: 30,
            desc: 'Fast takeover before SOC notices.'
          },
          {
            id: 'stealth_sync_agent',
            label: 'Clone Identity Federation Token Quietly for Later Staging',
            tacticType: 'persist',
            noise: 20,
            desc: 'Lower alert noise while holding persistent admin access.'
          }
        ]
      }
    ]
  },
  {
    id: 'retool-2023',
    title: 'Retool Smishing + AI Voice Clone',
    year: 'August 2023',
    category: 'Deepfake Vishing + Office Wi-Fi Trap',
    targetOrg: 'Cloud Engineering SSO & Workspace (27 Crypto Tenants)',
    targetVolume: 'medium',
    arcadeTheme: 'voice',
    clockSteps: ['T+00:00', 'T+02:50', 'T+07:15'],
    clockLabel: 'Deepfake Call Window',
    networkContext: 'Engineer sitting inside the office on corporate Wi-Fi (no cellular IP path) during an active Okta migration.',
    realWorldSummary: 'In August 2023, attackers sent IT-themed payroll smishing texts during an Okta migration. After one engineer entered credentials on a fake portal, an attacker called using an AI voice clone mimicking a real coworker with office layout details and talked the engineer into reading out an extra OTP. That exposed cloud-synced authenticator seeds and compromised 27 crypto customers.',
    keyLesson: 'An AI voice clone defeats every channel that displays a readable 6-digit code (both SMS OTP and Verified RCS OTP). On office Wi-Fi, IP-based Silent Auth falls back unless you run FIDO2 Passkeys or GSMA TS.43 Silent Auth Advanced.',
    networkCondition: {
      isWifiOrVpn: true,
      isSimSwapped: false,
      swapAgeText: 'No recent swap',
      dualSimEdge: false
    },
    historicalDefense: {
      name: 'Historical Migration Stack (Aug 2023)',
      preflight: 'none',
      primary: 'sms_otp',
      fallback: 'fallback_sms',
      summary: 'Readable OTP codes during SSO migration plus cloud-synced authenticator backup.'
    },
    hardenedDefense: {
      name: 'Hardened Open-Standards Stack',
      preflight: 'sim_swap_scoped',
      primary: 'silent_auth_advanced',
      fallback: 'fallback_rcs',
      summary: 'GSMA TS.43 Silent Auth Advanced (or FIDO2 Passkeys) over office Wi-Fi with zero readable codes + scoped SIM Swap preflight.'
    },
    defenderBrief: 'Engineers are working on office Wi-Fi mid-SSO migration. Threat actors trained an AI voice clone on a coworker conference talk and built a spoofed migration portal. Stop the deepfake without locking out your office Wi-Fi staff.',
    hackerBrief: 'You cloned a coworker voice from YouTube and mapped the office floor plan. Combine a migration smishing text with a live AI voice call to extract MFA and hijack cloud-synced authenticator seeds.',
    defenderWave2: {
      blockedContext: 'T+02:50: Wave 1 held (origin-bound Passkeys rejected the fake portal or GSMA TS.43 verified silently over office Wi-Fi with zero codes). Now the attacker places a dead-ringer AI coworker voice call pressuring the engineer to read back a 6-digit sync code.',
      breachedContext: 'T+02:50: The engineer hit the spoofed portal on office Wi-Fi. Because your stack generated a readable code (or IP-based Silent Auth broke on office Wi-Fi and dropped to SMS), the AI voice clone is on the line asking for those 6 digits.',
      choices: [
        {
          id: 'ts43_zero_code',
          label: 'Enforce Zero-Code Auth (FIDO2 Passkeys or GSMA TS.43) Over Office Wi-Fi',
          apiAction: 'WebAuthn / POST /ts43/sim-auth/v1/challenge (zero code on screen)',
          effect: 'strong',
          frictionDelta: 4,
          costDelta: 5,
          detail: 'There is literally no 6-digit code on screen to read aloud to the AI voice clone, and both Passkeys and TS.43 run natively over office Wi-Fi without locking out legitimate engineers.',
          wire: 'T+02:50 | POST /ts43/sim-auth/v1/challenge -> 200 Verified\n{"wifi_compatible":true,"human_readable_code":null,"deepfake_extractable":false}'
        },
        {
          id: 'rcs_anti_vishing_card',
          label: 'Keep OTPs but Add "Never Read Aloud" Warning Inside Verified RCS Card',
          apiAction: 'POST /messaging/rcs/v1/otp (anti-vishing copy)',
          effect: 'partial',
          frictionDelta: 5,
          costDelta: 4,
          detail: 'Verified RCS warning text slows casual scammers, but under pressure from a realistic coworker voice clone, a panicked engineer still reads the 6 digits aloud.',
          wire: 'T+02:50 | POST /messaging/rcs/v1/otp -> 202 Accepted {"code_present":true,"vishing_risk":"HIGH"}'
        },
        {
          id: 'sms_fallback_office',
          label: 'Fall Back to SMS OTP Because Office Wi-Fi Broke IP-Based Silent Auth',
          apiAction: 'Fallback -> POST /messaging/sms/v1/otp',
          effect: 'fail',
          frictionDelta: -5,
          costDelta: 2,
          detail: 'The 6-digit SMS pops up on the lock screen. The engineer reads it straight to the AI voice clone.',
          wire: 'T+02:50 | EVENT: office_wifi_no_cellular_ip -> fallback: sms -> CODE_READ_TO_DEEPFAKE'
        }
      ]
    },
    defenderWave3: {
      prompt: 'T+07:15: Attacker tries to bind a rogue device into Google Workspace to export cloud-synced TOTP seeds.',
      choices: [
        {
          id: 'hardware_ts43_lock',
          label: 'Disable Cloud-Synced TOTP Exports & Require Passkey / TS.43 + SIM Swap for Device Binds',
          effect: 'strong',
          frictionDelta: 6,
          costDelta: 4,
          detail: 'No single session hijack can dump synced MFA seeds, and new device binds require origin-bound Passkey or TS.43 SIM proof plus clean SIM Swap telemetry.',
          wire: 'T+07:15 | DEVICE_BIND: origin_proof=FAILED -> 403 DENIED, session_revoked=true'
        },
        {
          id: 'cellular_silent_retry',
          label: 'Retry IP-Based Silent Auth With SMS Fallback on Office Wi-Fi',
          effect: 'fail',
          frictionDelta: 0,
          costDelta: 4,
          detail: 'Still on office Wi-Fi! IP-based Silent Auth fails again and drops straight to SMS, handing the enrollment code to the voice clone.',
          wire: 'T+07:15 | POST /camara/number-verification/v1/verify -> 422 wifi_ip -> fallback: sms -> ENROLLED'
        },
        {
          id: 'sim_swap_check_only',
          label: 'Approve Device Bind Because CAMARA SIM Swap Returned Clean',
          effect: 'fail',
          frictionDelta: 0,
          costDelta: 4,
          detail: 'Nobody swapped the SIM; they cloned a coworker voice. SIM Swap alone misses vishing completely.',
          wire: 'T+07:15 | POST /camara/sim-swap/v1/check -> 200 OK {"swapped":false} -> BIND_ALLOWED'
        }
      ]
    },
    hackerTurns: [
      {
        stage: 'Phase 1 (T+00:00): Migration Smish',
        prompt: 'Engineers are on office Wi-Fi mid-SSO migration. Start the attack.',
        actions: [
          {
            id: 'payroll_smish',
            label: 'Send Urgent "Open Enrollment / SSO Migration" SMS to Spoofed Portal',
            tacticType: 'smishing_aitm',
            noise: 20,
            desc: 'Exploit migration chaos to grab credentials first.'
          },
          {
            id: 'direct_deepfake_call',
            label: 'Dial Directly With the AI Coworker Voice Clone',
            tacticType: 'vishing_code',
            noise: 25,
            desc: 'Skip the text and talk the engineer into reading a verification code.'
          },
          {
            id: 'recon_migration',
            label: 'Probe SSO Portal to Detect Passkeys, Verified RCS, or TS.43 (Recon)',
            tacticType: 'recon',
            noise: 10,
            desc: 'Map the live auth stack quietly before burning your voice clone.'
          }
        ]
      },
      {
        stage: 'Phase 2 (T+02:50): AI Voice Clone Pressure',
        prompt: 'The engineer is sitting on office Wi-Fi and hesitating. Push your Stage 2 play.',
        actions: [
          {
            id: 'deepfake_read_otp',
            label: 'Use AI Coworker Voice Clone to Get Engineer to Read the 6-Digit Code Aloud',
            tacticType: 'vishing_code',
            noise: 25,
            desc: 'Crushes SMS OTP and often breaks RCS OTP too; blocked completely by Passkeys and TS.43 (no code exists).'
          },
          {
            id: 'exploit_wifi_fallback',
            label: 'Keep Target on Office Wi-Fi so IP-Based Silent Auth Drops to SMS',
            tacticType: 'wifi_downgrade',
            noise: 20,
            desc: 'Breaks IP-based cellular Silent Auth cleanly; fails against TS.43 and Passkeys.'
          },
          {
            id: 'pivot_esim',
            label: 'Abort Call and Run a 4-Minute eSIM Swap on the Engineer Line',
            tacticType: 'sim_swap_exploit',
            noise: 35,
            desc: 'Pivots to carrier recovery if voice phishing hits a wall.'
          }
        ]
      },
      {
        stage: 'Phase 3 (T+07:15): Cloud Admin Sweep',
        prompt: 'Go after the synced Workspace session and downstream crypto tenants.',
        actions: [
          {
            id: 'hijack_synced_totp',
            label: 'Bind Rogue Device & Extract Cloud-Synced Authenticator Seeds',
            tacticType: 'persist',
            noise: 25,
            desc: 'Turns one session into keys across every synced admin account.'
          },
          {
            id: 'quick_reset_crypto',
            label: 'Trigger Immediate Password Resets Across 27 Crypto Customer Portals',
            tacticType: 'blitz',
            noise: 35,
            desc: 'High-speed smash-and-grab before revocation.'
          }
        ]
      }
    ]
  },
  {
    id: 'coinbase-2021',
    title: 'Coinbase SMS Recovery & 4-Min eSIM',
    year: 'Spring 2021',
    category: 'Consumer Fintech Scale, eSIM Clock & CFO Budget',
    targetOrg: 'Retail Crypto Exchange Mobile App (6,000+ Accounts)',
    targetVolume: 'high', // high consumer login volume: per-login SIM swap blows CFO budget!
    arcadeTheme: 'vault',
    clockSteps: ['T+00:00', 'T+02:15', 'T+04:05'],
    clockLabel: 'Sub-5-Minute eSIM Clock',
    networkContext: 'Millions of consumer mobile users on cellular data. Running carrier SIM Swap on every routine login blows Procurement budget, while hard-blocking Wi-Fi/MVNO users triggers a Growth VP rollback.',
    realWorldSummary: 'Between March and May 2021, attackers holding victims phished email inboxes, passwords, and phone numbers exploited an SMS account-recovery flaw to drain at least 6,000 customer accounts before Coinbase patched recovery and reimbursed victims. Modern remote eSIM QR swaps cut the carrier takeover clock under 5 minutes.',
    keyLesson: 'Consumer fintech is a three-way balancing act (CISO vs. Growth VP vs. CFO). Scope CAMARA SIM Swap strictly to high-risk recovery and withdrawals (not every login), run sub-second cellular Silent Auth (or Passkeys), and use Verified RCS fallback with swap holds so you stop fraud without getting killed by Procurement or Growth.',
    networkCondition: {
      isWifiOrVpn: false,
      isSimSwapped: true,
      swapAgeText: '4 minutes ago (remote eSIM QR)',
      dualSimEdge: false
    },
    historicalDefense: {
      name: 'Historical Fintech Stack (Spring 2021)',
      preflight: 'none',
      primary: 'sms_otp',
      fallback: 'fallback_sms',
      summary: 'One-cent SMS OTP and SMS account recovery with zero SIM swap gating or Silent Auth.'
    },
    hardenedDefense: {
      name: 'Hardened Open-Standards Stack',
      preflight: 'sim_swap_scoped',
      primary: 'silent_auth',
      fallback: 'fallback_rcs',
      summary: 'Scoped CAMARA SIM Swap (recovery/withdrawals only) + sub-second cellular Silent Auth + Verified RCS fallback with swap hold.'
    },
    defenderBrief: 'You run fraud and auth engineering for a high-volume retail crypto app. Attackers hold compromised personal email logins and are running 4-minute eSIM swaps against recovery and withdrawals. Stop the drain without blowing the CFO unit-cost budget or spiking consumer checkout drop-off.',
    hackerBrief: 'You hold fresh credential combos (personal email inbox + exchange password + phone number). Run a sub-5-minute eSIM QR takeover or exploit SMS recovery and sweep crypto wallets before fraud ops freezes outbound transfers.',
    defenderWave2: {
      blockedContext: 'T+02:15: Your scoped CAMARA SIM Swap check caught the 4-minute eSIM transfer right at recovery (swapped: true) while keeping routine login costs near zero! Now attackers probe whether switching to Verified RCS or failing over to SMS lets them drain withdrawals anyway.',
      breachedContext: 'T+02:15: Remote eSIM QR transfer finished in 2 minutes 15 seconds while the victim slept on home Wi-Fi. Without scoped SIM Swap gating, both SMS and Verified RCS recovery codes are landing straight on the attacker desk phone.',
      choices: [
        {
          id: 'sim_swap_plus_silent_freeze',
          label: 'Hold All Recovery & Withdrawals When swapped: true + Run Cellular Silent Auth on Clean Lines',
          apiAction: 'CAMARA SIM Swap (risk-scoped) + Number Verification + 48h Hold',
          effect: 'strong',
          frictionDelta: 4,
          costDelta: 4,
          detail: 'High-risk recovery checks carrier SIM age in ~250ms and freezes fresh eSIM swaps for 48h, while clean mobile users breeze through sub-second Silent Auth. CISO, Growth, and CFO all stay green.',
          wire: 'T+02:15 | POST /camara/sim-swap/v1/check -> 200 OK {"swapped":true,"latestSimChange":"4m_ago"}\nACTION: 422 provider_blocked + 48h_withdrawal_freeze (routine_login_cost=LOW)'
        },
        {
          id: 'rcs_only_upgrade',
          label: 'Upgrade Recovery From SMS to Verified RCS OTP (Skip SIM Swap Preflight)',
          apiAction: 'POST /messaging/rcs/v1/otp (no SIM swap check)',
          effect: 'weak_sim',
          frictionDelta: 0,
          costDelta: 6,
          detail: 'The RCS SIM-Swap plot twist: the shiny verified brand badge and 6-digit code route straight onto the attacker 4-minute-old eSIM just as cleanly as SMS.',
          wire: 'T+02:15 | POST /messaging/rcs/v1/otp -> 202 Accepted\n{"verified_sender":true,"delivered_to":"hijacked_esim_4m_old"}'
        },
        {
          id: 'keep_cheap_sms',
          label: 'Keep One-Cent SMS Recovery Everywhere to Please Procurement',
          apiAction: 'POST /messaging/sms/v1/otp',
          effect: 'fail',
          frictionDelta: -4,
          costDelta: 0,
          detail: 'You saved $40,000 in annual messaging spend and ate millions in reimbursed account takeovers.',
          wire: 'T+02:15 | POST /messaging/sms/v1/otp -> 202 Accepted -> ACCOUNTS_DRAINED'
        }
      ]
    },
    defenderWave3: {
      prompt: 'T+04:05: A high-balance account triggers an $85,000 outbound crypto withdrawal two minutes after a carrier NO_COVERAGE response on a thin MVNO line.',
      choices: [
        {
          id: 'fail_closed_high_value',
          label: 'Fail Closed ONLY on High-Value Withdrawals (Hold Wire + Biometric/ID Step-Up; Keep Routine Logins Smooth)',
          effect: 'strong',
          frictionDelta: 5,
          costDelta: 3,
          detail: 'Targeted risk gating stops the MVNO NO_COVERAGE bypass on $85,000 wires without causing a Growth VP conversion drop on normal mobile logins.',
          wire: 'T+04:05 | POLICY: withdrawal=$85000, carrier=NO_COVERAGE -> FAIL_CLOSED_HIGH_VALUE -> wire_held=true'
        },
        {
          id: 'fail_open_sms',
          label: 'Fail Open to SMS OTP Whenever Any Carrier Returns NO_COVERAGE',
          effect: 'fail',
          frictionDelta: 0,
          costDelta: 2,
          detail: 'Attackers intentionally port victim numbers to thin MVNOs to force NO_COVERAGE fail-open into SMS and sweep the wallet.',
          wire: 'T+04:05 | CAMARA: NO_COVERAGE -> fail_open=sms -> $85000_SWEPT'
        },
        {
          id: 'trust_email_confirm',
          label: 'Approve the $85,000 Withdrawal via Email Confirmation Link',
          effect: 'fail',
          frictionDelta: 0,
          costDelta: 0,
          detail: 'Attackers already own the victim personal email inbox! Email confirmation rubber-stamps the theft.',
          wire: 'T+04:05 | EMAIL_LINK: clicked_by_attacker_inbox -> $85000_SWEPT'
        }
      ]
    },
    hackerTurns: [
      {
        stage: 'Phase 1 (T+00:00): Start the 4-Minute eSIM Clock',
        prompt: 'You own the victim personal email inbox, exchange password, and phone number. Move fast.',
        actions: [
          {
            id: 'esim_qr_takeover',
            label: 'Log Into Carrier Portal via Owned Email & Scan Remote eSIM QR (<4 min)',
            tacticType: 'sim_swap',
            noise: 25,
            desc: 'Victim phone drops to SOS while asleep on home Wi-Fi; your desk phone now owns their line.'
          },
          {
            id: 'abuse_sms_recovery',
            label: 'Hammer SMS Account Recovery Endpoint to Redirect 2FA Token',
            tacticType: 'recovery_hijack',
            noise: 25,
            desc: 'Spring 2021 playbook: abuse weak recovery orchestration without touching the carrier.'
          },
          {
            id: 'probe_mvno_coverage',
            label: 'Probe Low-Balance Account First to Map SIM Swap & Silent Auth (Recon)',
            tacticType: 'recon',
            noise: 10,
            desc: 'Check if the exchange runs CAMARA SIM Swap, Passkeys, or cellular Silent Auth.'
          }
        ]
      },
      {
        stage: 'Phase 2 (T+02:15): Beat the Recovery Gate',
        prompt: 'T+02:15 on the clock. Push through recovery and withdrawal verification.',
        actions: [
          {
            id: 'capture_on_esim',
            label: 'Receive SMS / Verified RCS / Silent Auth Check on Your 4-Minute eSIM',
            tacticType: 'sim_swap_exploit',
            noise: 25,
            desc: 'Beats SMS, Verified RCS, standalone Silent Auth, and unguarded Passkey recovery; crushed by SIM Swap Detection.'
          },
          {
            id: 'port_to_voip_mvno',
            label: 'Port Number to Uncovered MVNO to Trigger NO_COVERAGE Fail-Open',
            tacticType: 'coverage_bypass',
            noise: 30,
            desc: 'Clever bypass against fail-open SIM Swap configs; blocked by Fail-Closed strict policy.'
          },
          {
            id: 'phish_withdrawal_otp',
            label: 'Send Spoofed "Suspicious Withdrawal" SMS to Phish Live Code',
            tacticType: 'smishing_aitm',
            noise: 25,
            desc: 'Works on plain SMS; defeated by Verified RCS badges, Passkeys, and Silent Auth.'
          }
        ]
      },
      {
        stage: 'Phase 3 (T+04:05): Sweep External Wallets',
        prompt: 'T+04:05 on the clock. Move funds before fraud ops freezes outbound wires.',
        actions: [
          {
            id: 'instant_batch_sweep',
            label: 'Disable 2FA & Sweep Full Balance to External Wallets Immediately',
            tacticType: 'blitz',
            noise: 30,
            desc: 'Maximum speed inside the 5-minute window.'
          },
          {
            id: 'staged_small_transfers',
            label: 'Send Smaller Staged Transfers Under Risk Thresholds',
            tacticType: 'persist',
            noise: 15,
            desc: 'Lower alert noise against automated velocity triggers.'
          }
        ]
      }
    ]
  }
];
