/*
 * IDENTITY BLINDSPOTS: Two-Track (Workforce and B2C) Two-Gate Filtration World (v34)
 * - Workforce: 14 attackers in 6 categories (SIM & carrier, phishing & calls, passwords & MFA, sessions & tokens, recovery & help desk, fake identities)
 * - B2C: 14 attackers in the same 6 categories
 * - 1st Gate (Front Login / Signup) -> Upper Express Lane vs. Lower 2nd Gate (Signals + Step-Up & Recovery)
 * - Frame-rate independent (deltaTime), idle-paused RAF loop, muted by default, zero real company names on villain sprites.
 */

const PAL = {
  bg: '#0a0d12',
  floor: '#0e1218',
  laneExpress: '#131922',
  laneStepUp: '#11161f',
  ramp: '#10151d',
  wall: '#19202b',
  wallTop: '#2b3544',
  green: '#34d399',
  greenDark: '#052e20',
  cyan: '#22d3ee',
  amber: '#fbbf24',
  red: '#ff5270',
  purple: '#c084fc',
  white: '#f8fafc',
  dim: '#94a3b8'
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
    id: 'helpdesk',
    line1: 'Help Desk',
    line2: 'Pretext',
    shortMobile: 'Help Desk',
    attackTag: 'Social Eng.',
    year: '2023-2025',
    hostile: true,
    color: '#ff7452',
    accent: '#ffd257',
    precedent: 'Real-world precedent: 2023 MGM Resorts and Caesars help-desk social engineering campaigns.',
    story: 'Attackers gather public profile details, call the IT help desk pretending they lost their phone, and talk support into resetting MFA right around primary login and Passkeys.',
    stoppedBy: ['Lost-Phone Desk: Mgr + 1h Pass (2B)', 'Hard Block (2B, locks out staff)'],
    counter: 'Switch Lost-Phone Desk in 2B to Mgr + 1h Pass so support cannot reset MFA with basic security questions. Require a pre-registered manager callback and a 1-hour pass.'
  },
  {
    id: 'fake_hire',
    line1: 'Fake Remote',
    line2: 'IT Hire',
    shortMobile: 'Fake Hire',
    attackTag: 'Laptop Farm',
    year: '2024-2026',
    hostile: true,
    color: '#38bdf8',
    accent: '#fb7185',
    precedent: 'Real-world precedent: 2024-2026 DPRK remote IT worker infiltrations reported across Fortune 500 firms and KnowBe4.',
    story: 'Fraudulent remote IT applicants use stolen US identities, VoIP lines, and residential VPNs to pass interviews and get issued real corporate SSO accounts and Passkeys.',
    stoppedBy: ['Full Signals (2A): KYC + Location + Line Type'],
    counter: 'Passkeys and SIM-Swap-Only miss fake hires because IT hands them valid credentials. Full Signals in 2A checks Carrier Subscriber Match (KYC), cell-tower Location, and VoIP Line Type. Caveat: US-based human mule farms with local SIMs still require device and behavioral checks.'
  },
  {
    id: 'sms_phish',
    line1: 'Live SMS',
    line2: 'Phisher',
    shortMobile: 'SMS Phish',
    attackTag: 'Code Phish',
    year: '2022+',
    hostile: true,
    color: '#cf6bff',
    accent: '#ff4d6a',
    precedent: 'Real-world precedent: 2022 0ktapus campaign that hit 130+ organizations with fake IT password-expiry texts.',
    story: 'Fake IT texts send employees to a real-time phishing proxy that steals passwords and 6-digit SMS codes live over Wi-Fi or VPN, then walks straight into the account.',
    stoppedBy: ['Passkeys or Silent SIM / TS.43 (1st Gate)', 'Silent SIM / TS.43 Step-Up (2B)'],
    counter: 'Origin-bound Passkeys or Silent SIM (TS.43) eliminate typed 6-digit codes at Gate 1. Close SMS fallback in 2B too, or phishers will pivot to recovery resets.'
  },
  {
    id: 'voice_clone',
    line1: 'AI Voice',
    line2: 'Clone',
    shortMobile: 'Voice Clone',
    attackTag: 'Deepfake',
    year: '2023+',
    hostile: true,
    color: '#ff427b',
    accent: '#4be0ff',
    precedent: 'Real-world precedent: 2023 deepfake IT support calls targeting cloud-synced MFA codes.',
    story: 'A text lure paired with an AI voice clone of a coworker talks an employee on office Wi-Fi into reading a 6-digit login or reset code aloud.',
    stoppedBy: ['Passkeys or Silent SIM (1st & 2B)', 'Full Signals: Scam Signal (2A)'],
    counter: 'Passkeys and Silent SIM (TS.43) leave no 6-digit code on screen to read aloud. Full Signals (Scam Signal) flags an active cellular call with an unknown caller during step-up. Caveat: Scam Signal covers native carrier calls, not encrypted chat apps like Teams or WhatsApp.'
  },
  {
    id: 'sim_swap',
    line1: 'Carrier',
    line2: 'SIM Swap',
    shortMobile: 'SIM Swap',
    attackTag: 'Store Swap',
    year: 'Ongoing',
    hostile: true,
    color: '#ff4d6a',
    accent: '#ffd257',
    precedent: 'Real-world precedent: Carrier-store and insider SIM-swap takeovers of executive phones and high-profile social accounts.',
    story: 'An attacker uses a fake ID or bribed store insider to move a victim phone number onto their own SIM, then triggers SMS password resets to take over accounts.',
    stoppedBy: ['SIM Swap or Full Signals (2A)', 'Hard Block (2B, locks out staff)'],
    counter: 'Turn on SIM Swap or Full Signals in 2A to check whether the carrier just moved the SIM before allowing any recovery or step-up. Passkeys help routine login, but SIM Swap detection closes the carrier reset path.'
  }
];

// Shared by both tracks: infostealer malware lifts a logged-in session and replays it, skipping every login gate.
const SESSION_HIJACKER = {
  id: 'session_hijack',
  line1: 'Stolen',
  line2: 'Session',
  shortMobile: 'Stolen Session',
  attackTag: 'Infostealer',
  year: '2023+',
  hostile: true,
  color: '#a3e635',
  accent: '#fbbf24',
  precedent: 'Real-world pattern: infostealer malware hidden in cracked apps and fake browser plugins, with stolen session cookies sold in bulk on criminal markets.',
  story: 'Malware on a laptop copies the browser cookie that says "already logged in." The attacker loads it on their own machine and skips the login entirely, passkey and all.',
  stoppedBy: ['Silent SIM Step-Up (2B) on risky moves', 'Full Signals: Location (partial, 2A)'],
  counter: 'Re-check the person on risky moves like changing payout details, adding a device, or exporting data. Silent SIM in 2B asks the real SIM, which the attacker does not have. Full Signals catches some replays from the wrong country, but not ones routed through a nearby proxy.'
};

WORKFORCE_HACKERS.push(SESSION_HIJACKER);

const CONSUMER_HACKERS = [
  {
    id: 'pumper',
    line1: 'SMS OTP',
    line2: 'Bot Farm',
    shortMobile: 'OTP Bots',
    attackTag: 'Toll Fraud',
    year: 'Ongoing',
    hostile: true,
    color: '#fbbf24',
    accent: '#fb7185',
    precedent: 'Real-world precedent: Automated SMS pumping waves (for example, $60M/yr reported at X/Twitter).',
    story: 'Automated toll-fraud bots hammer B2C signup and reset forms with revenue-sharing phone ranges, burning through SMS and RCS messaging budgets fast.',
    stoppedBy: ['Silent Cell IP or Silent SIM / TS.43 (1st Gate)', 'Full Signals: Line Type (2A)'],
    counter: 'Silent Cell IP or Silent SIM (TS.43) verifies the phone without sending a paid outbound text. Full Signals in 2A also blocks VoIP and high-risk carrier prefixes before an OTP fires.'
  },
  {
    id: 'esim_swap',
    line1: '5-Min',
    line2: 'eSIM Swap',
    shortMobile: 'eSIM Swap',
    attackTag: 'Remote Swap',
    year: 'Ongoing',
    hostile: true,
    color: '#ff9442',
    accent: '#ffd257',
    precedent: 'Real-world precedent: Remote eSIM transfer takeovers across consumer finance and crypto apps (separate from earlier 2021 SMS recovery bugs).',
    story: 'Attackers trigger a remote eSIM transfer onto a burner phone in under 5 minutes while the real customer drops to SOS, then grab recovery codes and drain balances.',
    stoppedBy: ['SIM Swap or Full Signals (2A)', 'Hard Block (2B, hurts shoppers)'],
    counter: 'Run SIM Swap or Full Signals in the 2nd Gate (recovery and payouts) to block fresh eSIM swaps without paying a per-login carrier API bill on every routine shopper.'
  },
  {
    id: 'scamcall',
    line1: 'Fake Bank',
    line2: 'Caller',
    shortMobile: 'Scam Call',
    attackTag: 'APP Fraud',
    year: '$1B+/yr',
    hostile: true,
    color: '#ff427b',
    accent: '#ffd257',
    precedent: 'Real-world precedent: Authorized Push Payment (APP) voice scams costing consumers $1B+ per year globally.',
    story: 'Fraudsters impersonate a bank fraud desk on a live phone call, coaching the real customer into approving a wire transfer or reading back a verification code.',
    stoppedBy: ['Full Signals: Scam Signal (2A)'],
    counter: 'Even Passkey-authenticated users can be coached on a live call. Full Signals (Scam Signal) detects an active cellular call with an unknown number right during a high-risk payout. Caveat: covers native cellular calls, not WhatsApp or Telegram.'
  },
  {
    id: 'smisher',
    line1: 'Fake Text',
    line2: 'Smisher',
    shortMobile: 'Smisher',
    attackTag: 'Phish Link',
    year: 'Ongoing',
    hostile: true,
    color: '#cf6bff',
    accent: '#ff4d6a',
    precedent: 'Real-world precedent: Mass fake delivery, toll-road, airline, and bank smishing text campaigns.',
    story: 'Spoofed texts from random 10-digit numbers lure shoppers into lookalike login sites that steal passwords and 6-digit SMS codes in real time.',
    stoppedBy: ['Silent SIM / TS.43 (1st & 2B)', 'Verified RCS (partial)'],
    counter: 'Silent SIM (TS.43) removes typed 6-digit codes so there is nothing to paste into a phishing page. Verified RCS adds a brand logo and checkmark that cuts clicks, though a live proxy can still steal a typed code.'
  },
  {
    id: 'fakeid',
    line1: 'Recycled',
    line2: 'Phone ID',
    shortMobile: 'Recycled #',
    attackTag: 'Reclaimed #',
    year: 'Ongoing',
    hostile: true,
    color: '#38bdf8',
    accent: '#fbbf24',
    precedent: 'Real-world pattern: carriers reassign dropped numbers after a few months, and the new owner inherits every account still tied to that number.',
    story: 'Someone gets handed a recycled phone number that used to belong to your customer, taps "Forgot password," and the reset code lands on their phone. Saved cards come with it.',
    stoppedBy: ['Lost-Phone Recovery: Carrier KYC + ID (2B)', 'Full Signals: Number Recycling (partial in 2A)'],
    counter: 'Turn on Carrier KYC + ID in 2B so a reset checks that the current owner of the number is still your customer. Full Signals in 2A flags some numbers that recently changed hands, without forcing ID uploads on every normal shopper.'
  },
  {
    id: 'synthetic',
    line1: 'Synthetic',
    line2: 'Identity',
    shortMobile: 'Synthetic ID',
    attackTag: 'Fake Person',
    year: 'Ongoing',
    hostile: true,
    color: '#f472b6',
    accent: '#38bdf8',
    precedent: 'Real-world pattern: "Frankenstein" identities built from a real stolen ID number plus a made-up name, used to open accounts and run up credit lines.',
    story: 'Fraudsters stitch a real stolen ID number to a fake name, buy a fresh prepaid SIM, and sign up. Every phone check passes because it really is their phone.',
    stoppedBy: ['Full Signals: KYC Match + Number Age (2A)', 'Hard Block (2B, hurts shoppers)'],
    counter: 'Silent SIM and passkeys prove someone holds a phone, not who they are. Full Signals in 2A asks the carrier whether the name matches and how old the number is. A 3-day-old prepaid number under a different name is a loud red flag.'
  }
];

CONSUMER_HACKERS.push(SESSION_HIJACKER);

// v34: attack categories so a long attacker list stays easy to scan and filter
export const HACKER_CATEGORIES = [
  { id: 'carrier', label: 'SIM & carrier', short: 'SIM & carrier' },
  { id: 'phish', label: 'Phishing & calls', short: 'Phishing' },
  { id: 'password', label: 'Passwords & MFA', short: 'Passwords & MFA' },
  { id: 'session', label: 'Sessions & tokens', short: 'Sessions' },
  { id: 'recovery', label: 'Recovery & help desk', short: 'Recovery' },
  { id: 'identity', label: 'Fake identities', short: 'Fake IDs' }
];

const CAT_OF = {
  helpdesk: 'recovery',
  fake_hire: 'identity',
  sms_phish: 'phish',
  voice_clone: 'phish',
  sim_swap: 'carrier',
  session_hijack: 'session',
  pumper: 'carrier',
  esim_swap: 'carrier',
  scamcall: 'phish',
  smisher: 'phish',
  fakeid: 'recovery',
  synthetic: 'identity'
};
for (const h of [...WORKFORCE_HACKERS, ...CONSUMER_HACKERS]) {
  if (!h.cat) h.cat = CAT_OF[h.id] || 'phish';
}

// v34 attackers. "generic" ones are routed on the board straight from their evaluation,
// so the score, the Attackers list, and what the board shows can never disagree.
const PUSH_BOMB_BASE = {
  id: 'push_bomb',
  line1: 'MFA Push',
  line2: 'Bombing',
  shortMobile: 'Push Bombing',
  attackTag: 'Push Fatigue',
  year: '2022+',
  cat: 'password',
  hostile: true,
  generic: true,
  color: '#fb923c',
  accent: '#fde047',
  sprite: { body: '#4a1d0c', head: '#1c1410', visor: '#fb923c', prop: 'bell' },
  stoppedBy: ['Number Matching on Push (Gate 1)', 'Passkey or Silent SIM (Gate 1)'],
  counter: 'Plain push trains people to tap Approve. Turn on Number Matching in Gate 1 so the person has to type the number from the real login screen, or skip the prompt entirely with Passkeys or Silent SIM.'
};

const PUSH_BOMB_WORKFORCE = {
  ...PUSH_BOMB_BASE,
  precedent: 'Real-world precedent: the 2022 Uber breach, where an attacker spammed a contractor with login prompts, then messaged as "IT" until they tapped Approve.',
  story: 'With a stolen password in hand, the attacker fires login prompt after login prompt at your phone, often late at night, then messages as "IT" to say tapping Approve makes it stop.'
};

const PUSH_BOMB_B2C = {
  ...PUSH_BOMB_BASE,
  precedent: 'Real-world precedent: 2024 floods of password-reset prompts on Apple accounts, followed by calls from fake "support."',
  story: 'The attacker floods a customer with "Approve sign-in?" prompts, then calls as fake support and says tapping Approve will make it stop.'
};

const PASSWORD_SPRAY = {
  id: 'password_spray',
  line1: 'Password',
  line2: 'Spraying',
  shortMobile: 'Password Spray',
  attackTag: 'Guessing',
  year: '2024',
  cat: 'password',
  hostile: true,
  generic: true,
  color: '#94a3b8',
  accent: '#fbbf24',
  sprite: { body: '#283445', head: '#121a26', visor: '#cbd5e1', prop: 'list' },
  precedent: 'Real-world precedent: in 2024, Midnight Blizzard sprayed passwords at Microsoft, got into an old test account that had no 2nd login step, and read executive email.',
  story: 'Instead of hammering 1 account, the attacker tries a few common passwords like "Winter2025!" on every account. Slow enough to dodge lockouts, wide enough to get a hit.',
  stoppedBy: ['Any 2nd step at Gate 1 (always on here)'],
  counter: 'Every Gate 1 option in this game asks for more than a password, so a sprayed password goes nowhere. The real risk is the account nobody remembers: old test logins and legacy apps that skip the 2nd step.'
};

const CRED_STUFFING = {
  id: 'cred_stuffing',
  line1: 'Credential',
  line2: 'Stuffing',
  shortMobile: 'Cred Stuffing',
  attackTag: 'Reused Passwords',
  year: 'Ongoing',
  cat: 'password',
  hostile: true,
  generic: true,
  color: '#94a3b8',
  accent: '#fb7185',
  sprite: { body: '#2b2f3a', head: '#141820', visor: '#fb7185', prop: 'list' },
  precedent: 'Real-world precedent: the 2023 23andMe breach, where passwords reused from other leaks opened about 14,000 accounts and exposed data on millions more.',
  story: 'Bots take email and password pairs leaked from other sites and try them on your login, millions a day. Anyone who reused a password is a hit.',
  stoppedBy: ['Any 2nd step at Gate 1 (always on here)'],
  counter: 'A leaked password is useless if Gate 1 also checks the phone or device. Every Gate 1 option here does, so stuffing bounces right off.'
};

const AITM_KIT = {
  id: 'aitm_kit',
  line1: 'MFA Bypass',
  line2: 'Phish Kit',
  shortMobile: 'Phish Kit',
  attackTag: 'AiTM Kit',
  year: '2022+',
  cat: 'phish',
  hostile: true,
  generic: true,
  color: '#e879f9',
  accent: '#22d3ee',
  sprite: { body: '#3b1446', head: '#1a0b22', visor: '#e879f9', prop: 'hook' },
  precedent: 'Real-world pattern: phishing kits rented by subscription that relay your login live and keep the session. Microsoft reported 1 such campaign hitting 10,000+ organizations in 2022.',
  story: 'A fake login page sits in the middle and passes everything to the real site: password, code, push approval. When you finish logging in, the kit keeps the session for itself and starts sending fake invoices from your inbox.',
  stoppedBy: ['Passkey or Silent SIM (Gate 1)', 'Silent SIM Step-Up (2B)'],
  counter: 'Codes and push prompts can be relayed, so they do not stop a kit. A passkey refuses to work on the fake site, and Silent SIM has nothing to relay. If Gate 1 is weaker, a Silent SIM re-check in 2B stops the kit before it moves money or data.'
};

const QUISHING_BASE = {
  id: 'quishing',
  line1: 'QR Code',
  line2: 'Phish',
  shortMobile: 'QR Phish',
  attackTag: 'Quishing',
  year: '2023+',
  cat: 'phish',
  hostile: true,
  generic: true,
  color: '#2dd4bf',
  accent: '#f472b6',
  sprite: { body: '#0f3a36', head: '#0b1c1b', visor: '#2dd4bf', prop: 'qr' },
  stoppedBy: ['Passkey or Silent SIM (Gate 1)', 'Silent SIM Step-Up (2B)'],
  counter: 'Same fix as any phish: remove the thing people can type. Passkeys and Silent SIM leave nothing to steal on a fake page. Close the SMS reset in 2B too.'
};

const QUISHING_WORKFORCE = {
  ...QUISHING_BASE,
  precedent: 'Real-world pattern: 2023 waves of "scan to keep your MFA" emails with QR codes, built to slip past email link scanners and move the victim onto a phone.',
  story: 'An email says your MFA expires today and to scan a QR code. The phone opens a lookalike login that steals your password and code, and the email filter never saw a link.'
};

const QUISHING_B2C = {
  ...QUISHING_BASE,
  precedent: 'Real-world pattern: fake QR stickers on parking meters and EV chargers that open lookalike payment and login pages.',
  story: 'A QR sticker on a parking meter opens a page that looks just like your app. Customers type their password and code right into it.'
};

const PORT_OUT = {
  id: 'port_out',
  line1: 'Port-Out',
  line2: 'Fraud',
  shortMobile: 'Port-Out',
  attackTag: 'Carrier Hop',
  year: 'Ongoing',
  cat: 'carrier',
  hostile: true,
  generic: true,
  color: '#f87171',
  accent: '#38bdf8',
  sprite: { body: '#45161a', head: '#1d0d10', visor: '#38bdf8', prop: 'tower' },
  precedent: 'Real-world pattern: common enough that the FCC adopted new SIM swap and port-out protection rules for US carriers in 2023.',
  story: 'With a phished carrier PIN, the attacker moves your whole number to a different carrier. Your phone loses service, and every reset text now goes to them.',
  stoppedBy: ['Full Signals (2A)', 'SIM Swap Only (partial, 2A)', 'Hard Block (2B, locks out real users)'],
  counter: 'SIM Swap Only catches some of these, but a number that just hopped carriers can slip by. Full Signals in 2A checks for a fresh port and a brand-new line before any reset goes out.'
};

const OTP_INTERCEPT = {
  id: 'otp_intercept',
  line1: 'SMS Code',
  line2: 'Intercept',
  shortMobile: 'SMS Intercept',
  attackTag: 'SS7 / Malware',
  year: 'Ongoing',
  cat: 'carrier',
  hostile: true,
  generic: true,
  color: '#facc15',
  accent: '#38bdf8',
  sprite: { body: '#3d3410', head: '#1a1606', visor: '#facc15', prop: 'antenna' },
  precedent: 'Real-world precedent: 2017 bank account drains in Germany, where criminals used access to the global SS7 phone network to redirect text codes.',
  story: 'The attacker already has the password. They grab the text code in transit through the old phone network, or with malware that forwards texts. Nobody gets tricked at all.',
  stoppedBy: ['A Gate 1 login with no text: Push, Passkey, Silent SIM', 'Silent SIM Step-Up (2B)'],
  counter: 'A text can be read by someone who is not holding the phone. Use a Gate 1 option that sends no text, and set 2B to Silent SIM so resets do not fall back to SMS.'
};

const RECOVERY_ABUSE = {
  id: 'recovery_abuse',
  line1: 'Security',
  line2: 'Q Reset',
  shortMobile: 'Security Qs',
  attackTag: 'Recovery Abuse',
  year: 'Ongoing',
  cat: 'recovery',
  hostile: true,
  generic: true,
  sideDoor: 'Forgot Password',
  color: '#fb7185',
  accent: '#fbbf24',
  sprite: { body: '#4a1626', head: '#1f0b12', visor: '#fbbf24', prop: 'question' },
  precedent: 'Real-world pattern: answers to "first car" and "mother\'s maiden name" sit in breach dumps and public profiles, and plenty of apps still accept them for resets.',
  story: '"Lost my phone." The attacker skips the text code and takes the backup route: security questions. Mother\'s maiden name and first car are 1 search away.',
  stoppedBy: ['Lost-Phone Recovery: Carrier KYC + ID (2B)', 'Hard Block (2B, hurts shoppers)'],
  counter: 'Security questions are public facts. Flip Lost-Phone Recovery in 2B to Carrier KYC + ID so a reset checks that the number owner still matches the customer, plus a live ID check.'
};

const SIM_FARM = {
  id: 'sim_farm',
  line1: 'SIM Farm',
  line2: 'Signups',
  shortMobile: 'SIM Farm',
  attackTag: 'Fake Accounts',
  year: 'Ongoing',
  cat: 'identity',
  hostile: true,
  generic: true,
  fast: true,
  color: '#a78bfa',
  accent: '#34d399',
  sprite: { body: '#2a1d4a', head: '#140e24', visor: '#a78bfa', prop: 'rack' },
  precedent: 'Real-world pattern: racks of real SIM cards rent out numbers for bulk signups. In 2025 the US Secret Service seized 100,000+ SIM cards from 1 network near New York.',
  story: 'A rack of hundreds of real prepaid SIMs signs up for your welcome bonus over and over. Every number is real, so every phone check passes.',
  stoppedBy: ['Full Signals: Number Age + Line Type (2A)', 'Hard Block (2B, hurts shoppers)'],
  counter: 'A possession check cannot tell 1 real customer from 500 real SIMs. Full Signals in 2A flags numbers that are days old, prepaid, and bunched up in 1 place.'
};

const OAUTH_CONSENT = {
  id: 'oauth_consent',
  line1: 'OAuth App',
  line2: 'Phish',
  shortMobile: 'OAuth Phish',
  attackTag: 'Consent Phish',
  year: '2023+',
  cat: 'session',
  hostile: true,
  generic: true,
  color: '#60a5fa',
  accent: '#fbbf24',
  sprite: { body: '#122c4a', head: '#0b1829', visor: '#60a5fa', prop: 'badge' },
  precedent: 'Real-world pattern: 2023 and 2024 cloud app consent campaigns where attackers registered lookalike productivity apps to read corporate mail without ever stealing a password.',
  story: 'An email asks you to open a shared file with a rogue cloud app. You sign into the real login screen with your real passkey and tap Accept. Now the app has a live token to read mail and files.',
  stoppedBy: ['Silent SIM Step-Up on risky moves (2B)', 'Admin app-consent lock (real-world policy)'],
  counter: 'Gate 1 passes because the login screen is real. A 2B Silent SIM re-check blocks the rogue app when it tries to export data or change payouts. In production, also turn on admin app-consent approval.'
};

const BEC_SCAM = {
  id: 'bec',
  line1: 'Business',
  line2: 'Email Scam',
  shortMobile: 'BEC Wire',
  attackTag: 'BEC Fraud',
  year: 'Ongoing',
  cat: 'phish',
  hostile: true,
  generic: true,
  sideDoor: 'Wire Request',
  color: '#f59e0b',
  accent: '#fb7185',
  sprite: { body: '#3e2210', head: '#1a1009', visor: '#f59e0b', prop: 'mail' },
  precedent: 'Real-world pattern: FBI IC3 logs billions lost every year to Business Email Compromise, where attackers hijack a mailbox or spoof a vendor thread to redirect wire transfers.',
  story: 'From a hijacked mailbox or lookalike vendor domain, the attacker emails finance with a quiet request: "We changed banks, please send Friday\'s invoice to this new routing number."',
  stoppedBy: ['Lost-Phone Desk: Mgr + 1h Pass callback (2B)', 'Silent SIM Step-Up or Full Signals (2A/2B)'],
  counter: 'Never trust a bank-change email on its own. Pair an out-of-band callback rule (Mgr + 1h Pass in 2B) with a 2B Silent SIM re-check or Full Signals before any payout changes go through.'
};

CRED_STUFFING.fast = true;

function orderByCat(list) {
  const rank = Object.fromEntries(HACKER_CATEGORIES.map((c, i) => [c.id, i]));
  return list
    .map((h, i) => ({ h, i }))
    .sort((a, b) => (rank[a.h.cat] - rank[b.h.cat]) || (a.i - b.i))
    .map((x) => x.h);
}

const WORKFORCE_LIST = orderByCat([
  WORKFORCE_HACKERS.find((h) => h.id === 'sim_swap'),
  PORT_OUT,
  OTP_INTERCEPT,
  WORKFORCE_HACKERS.find((h) => h.id === 'sms_phish'),
  AITM_KIT,
  QUISHING_WORKFORCE,
  WORKFORCE_HACKERS.find((h) => h.id === 'voice_clone'),
  BEC_SCAM,
  PUSH_BOMB_WORKFORCE,
  PASSWORD_SPRAY,
  SESSION_HIJACKER,
  OAUTH_CONSENT,
  WORKFORCE_HACKERS.find((h) => h.id === 'helpdesk'),
  WORKFORCE_HACKERS.find((h) => h.id === 'fake_hire')
]);

const CONSUMER_LIST = orderByCat([
  CONSUMER_HACKERS.find((h) => h.id === 'pumper'),
  CONSUMER_HACKERS.find((h) => h.id === 'esim_swap'),
  PORT_OUT,
  OTP_INTERCEPT,
  CONSUMER_HACKERS.find((h) => h.id === 'smisher'),
  QUISHING_B2C,
  CONSUMER_HACKERS.find((h) => h.id === 'scamcall'),
  PUSH_BOMB_B2C,
  CRED_STUFFING,
  SESSION_HIJACKER,
  CONSUMER_HACKERS.find((h) => h.id === 'fakeid'),
  RECOVERY_ABUSE,
  CONSUMER_HACKERS.find((h) => h.id === 'synthetic'),
  SIM_FARM
]);

const ALL_HACKERS_BY_ID = Object.fromEntries(
  [...WORKFORCE_LIST, ...CONSUMER_LIST].map((h) => [h.id, h])
);

export const CHARACTER_ROSTER = [...WORKFORCE_LIST, ...FRIENDLY_ROSTER];

export const API_GLOSSARY = [
  {
    name: 'Passkeys (FIDO2)',
    slot: '1st Gate | $0 per-login API fee',
    desc: 'Device-bound biometric login with no per-login API cost. Great for Workforce IT where enrollment can be required, but forcing Passkey Only on new B2C shoppers crashes signup conversion. Note: still has IT rollout and hardware-key ops cost.'
  },
  {
    name: 'Carrier Signals (CAMARA)',
    slot: '2A: SIM Swap & Full Signals',
    desc: 'Composite carrier risk checks: SIM Swap, Device Swap, Scam Signal (active cellular call), KYC / Subscriber Match, Age Verification, Carrier Location, and Line Type / Number Recycling. Caveat: coverage varies by carrier and region.'
  },
  {
    name: 'Push + Number Matching',
    slot: '1st Gate | Near $0 per login',
    desc: 'Plain push asks people to tap Approve, which attackers abuse by spamming prompts until someone gives in. Number Matching makes the person type a number shown on the real login screen, so a blind tap fails. A live phishing kit can still relay it.'
  },
  {
    name: 'Silent Cell IP',
    slot: '1st Gate | Mobile Data Only',
    desc: 'Verifies SIM possession silently over cellular data with no code to phish and no SMS to pump. Fast on cell data, while Wi-Fi and laptop logins divert to the 2nd Gate.'
  },
  {
    name: 'Silent SIM (GSMA TS.43)',
    slot: '1st Gate & 2B Step-Up',
    desc: 'Cryptographic SIM check over cellular or Wi-Fi with no 6-digit code to steal or read aloud. High B2C conversion and smooth step-up for Workforce. Caveat: desktop logins require a phone handoff, and carrier support is still rolling out.'
  },
  {
    name: 'Verified RCS OTP',
    slot: '1st Gate & 2B Step-Up',
    desc: 'Adds a verified brand badge and logo that cuts simple smishing clicks, though it still delivers a 6-digit code over the phone number (still exposed to live proxies and voice coaching).'
  },
  {
    name: 'Recovery Guardrail',
    slot: '2B Switch | Workforce & B2C',
    desc: 'Closes the lost-phone side door: Manager Callback + 1-hour pass for Workforce IT (stops help-desk pretexts), or Carrier KYC + live ID step-up for B2C recovery (stops recycled-number and security-question takeovers).'
  }
];

export const GATE_INFO = {
  radar: {
    num: 2,
    shortTitle: '2A. Carrier Signals',
    title: '2ND GATE (A): CARRIER SIGNALS',
    filters: 'Checks SIM swaps, fake hires (KYC/Loc), VoIP bots, and live scam calls',
    maxLevel: 3
  },
  shield: {
    num: 1,
    shortTitle: '1. Front Login',
    title: '1ST GATE: FRONT LOGIN',
    filters: 'Checks routine logins and routes risk or fallbacks to the 2nd Gate',
    maxLevel: 6
  },
  door: {
    num: 3,
    shortTitle: '2B. Step-Up',
    title: '2ND GATE (B): STEP-UP & RECOVERY',
    filters: 'Checks high-risk actions, Wi-Fi fallbacks, and lost-phone recovery',
    maxLevel: 4
  }
};

export const SWITCH_MODES = {
  radar: [
    { id: 'off', level: 0, stepTag: 'OFF', short: 'Off', label: 'Off', sub: 'No carrier risk checks. SIM swaps, fake hires, and live scam calls walk right through.', tone: 'danger' },
    { id: 'risk', level: 1, stepTag: 'SIM', short: 'SIM Swap', label: 'SIM Swap Only', sub: 'Flags recent SIM or eSIM swaps in the 2nd Gate. Still misses fake hires and live scam calls.', tone: 'warn' },
    { id: 'insights', level: 2, stepTag: 'FULL', short: 'Full Signals', label: 'Full Signals (2nd Gate)', sub: 'Runs SIM Swap, Scam Signal, KYC Match, Location, and Line Type only on high-risk step-ups so API cost stays lean.', tone: 'ok' },
    { id: 'all', level: 3, stepTag: 'ALL', short: 'All Logins', label: 'All Logins (High Cost)', sub: 'Runs carrier signals on 100% of routine logins too. Catches threats early, but spikes your API bill.', tone: 'warn' }
  ],
  shield: [
    { id: 'sms', level: 1, stepTag: 'LVL 1', short: 'SMS', label: 'SMS Code (OTP)', sub: '6-digit text code. Easy to phish in real time, talk out over a call, or pump with bots.', tone: 'danger' },
    { id: 'rcs', level: 2, stepTag: 'LVL 2', short: 'RCS', label: 'Verified RCS', sub: 'Adds a brand checkmark that cuts casual smishing clicks, but still sends a 6-digit code.', tone: 'warn' },
    { id: 'push', level: 3, stepTag: 'LVL 3', short: 'Push', label: 'Push Approve', sub: 'Tap Approve on a phone prompt. Quick and cheap, but attackers can spam prompts until someone taps it.', tone: 'warn' },
    { id: 'silent_ip', level: 4, stepTag: 'LVL 4', short: 'Cell IP', label: 'Silent Cell IP', sub: 'No-code check on cellular data. Stops SMS bots, while Wi-Fi and desktop users route to the 2nd Gate.', tone: 'warn' },
    { id: 'ts43', level: 5, stepTag: 'LVL 5', short: 'Silent SIM', label: 'Silent SIM (TS.43)', sub: 'Cryptographic SIM check over cellular or Wi-Fi with no 6-digit code to steal. High B2C conversion.', tone: 'ok' },
    { id: 'passkeys', level: 6, stepTag: 'LVL 6', short: 'Passkey', label: 'Passkeys (FIDO2)', sub: 'Phishing-proof biometric login with $0 per-login API cost.', tone: 'ok' }
  ],
  door: [
    { id: 'sms_open', level: 1, stepTag: 'LVL 1', short: 'SMS', label: 'Basic SMS Reset', sub: 'Open SMS recovery. Attackers who bounce off Gate 1 slip right through here.', tone: 'danger' },
    { id: 'rcs_check', level: 2, stepTag: 'LVL 2', short: 'RCS', label: 'RCS Card', sub: 'Branded card slows basic smishing, but still sends a 6-digit code that voice scammers can grab.', tone: 'warn' },
    { id: 'hard_lock', level: 3, stepTag: 'LVL 3', short: 'Hard Block', label: 'Hard Block', sub: 'Stops attackers cold, but also locks out real Wi-Fi and lost-phone users.', tone: 'warn' },
    { id: 'ts43_step', level: 4, stepTag: 'LVL 4', short: 'Silent SIM', label: 'Silent SIM (TS.43)', sub: 'Silent SIM check over Wi-Fi or cellular. Smooth for real users, no code to phish.', tone: 'ok' }
  ]
};

export const DEFEND_PRESETS = [
  {
    id: 'legacy_sms',
    shortLabel: 'Legacy SMS',
    label: 'Legacy SMS',
    stack: { shield: 'sms', radar: 'off', door: 'sms_open', helpDesk: false, pushMatch: false }
  },
  {
    id: 'plain_push',
    shortLabel: 'Plain Push MFA',
    label: 'Plain Push MFA (No Match)',
    stack: { shield: 'push', radar: 'off', door: 'sms_open', helpDesk: false, pushMatch: false }
  },
  {
    id: 'passkey_gap',
    shortLabel: 'Passkeys + Weak 2nd Gate',
    label: 'Passkeys + Weak 2nd Gate',
    stack: { shield: 'passkeys', radar: 'off', door: 'sms_open', helpDesk: false, pushMatch: false }
  },
  {
    id: 'optimal',
    shortLabel: 'Optimal Workforce',
    label: 'Optimal Workforce Stack',
    stack: { shield: 'passkeys', radar: 'insights', door: 'ts43_step', helpDesk: true, pushMatch: false }
  }
];

const CONSUMER_PRESETS = [
  {
    id: 'legacy_sms',
    shortLabel: 'Legacy SMS',
    label: 'Legacy SMS (Pumping + eSIM)',
    stack: { shield: 'sms', radar: 'off', door: 'sms_open', helpDesk: false, pushMatch: false }
  },
  {
    id: 'passkey_cliff',
    shortLabel: 'Passkey Cliff',
    label: 'Passkey Only (Conversion Cliff)',
    stack: { shield: 'passkeys', radar: 'insights', door: 'ts43_step', helpDesk: true, pushMatch: false }
  },
  {
    id: 'optimal',
    shortLabel: 'Optimal B2C',
    label: 'Optimal B2C Stack',
    stack: { shield: 'ts43', radar: 'insights', door: 'ts43_step', helpDesk: true, pushMatch: false }
  }
];

export const ATTACK_TARGETS = [
  {
    id: 'weak',
    label: 'Legacy SMS Corp',
    sub: 'SMS login + open 2nd Gate',
    stack: { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false, pushMatch: false }
  },
  {
    id: 'passkey_sim',
    label: 'Passkeys + SIM Only',
    sub: 'Misses fake hires & help desk',
    stack: { radar: 'risk', shield: 'passkeys', door: 'ts43_step', helpDesk: false, pushMatch: false }
  },
  {
    id: 'api_no_desk',
    label: 'Full Signals (Open Desk)',
    sub: 'Strong APIs, easy help desk',
    stack: { radar: 'insights', shield: 'passkeys', door: 'ts43_step', helpDesk: false, pushMatch: false }
  },
  {
    id: 'strong',
    label: 'Hardened Workforce',
    sub: 'Passkeys + Full Signals + Mgr Pass',
    stack: { radar: 'insights', shield: 'passkeys', door: 'ts43_step', helpDesk: true, pushMatch: false }
  },
  {
    id: 'mystery',
    label: 'Mystery Target ???',
    sub: 'Test attackers, then reveal stack',
    stack: null
  }
];

const CONSUMER_TARGETS = [
  {
    id: 'weak',
    label: 'Legacy SMS App',
    sub: 'SMS login + open recovery',
    stack: { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false, pushMatch: false }
  },
  {
    id: 'rcs_sim',
    label: 'RCS + SIM Swap Only',
    sub: 'Misses scam calls & OTP bots',
    stack: { radar: 'risk', shield: 'rcs', door: 'rcs_check', helpDesk: false, pushMatch: false }
  },
  {
    id: 'open_recovery',
    label: 'Silent SIM + Open Reset',
    sub: 'Strong login, weak recycled reset',
    stack: { radar: 'insights', shield: 'ts43', door: 'ts43_step', helpDesk: false, pushMatch: false }
  },
  {
    id: 'strong',
    label: 'Hardened B2C Bank',
    sub: 'Silent SIM + Full Signals + KYC',
    stack: { radar: 'insights', shield: 'ts43', door: 'ts43_step', helpDesk: true, pushMatch: false }
  },
  {
    id: 'mystery',
    label: 'Mystery Target ???',
    sub: 'Test attackers, then reveal stack',
    stack: null
  }
];

export const TRACK_CONFIGS = {
  workforce: {
    id: 'workforce',
    label: 'Workforce',
    fullTitle: 'Workforce',
    metric2Label: 'Friction',
    rampLabel: 'HELP DESK',
    goalLine: `Goal: Block all ${WORKFORCE_LIST.length} attackers without slowing down staff or blowing up your bill.`,
    legendHeading: `${WORKFORCE_LIST.length} Workforce attacks`,
    legendSub: 'How each attack on staff logins works in the real world, and which check stops it. Tap Watch to see it play out.',
    slotLabels: {
      shield: '1. Front Login',
      radar: '2A. Carrier Signals',
      door: '2B. Step-Up Gate'
    },
    passkeyShort: 'Passkey',
    passkeySub: 'Phishing-proof biometric login with $0 per-login API fee (IT can mandate enrollment).',
    pushSub: 'Tap Approve on a phone prompt. Quick and cheap, but attackers can spam prompts until someone taps it.',
    pushMatchSub: 'The login screen shows a number the person types into the prompt, so a blind tap fails. A live phishing kit can still relay it.',
    seed: ['helpdesk', 'sms_phish'],
    deskLabel: 'Lost-Phone Desk',
    deskOff: 'Security Qs',
    deskOn: 'Mgr + 1h Pass',
    hackers: WORKFORCE_LIST,
    roster: [...WORKFORCE_LIST, ...FRIENDLY_ROSTER],
    presets: DEFEND_PRESETS,
    targets: ATTACK_TARGETS
  },
  consumer: {
    id: 'consumer',
    label: 'B2C',
    fullTitle: 'B2C',
    metric2Label: 'Conversion',
    rampLabel: 'RECOVERY',
    goalLine: `Goal: Block all ${CONSUMER_LIST.length} attackers while keeping signups easy and your bill in check.`,
    legendHeading: `${CONSUMER_LIST.length} B2C attacks`,
    legendSub: 'High-volume attacks on customer accounts, where every extra signup step costs you customers. Tap Watch to see each attack play out.',
    slotLabels: {
      shield: '1. Signup & Login',
      radar: '2A. Carrier Signals',
      door: '2B. Step-Up Gate'
    },
    passkeyShort: 'Passkey Only',
    passkeySub: '$0 per-login API fee, but forcing Passkeys on brand-new shoppers crashes signup conversion.',
    pushSub: 'Approve in your app. Only works for people who already installed it, so new signups still hit another step. Attackers can also spam prompts.',
    pushMatchSub: 'The prompt asks for the number on the login screen, so a blind tap fails. Still needs your app installed, and a live phishing page can relay it.',
    seed: ['pumper', 'esim_swap'],
    deskLabel: 'Lost-Phone Recovery',
    deskOff: 'SMS Reset',
    deskOn: 'Carrier KYC + ID',
    hackers: CONSUMER_LIST,
    roster: [...CONSUMER_LIST, ...FRIENDLY_ROSTER],
    presets: CONSUMER_PRESETS,
    targets: CONSUMER_TARGETS
  }
};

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
    // Muted by default so people can open the game at work or with VoiceOver without surprise noise
    this.on = false;
    this.sfxEnabled = true;
    this.musicEnabled = false;
    this.stageRunning = false;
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
    if (this.ctx && this.ctx.state === 'suspended' && this.on) {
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
    const anyAudio = this.on && (this.musicEnabled || this.sfxEnabled);
    if (!anyAudio) {
      if (this.musicTimer) {
        window.clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
      if (this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
      return;
    }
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
    if (this.on && this.sfxEnabled) this.ensureCtx();
    this.syncMusicState();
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
  constructor(canvas, onScoreChange, initialTrack = 'workforce', onOutcomeChange = null) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.w = 1080;
    this.h = 360;
    this.dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    this.canvas.width = this.w * this.dpr;
    this.canvas.height = this.h * this.dpr;
    this.onScoreChange = onScoreChange;
    this.onOutcomeChange = onOutcomeChange;
    this.sfx = new SimpleSfx();

    this.reducedMotion = false;
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reducedMotion = mq.matches;
      const onMotionChange = (e) => {
        this.reducedMotion = e.matches;
        this.renderOnce();
      };
      if (mq.addEventListener) mq.addEventListener('change', onMotionChange);
      else if (mq.addListener) mq.addListener(onMotionChange);
    }

    this.track = initialTrack === 'consumer' ? 'consumer' : 'workforce';
    this.running = false;
    this.rafId = null;
    this.lastTs = null;
    this.mode = 'defend';
    this.focusSlot = 'shield';
    this.attackTarget = 'weak';
    this.mysteryRevealed = true;

    // Separate stacks per track so Attack mode never overwrites Defend mode
    this.defendStacks = {
      workforce: { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false, pushMatch: false },
      consumer: { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false, pushMatch: false }
    };
    this.stack = { ...this.defendStacks[this.track] };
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
    this.recentEvents = [];

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        this.sfx.syncMusicState();
        if (document.hidden) {
          this.stopLoop();
        } else if (this.running) {
          this.startLoop();
        }
      });
    }

    this.reset(true);
    this.renderOnce();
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
    if (this.mode === 'defend') {
      this.defendStacks[this.track] = { ...this.stack };
    }
    this.track = next;
    this.enabledHackers = this.buildEnabledMap(next);
    this.attackTarget = 'weak';
    if (this.mode === 'attack') {
      this.applyAttackPreset(this.attackTarget);
    } else {
      this.stack = { ...this.defendStacks[next] };
      this.mysteryRevealed = true;
    }
    this.sfx.play('switch');
    this.reset(true);
    this.renderOnce();
  }

  setSfx(on) { this.sfx.setOn(on); }
  setSfxEnabled(on) { this.sfx.setSfxEnabled(on); }
  setMusicEnabled(on) { this.sfx.setMusicEnabled(on); }
  setFocusSlot(slot) {
    this.focusSlot = slot || null;
    if (!this.running) this.renderOnce();
  }

  setRunning(on) {
    this.running = Boolean(on);
    this.sfx.setStageRunning(this.running);
    if (this.running) {
      this.startLoop();
    } else {
      this.stopLoop();
      this.renderOnce();
    }
  }

  toggleRunning() {
    this.setRunning(!this.running);
    this.emitScore();
    return this.running;
  }

  setMode(mode) {
    const nextMode = mode === 'attack' ? 'attack' : 'defend';
    if (this.mode === 'defend' && nextMode === 'attack') {
      this.defendStacks[this.track] = { ...this.stack };
    }
    this.mode = nextMode;
    if (this.mode === 'attack') {
      this.applyAttackPreset(this.attackTarget);
    } else {
      this.stack = { ...this.defendStacks[this.track] };
      this.mysteryRevealed = true;
    }
    this.reset(true);
    this.renderOnce();
  }

  setAttackPreset(preset) {
    if (this.mode !== 'attack') return;
    this.attackTarget = preset;
    this.applyAttackPreset(preset);
    this.reset(true);
    this.renderOnce();
  }

  revealMystery() {
    if (this.mode !== 'attack' || this.attackTarget !== 'mystery') return;
    this.mysteryRevealed = true;
    this.sfx.play('switch');
    this.emitScore();
    this.renderOnce();
  }

  rerollMystery() {
    if (this.mode !== 'attack') return;
    this.attackTarget = 'mystery';
    this.applyAttackPreset('mystery');
    this.reset(true);
    this.renderOnce();
  }

  applyDefendPreset(presetId) {
    if (this.mode !== 'defend') return;
    const cfg = this.getTrackConfig();
    const found = cfg.presets.find((p) => p.id === presetId);
    if (!found) return;
    this.stack = { ...found.stack };
    this.defendStacks[this.track] = { ...this.stack };
    this.vaultBanner = null;
    this.recheckInFlightActors();
    this.sfx.play('switch');
    this.emitScore();
    this.renderOnce();
  }

  applyAttackPreset(preset) {
    const cfg = this.getTrackConfig();
    const found = cfg.targets.find((t) => t.id === preset);
    if (preset === 'mystery') {
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
      const sh = pick(SWITCH_MODES.shield);
      this.stack = {
        radar: pick(SWITCH_MODES.radar),
        shield: sh,
        door: pick(SWITCH_MODES.door),
        helpDesk: Math.random() > 0.5,
        pushMatch: sh === 'push' ? Math.random() > 0.5 : false
      };
      this.mysteryRevealed = false;
    } else if (found && found.stack) {
      this.stack = { pushMatch: false, ...found.stack };
      this.mysteryRevealed = true;
    } else {
      this.stack = { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false, pushMatch: false };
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
      if (this.actors.length < 7) {
        this.actors.push(this.createActor(charId, 48, false));
      }
    }
    this.emitScore();
    this.renderOnce();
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
    this.renderOnce();
  }

  soloHacker(charId) {
    if (!(charId in this.enabledHackers)) return;
    for (const k of Object.keys(this.enabledHackers)) {
      this.enabledHackers[k] = k === charId;
    }
    this.actors = this.actors.filter((a) => !a.hostile || a.id === charId);
    if (!this.actors.some((a) => a.id === charId)) {
      this.actors.push(this.createActor(charId, 52, false));
    }
    this.vaultBanner = null;
    this.sfx.play('switch');
    this.emitScore();
    this.renderOnce();
  }

  toggleHelpDesk() {
    if (this.mode !== 'defend') return this.stack.helpDesk;
    this.stack.helpDesk = !this.stack.helpDesk;
    this.defendStacks[this.track] = { ...this.stack };
    this.vaultBanner = null;
    this.recheckInFlightActors();
    this.sfx.play('switch');
    this.emitScore();
    this.renderOnce();
    return this.stack.helpDesk;
  }

  togglePushMatch() {
    if (this.mode !== 'defend') return this.stack.pushMatch;
    this.stack.pushMatch = !this.stack.pushMatch;
    this.defendStacks[this.track] = { ...this.stack };
    this.vaultBanner = null;
    this.recheckInFlightActors();
    this.sfx.play('switch');
    this.emitScore();
    this.renderOnce();
    return this.stack.pushMatch;
  }

  recheckInFlightActors() {
    const fullSignals = this.stack.radar === 'insights' || this.stack.radar === 'all';
    for (const a of this.actors) {
      if (a.state !== 'walk') continue;
      if (a.x < 215) a.passedFrontSim = false;
      if (a.x < 345) a.passedGate1 = false;
      if (a.x < 595) a.passedStepSim = false;
      if (a.x < 755) a.passedStepAuth = false;
      if (!a.hostile) continue;
      const evalInfo = this.getThreatEvaluation(a.id);
      if (a.meta.generic) {
        if (a.inStepUpLane && a.x >= 566 && evalInfo.gate === '2A' && evalInfo.score >= 1) {
          this.zapActor(a, 'Signals Stop', PAL.green);
        } else if (a.x >= 732 && evalInfo.score >= 1) {
          this.zapActor(a, 'Blocked', PAL.green);
        }
        continue;
      }
      if (a.inStepUpLane && a.x >= 566 && (a.id === 'sim_swap' || a.id === 'esim_swap') && this.stack.radar !== 'off') {
        this.zapActor(a, a.id === 'esim_swap' ? 'eSIM Stopped' : 'SIM Stopped', PAL.green);
      } else if (a.inStepUpLane && a.x >= 566 && fullSignals && (a.id === 'fake_hire' || a.id === 'synthetic' || a.id === 'scamcall' || a.id === 'voice_clone' || a.id === 'pumper')) {
        this.zapActor(a, a.id === 'fake_hire' || a.id === 'synthetic' ? 'KYC Flagged' : a.id === 'pumper' ? 'Bot Cut' : 'Call Alert', PAL.green);
      } else if (a.x >= 732 && evalInfo.score >= 1) {
        this.zapActor(a, 'Blocked', PAL.green);
      }
    }
  }

  setSwitch(slot, modeId) {
    if (this.mode !== 'defend') return;
    const list = SWITCH_MODES[slot];
    if (!list || !list.some((m) => m.id === modeId)) return;
    this.stack[slot] = modeId;
    this.defendStacks[this.track] = { ...this.stack };
    this.vaultBanner = null;
    this.recheckInFlightActors();
    this.sfx.play('switch');
    this.emitScore();
    this.renderOnce();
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
    if (this.stack.radar === 'all' && x >= 115 && x < 250 && y >= 40 && y <= 195) return 'radar';
    if (x >= 460 && x <= 645 && y >= 195 && y <= 345) return 'radar';
    if (x > 645 && x <= 845 && y >= 195 && y <= 345) return 'door';
    return null;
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
    this.recentEvents = [];
    this.totals = { hackersBlocked: 0, hackersIn: 0, usersIn: 0, usersBlocked: 0 };

    if (seed) {
      const cfg = this.getTrackConfig();
      const activeH = this.getActiveHackerIds();
      const preferred = (cfg.seed || []).filter((id) => activeH.includes(id));
      const firstH = preferred[0] || activeH[0];
      const secondH = preferred[1] || activeH.find((id) => id !== firstH);
      const seedPool = ['user_cell'];
      if (firstH) seedPool.push(firstH);
      seedPool.push('user_wifi');
      if (secondH) seedPool.push(secondH);

      seedPool.forEach((id, i) => {
        this.actors.push(this.createActor(id, 62 + i * 160, false));
      });
    }
    this.emitScore();
  }

  fullReset() {
    this.enabledHackers = this.buildEnabledMap(this.track);
    if (this.mode === 'attack') {
      this.setAttackPreset('weak');
      return;
    }
    this.stack = { radar: 'off', shield: 'sms', door: 'sms_open', helpDesk: false, pushMatch: false };
    this.defendStacks[this.track] = { ...this.stack };
    this.mysteryRevealed = true;
    this.reset(true);
    this.setRunning(true);
  }

  createActor(charId, startX = 46, boosted = false) {
    const roster = this.getTrackConfig().roster;
    const meta = roster.find((c) => c.id === charId) || roster[0];
    const seq = this.spawnSeq++;
    const laneJitter = seq % 2 === 0 ? -12 : 12;
    const baseSpeed = charId === 'esim_swap' || charId === 'pumper' || meta.fast ? 1.24 : boosted ? 1.18 : 1.02;

    let highValueGood = false;
    let persona = null;
    if (!meta.hostile) {
      persona = GOOD_USER_VARIANTS[this.goodSeq % GOOD_USER_VARIANTS.length];
      this.goodSeq++;
      highValueGood = this.goodSeq % 4 === 0;
    }

    return {
      seq,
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

  recordOutcome(actor, blocked, reasonText = '') {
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
      const mysteryHidden = this.mode === 'attack' && this.attackTarget === 'mystery' && !this.mysteryRevealed;
      let detail = reasonText || 'Gate';
      if (mysteryHidden && blocked) {
        if (actor.x < 240) detail = 'Gate 1A';
        else if (actor.x < 440) detail = 'Gate 1';
        else if (actor.x < 650) detail = 'Gate 2A';
        else detail = 'Gate 2B';
      }
      const ev = `${actor.meta.line1} ${actor.meta.line2}: ${blocked ? `Blocked (${detail})` : 'Reached Vault'}`;
      this.recentEvents.unshift(ev);
      if (this.recentEvents.length > 5) this.recentEvents.pop();
    } else {
      if (blocked) this.totals.usersBlocked++;
      else this.totals.usersIn++;
    }
    // Lightweight outcome callback: NEVER rebuilds controls or steals focus!
    if (this.onOutcomeChange) {
      this.onOutcomeChange({
        totals: { ...this.totals },
        lastEvent: this.recentEvents[0] || ''
      });
    }
  }

  // Single source of truth for scoring, Threat Matrix, and canvas routing
  getThreatEvaluation(charId) {
    const { radar, shield, door, helpDesk, pushMatch } = this.stack;
    const fullSignals = radar === 'insights' || radar === 'all';

    // SIM Swap / 5-Min eSIM Swap
    if (charId === 'sim_swap' || charId === 'esim_swap') {
      if (radar !== 'off') return { score: 1, status: 'blocked', gate: '2A', reason: radar === 'all' ? 'Stopped at 1A Signals' : 'Stopped at 2A SIM Swap' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Slips past Gate 2 (turn on SIM Swap in 2A)' };
    }

    // Port-Out Fraud: moves the whole number to a different carrier
    if (charId === 'port_out') {
      if (fullSignals) return { score: 1, status: 'blocked', gate: '2A', reason: radar === 'all' ? 'Caught at 1A port check' : 'Caught by 2A port & line-age checks' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      if (radar === 'risk') return { score: 0.5, status: 'partial', gate: '2A', reason: 'SIM Swap Only misses some carrier ports (use Full Signals)' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Hops your number to another carrier (use Full Signals in 2A)' };
    }

    // SMS Code Intercept (SS7 / text-forwarding malware)
    if (charId === 'otp_intercept') {
      if (shield === 'sms' || shield === 'rcs') {
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'Grabs the 6-digit code in transit (ditch SMS/RCS at Gate 1)' };
      }
      if (shield === 'silent_ip') {
        if (door === 'ts43_step' || door === 'hard_lock') {
          return { score: 1, status: 'blocked', gate: '2B', reason: 'No text on cell; Wi-Fi covered in 2B' };
        }
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'Wi-Fi fallback still sends a text code in 2B' };
      }
      // push, ts43, or passkeys
      if (door === 'ts43_step' || door === 'hard_lock') {
        return { score: 1, status: 'blocked', gate: '1', reason: 'No text code sent at Gate 1 or 2B' };
      }
      return { score: 0.5, status: 'partial', gate: '1', reason: 'Gate 1 sends no text, but 2B still falls back to SMS/RCS' };
    }

    // MFA Push Bombing (Push Fatigue)
    if (charId === 'push_bomb') {
      if (shield === 'push') {
        if (pushMatch) return { score: 1, status: 'blocked', gate: '1', reason: 'Stopped by Number Matching in Gate 1' };
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'Spams Push prompts until someone taps Approve (turn on Number Matching)' };
      }
      if (shield === 'passkeys') return { score: 1, status: 'blocked', gate: '1', reason: 'Passkey leaves no Push prompt to spam' };
      if (shield === 'ts43') return { score: 1, status: 'blocked', gate: '1', reason: 'Silent SIM leaves no Push prompt to spam' };
      return { score: 1, status: 'blocked', gate: '1', reason: 'No Push prompts to spam on this Gate 1 setup' };
    }

    // Password Spraying / Credential Stuffing: always stopped because Gate 1 always requires a 2nd step
    if (charId === 'password_spray') {
      return { score: 1, status: 'blocked', gate: '1', reason: 'Stopped at Gate 1 (2nd step beats a guessed password)' };
    }
    if (charId === 'cred_stuffing') {
      return { score: 1, status: 'blocked', gate: '1', reason: 'Stopped at Gate 1 (2nd step beats a leaked password)' };
    }

    // Help Desk Pretext
    if (charId === 'helpdesk') {
      if (helpDesk) return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by Mgr + 1h Pass' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Talks the help desk into a reset (fix in 2B)' };
    }

    // Security Q Reset (B2C Recovery Abuse)
    if (charId === 'recovery_abuse') {
      if (helpDesk) return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Carrier KYC + ID' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Answers public security questions to reset (fix in 2B)' };
    }

    // Fake Remote IT Hire
    if (charId === 'fake_hire') {
      if (fullSignals) return { score: 1, status: 'blocked', gate: '2A', reason: 'Flagged by 2A Full Signals' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Issued valid login (needs Full Signals in 2A)' };
    }

    // Synthetic Identity: owns a real SIM, so every login check passes. Only an identity check helps.
    if (charId === 'synthetic') {
      if (fullSignals) return { score: 1, status: 'blocked', gate: '2A', reason: 'Name and number age fail 2A KYC Match' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Own SIM passes every login (needs Full Signals in 2A)' };
    }

    // SIM Farm Signups: real prepaid SIMs pass every possession check; needs Number Age + Line Type
    if (charId === 'sim_farm') {
      if (fullSignals) return { score: 1, status: 'blocked', gate: '2A', reason: 'Flagged by 2A Number Age + Line Type' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Real prepaid SIMs pass every login (needs Full Signals in 2A)' };
    }

    // Stolen Session: skips Gate 1 entirely, so only a re-check on risky moves helps.
    if (charId === 'session_hijack') {
      if (door === 'ts43_step') return { score: 1, status: 'blocked', gate: '2B', reason: '2B Silent SIM re-check on risky moves' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      if (door === 'rcs_check') return { score: 0.5, status: 'partial', gate: '2B', reason: '2B code goes to the real phone, but can be talked out' };
      if (fullSignals) return { score: 0.5, status: 'partial', gate: '2A', reason: '2A Location catches far-away replays only' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Skips login entirely (fix 2B Step-Up)' };
    }

    // OAuth App Phish: victim signs into real SSO, grants a rogue app token; caught by 2B re-check on risky moves
    if (charId === 'oauth_consent') {
      if (door === 'ts43_step') return { score: 1, status: 'blocked', gate: '2B', reason: '2B Silent SIM re-check blocks rogue app moves' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      if (door === 'rcs_check') return { score: 0.5, status: 'partial', gate: '2B', reason: '2B RCS slows rogue moves, but codes can still be phished' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Real login grants a rogue app token (add 2B Silent SIM)' };
    }

    // Business Email Scam (BEC): fake bank/wire change needs out-of-band callback + 2nd-gate verification
    if (charId === 'bec') {
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      if (helpDesk && (door === 'ts43_step' || fullSignals)) {
        return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by Mgr Callback + 2nd-Gate check' };
      }
      if (helpDesk) return { score: 0.5, status: 'partial', gate: '2B', reason: 'Manager callback catches some; add 2B Silent SIM too' };
      if (door === 'ts43_step' || fullSignals) {
        return { score: 0.5, status: 'partial', gate: '2B', reason: '2nd Gate flags risky wires; turn on Mgr + 1h Pass in 2B' };
      }
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Fake wire email slips past with no callback or 2B check' };
    }

    // SMS OTP Bot Farm
    if (charId === 'pumper') {
      if (shield === 'push' || shield === 'silent_ip' || shield === 'ts43' || shield === 'passkeys') {
        return { score: 1, status: 'blocked', gate: '1', reason: 'Stopped at Gate 1 (no SMS sent)' };
      }
      if (fullSignals) return { score: 1, status: 'blocked', gate: '2A', reason: 'Cut by 2A Line Type check' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Pumping SMS/RCS OTPs (draining API budget)' };
    }

    // Fake Bank Caller (APP Voice Scam)
    if (charId === 'scamcall') {
      if (fullSignals) return { score: 1, status: 'blocked', gate: '2A', reason: 'Flagged by 2A Scam Signal' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Coaches user live (needs Full Signals in 2A)' };
    }

    // Recycled Phone ID
    if (charId === 'fakeid') {
      if (helpDesk) return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Carrier KYC + ID' };
      if (door === 'hard_lock') return { score: 1, status: 'blocked', gate: '2B', reason: 'Stopped by 2B Hard Block' };
      if (fullSignals) return { score: 0.5, status: 'partial', gate: '2A', reason: '2A catches some; open SMS reset still leaks' };
      return { score: 0, status: 'breaching', gate: 'vault', reason: 'Hijacks open SMS recovery (fix in 2B)' };
    }

    // MFA Bypass Phish Kit (AiTM reverse proxy): relays codes AND Push + Number Matching
    if (charId === 'aitm_kit') {
      if (shield === 'sms' || shield === 'rcs' || shield === 'push') {
        if (door === 'ts43_step' || door === 'hard_lock') {
          return { score: 0.5, status: 'partial', gate: '2B', reason: 'Kit relays Gate 1, but 2B re-check stops payouts & exports' };
        }
        return {
          score: 0,
          status: 'breaching',
          gate: 'vault',
          reason: shield === 'push' ? 'Live proxy relays your Push login and keeps the session' : 'Live proxy relays password and code to steal the session'
        };
      }
      if (shield === 'silent_ip') {
        if (door === 'ts43_step' || door === 'hard_lock') {
          return { score: 1, status: 'blocked', gate: '2B', reason: 'Cell safe at Gate 1; Wi-Fi covered in 2B' };
        }
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'Wi-Fi fallback lets the kit relay a 2B reset code' };
      }
      // passkeys or ts43
      if (door === 'ts43_step' || door === 'hard_lock') {
        return { score: 1, status: 'blocked', gate: '1', reason: 'Blocked at Gate 1 and 2B (nothing to relay)' };
      }
      return { score: 0.5, status: 'partial', gate: '1', reason: 'Blocked at Gate 1, but 2B still exposes reset codes' };
    }

    // QR Code Phish (Quishing)
    if (charId === 'quishing') {
      if (shield === 'sms' || shield === 'rcs') {
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'QR opens a fake login that steals the 6-digit code' };
      }
      if (shield === 'push') {
        if (pushMatch) return { score: 0.5, status: 'partial', gate: '1', reason: 'Number Matching slows QR fakes, but live pages relay it' };
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'QR page grabs the password and fires a Push prompt' };
      }
      if (shield === 'silent_ip') {
        if (door === 'ts43_step' || door === 'hard_lock') {
          return { score: 1, status: 'blocked', gate: '2B', reason: 'Cell safe at Gate 1; Wi-Fi covered in 2B' };
        }
        if (door === 'rcs_check') {
          return { score: 0.5, status: 'partial', gate: '2B', reason: 'Wi-Fi fallback still sends a 6-digit RCS code' };
        }
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'Wi-Fi fallback hits open SMS reset in 2B' };
      }
      // passkeys or ts43
      if (door === 'ts43_step' || door === 'hard_lock') {
        return { score: 1, status: 'blocked', gate: '1', reason: 'Blocked at Gate 1 and 2B (no code to steal)' };
      }
      return { score: 0.5, status: 'partial', gate: '1', reason: 'Gate 1 stops the QR page, but 2B still sends codes' };
    }

    // Live SMS Phisher / Fake Text Smisher
    if (charId === 'sms_phish' || charId === 'smisher') {
      if (shield === 'sms') {
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'Steals 6-digit SMS code right at Gate 1' };
      }
      if (shield === 'rcs') {
        return { score: 0.5, status: 'partial', gate: '1', reason: 'RCS cuts clicks, but live proxy still steals codes' };
      }
      if (shield === 'push') {
        if (pushMatch) return { score: 0.5, status: 'partial', gate: '1', reason: 'Number Matching slows basic fakes, but live kits relay it' };
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'Fake page grabs the password and triggers a Push tap' };
      }
      if (shield === 'silent_ip') {
        if (door === 'ts43_step' || door === 'hard_lock') {
          return { score: 1, status: 'blocked', gate: '2B', reason: 'Cell safe at Gate 1; Wi-Fi covered in 2B' };
        }
        if (door === 'rcs_check') {
          return { score: 0.5, status: 'partial', gate: '2B', reason: 'Wi-Fi fallback still sends 6-digit RCS code' };
        }
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'Wi-Fi fallback hits open SMS reset in 2B' };
      }
      // shield is passkeys or ts43
      if (door === 'ts43_step' || door === 'hard_lock') {
        return { score: 1, status: 'blocked', gate: '1', reason: 'Blocked at Gate 1 and 2B (no code to steal)' };
      }
      return { score: 0.5, status: 'partial', gate: '1', reason: 'Blocked at Gate 1, but 2B still sends codes' };
    }

    // AI Voice Clone
    if (charId === 'voice_clone') {
      if (shield === 'sms' || shield === 'rcs' || (shield === 'push' && !pushMatch)) {
        if (radar === 'all') {
          return { score: 1, status: 'blocked', gate: '2A', reason: 'Flagged at 1A Call Alert (high cost)' };
        }
        return {
          score: 0,
          status: 'breaching',
          gate: 'vault',
          reason: shield === 'push' ? 'Voice clone talks user into tapping Push Approve' : 'Voice clone talks user into reading Gate 1 code'
        };
      }
      if (shield === 'push' && pushMatch) {
        if (radar === 'all') {
          return { score: 1, status: 'blocked', gate: '2A', reason: 'Flagged at 1A Call Alert (high cost)' };
        }
        if (fullSignals) {
          return { score: 0.5, status: 'partial', gate: '2A', reason: 'Scam Signal helps at 2A, but a caller can still read out the push number' };
        }
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'Voice clone reads out the push number and gets the approval' };
      }
      if (shield === 'silent_ip') {
        if (fullSignals || door === 'ts43_step' || door === 'hard_lock') {
          return { score: 1, status: 'blocked', gate: '2B', reason: 'No code on cell; Wi-Fi protected in Gate 2' };
        }
        return { score: 0, status: 'breaching', gate: 'vault', reason: 'Wi-Fi fallback exposes 6-digit code in 2B' };
      }
      // shield is passkeys or ts43
      if (fullSignals || door === 'ts43_step' || door === 'hard_lock') {
        return { score: 1, status: 'blocked', gate: '1', reason: 'No code to read aloud + Gate 2 covered' };
      }
      return { score: 0.5, status: 'partial', gate: '1', reason: 'Gate 1 safe, but voice clone pushes 2B reset' };
    }

    return { score: 0, status: 'breaching', gate: 'vault', reason: 'Unprotected' };
  }

  evaluateHackerProtection(charId) {
    return this.getThreatEvaluation(charId).score;
  }

  buildDiagnostic(activeHackers, security, friction, spend, evaluations) {
    const { radar, shield, door, helpDesk, pushMatch } = this.stack;
    const isConsumer = this.track === 'consumer';

    if (this.mode === 'attack') {
      if (this.attackTarget === 'mystery' && !this.mysteryRevealed) {
        return 'Mystery Target: watch who gets zapped at Gate 1, 2A, or 2B, then tap Reveal Stack to check your guess.';
      }
      if (activeHackers.length === 0) {
        return 'Every attacker is off. Turn 1 on below to test this target.';
      }
      const breachingIds = activeHackers.filter((id) => evaluations[id].score < 1);
      if (breachingIds.length === 0) {
        return 'Target Holding: none of your active attackers can reach the vault on this stack.';
      }
      const cfg = this.getTrackConfig();
      const names = breachingIds.slice(0, 2).map((id) => {
        const h = cfg.hackers.find((x) => x.id === id);
        return h ? h.shortMobile : id;
      });
      return `Target Breached: ${breachingIds.length} of ${activeHackers.length} active threats get through (${names.join(', ')}${breachingIds.length > 2 ? ', +' + (breachingIds.length - 2) : ''}).`;
    }

    if (activeHackers.length === 0) {
      return 'Every attacker is off. Open the Threats tab to turn them back on.';
    }
    if (shield === 'silent_ip' && door === 'hard_lock') {
      return 'Wi-Fi Lockout: Cell IP sends Wi-Fi users to Gate 2B, where Hard Block kicks them out. Switch 2B to Silent SIM.';
    }
    if (spend >= 75 && radar === 'all') {
      return 'High API Cost: Running Carrier Signals on 100% of routine logins spikes your bill. Move Signals to Full Signals (2nd Gate only).';
    }
    if (isConsumer && shield === 'passkeys') {
      return 'Conversion Cliff: Forcing Passkey Only at B2C signup drops new shoppers. Try Silent SIM (TS.43) or Cell IP at Gate 1.';
    }
    if (door === 'hard_lock' && friction >= 45) {
      return isConsumer
        ? 'Shopper Lockout: Hard Block in 2B blocks real shoppers during recovery. Switch 2B to Silent SIM.'
        : 'Staff Lockout: Hard Block in 2B locks out real staff on resets. Switch 2B to Silent SIM.';
    }

    const leaking = activeHackers.filter((id) => evaluations[id].score < 1);
    if (leaking.length === 0) {
      return isConsumer
        ? 'Stack Hardened! B2C shoppers cruise through Gate 1 at high conversion while bots, swaps, and scam calls get stopped in Gate 2.'
        : 'Stack Hardened! Free Passkeys cover routine Workforce logins while Full Signals, Silent SIM step-up, and Manager Pass shut down the side doors.';
    }

    if (shield === 'push' && !pushMatch && leaking.includes('push_bomb')) {
      return 'Push Fatigue Gap: Plain Push Approve gets spammed until someone taps yes. Turn on Number Matching in Gate 1, or upgrade to Passkey / Silent SIM.';
    }

    if (leaking.length === 1 && leaking[0] === 'session_hijack') {
      return '1 gap left: a Stolen Session skips the login entirely. Set 2B Step-Up to Silent SIM so risky moves get re-checked.';
    }

    if (shield === 'sms' && (leaking.includes('sms_phish') || leaking.includes('smisher') || leaking.includes('voice_clone') || leaking.includes('quishing'))) {
      return isConsumer
        ? 'Gate 1 Leak: Plain SMS codes get phished, intercepted, and pumped by bots. Upgrade Gate 1 Login to Silent SIM (TS.43).'
        : 'Gate 1 Leak: Plain SMS codes get phished and intercepted right at front login. Upgrade Gate 1 Login to Passkey or Silent SIM.';
    }

    if (!isConsumer) {
      if (leaking.length === 1 && leaking[0] === 'helpdesk' && !helpDesk) {
        return '1 gap left: Help Desk Pretext talks its way past easy security questions. Open Step-Up (2B) and flip Lost-Phone Desk to Mgr + 1h Pass.';
      }
      if (shield === 'push' && pushMatch && (leaking.includes('aitm_kit') || leaking.includes('sms_phish'))) {
        return 'Live Proxy Gap: Number Matching stops Push Bombing, but live phishing kits still relay it. Move Gate 1 to Passkey or Silent SIM.';
      }
      if (leaking.includes('fake_hire') && radar !== 'insights' && radar !== 'all') {
        return 'Fake Hire Bypass: Passkeys and SIM-Swap-Only miss fake remote hires and port-outs. Set 2A Signals to Full Signals.';
      }
      if ((shield === 'passkeys' || shield === 'ts43') && (door === 'sms_open' || door === 'rcs_check')) {
        return '2nd-Gate Leak: Gate 1 stops phishing, but attackers drop to 2B and exploit SMS/RCS resets and stolen tokens. Set 2B Step-Up to Silent SIM.';
      }
      if (radar === 'off' && (leaking.includes('sim_swap') || leaking.includes('port_out'))) {
        return 'SIM & Port-Out Gap: Carrier swaps and port-outs walk straight past Gate 2A. Turn on Full Signals in 2A.';
      }
      if ((leaking.includes('helpdesk') || leaking.includes('bec')) && !helpDesk) {
        return 'Callback Gap: Easy security questions and fake wire emails slip past without a real callback. Flip Lost-Phone Desk to Mgr + 1h Pass in 2B.';
      }
      if (leaking.includes('session_hijack') || leaking.includes('oauth_consent')) {
        return 'Session & Token Gap: Stolen cookies and rogue OAuth apps skip Gate 1 completely. Set 2B Step-Up to Silent SIM.';
      }
    } else {
      if ((leaking.length <= 2) && (leaking.includes('fakeid') || leaking.includes('recovery_abuse')) && !helpDesk) {
        return 'Recovery Gap: Recycled numbers and security questions hijack resets. Open Step-Up (2B) and flip Lost-Phone Recovery to Carrier KYC + ID.';
      }
      if (leaking.includes('pumper') && (shield === 'sms' || shield === 'rcs')) {
        return 'SMS Pumping Spike: Bots are draining your OTP budget. Switch Gate 1 to Silent SIM or Cell IP, or enable Full Signals.';
      }
      if (leaking.includes('scamcall') && radar !== 'insights' && radar !== 'all') {
        return 'Live Call Scam Gap: Fake Bank Caller coaches real shoppers live. Set 2A Signals to Full Signals (Scam Signal).';
      }
      if (radar === 'off' && (leaking.includes('esim_swap') || leaking.includes('port_out'))) {
        return 'Carrier Swap Gap: eSIM swaps and port-outs walk straight through Gate 2A. Turn on Full Signals in 2A.';
      }
      if ((leaking.includes('synthetic') || leaking.includes('sim_farm')) && radar !== 'insights' && radar !== 'all') {
        return 'Fake Identity Gap: Synthetic IDs and SIM farms own real SIMs, so login checks pass. Set 2A Signals to Full Signals (KYC + Number Age).';
      }
      if (leaking.includes('session_hijack')) {
        return 'Stolen Session Gap: A stolen session skips signup and login. Set 2B Step-Up to Silent SIM so payouts get re-checked.';
      }
    }

    return `${leaking.length} active threat${leaking.length === 1 ? '' : 's'} still getting through. Check the Attackers list below to see which gate to tighten.`;
  }

  computeScores() {
    const { radar, shield, door, helpDesk, pushMatch } = this.stack;
    const isConsumer = this.track === 'consumer';
    const cfg = this.getTrackConfig();
    const activeHackers = this.getActiveHackerIds();

    const evaluations = {};
    for (const h of cfg.hackers) {
      evaluations[h.id] = this.getThreatEvaluation(h.id);
    }

    let blockedScore = 0;
    let fullyBlocked = 0;
    let breachingCount = 0;
    for (const hId of activeHackers) {
      const s = evaluations[hId].score;
      blockedScore += s;
      if (s >= 1) fullyBlocked++;
      if (s < 1) breachingCount++;
    }

    const security =
      activeHackers.length === 0
        ? null
        : Math.round((blockedScore / activeHackers.length) * 100);
    const defenseDetail =
      activeHackers.length === 0
        ? 'Every attacker is turned off. Turn at least 1 on to measure defense.'
        : `${fullyBlocked} of ${activeHackers.length} active threats fully blocked (${blockedScore % 1 === 0 ? blockedScore : blockedScore.toFixed(1)} weighted score). Caveat: real-world results depend on carrier coverage and endpoint hygiene.`;

    // User friction (Workforce) or Signup Conversion (B2C)
    let friction;
    if (isConsumer) {
      friction =
        shield === 'ts43'
          ? 6
          : shield === 'silent_ip'
            ? 10
            : shield === 'rcs'
              ? 16
              : shield === 'sms'
                ? 24
                : shield === 'push'
                  ? (pushMatch ? 30 : 28) // Needs the mobile app already installed
                  : 44; // Mandatory Passkey Only cliff on new B2C signups
      if (radar === 'risk') friction += 1;
      else if (radar === 'insights') friction += 2;
      else if (radar === 'all') friction += 3;

      if (door === 'rcs_check') friction += 2;
      else if (door === 'ts43_step') friction += 1;
      else if (door === 'hard_lock') friction += 38;

      if (helpDesk) friction += 2;
      if (shield === 'silent_ip' && door === 'hard_lock') friction += 24;
    } else {
      friction =
        shield === 'passkeys'
          ? 8
          : shield === 'ts43'
            ? 9
            : shield === 'silent_ip'
              ? 14
              : shield === 'push'
                ? (pushMatch ? 19 : 16)
                : shield === 'rcs'
                  ? 24
                  : 32;

      if (radar === 'risk') friction += 1;
      else if (radar === 'insights') friction += 2;
      else if (radar === 'all') friction += 3;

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
    let frictionDetail;
    if (isConsumer) {
      if (conversion <= 65) {
        frictionLabel = 'Low';
        frictionTone = 'danger';
        frictionDetail = shield === 'passkeys'
          ? 'Forcing Passkeys on new B2C signups drops conversion sharply. Use Silent SIM (TS.43) or Cell IP at Gate 1.'
          : 'Hard Block in Gate 2B locks out real shoppers during recovery and checkout.';
      } else if (conversion < 82) {
        frictionLabel = 'Med';
        frictionTone = 'warn';
        frictionDetail = shield === 'push'
          ? 'Push prompts only work for shoppers who already installed your app, so new signups hit extra steps.'
          : 'Typing 6-digit SMS or RCS codes adds signup drop-off compared to silent SIM checks.';
      } else {
        frictionLabel = 'High';
        frictionTone = 'ok';
        frictionDetail = 'Shoppers breeze through Gate 1 with minimal steps. Caveat: desktop signups still need a phone handoff for TS.43.';
      }
    } else {
      if (friction >= 55) {
        frictionLabel = 'High';
        frictionTone = 'danger';
        frictionDetail = 'Hard Block in Gate 2B locks out real staff during Wi-Fi fallbacks and lost-phone resets.';
      } else if (friction >= 24) {
        frictionLabel = 'Med';
        frictionTone = 'warn';
        frictionDetail = 'Routine 6-digit SMS or RCS codes slow staff down on every login.';
      } else {
        frictionLabel = 'Low';
        frictionTone = 'ok';
        frictionDetail = shield === 'push'
          ? (pushMatch
            ? 'Push with Number Matching is quick for staff, though live phishing kits can still relay it.'
            : 'Push Approve is fast for staff, but blind taps invite Push Bombing.')
          : 'Fast biometric or silent login for routine work; extra checks only fire on risk or recovery.';
      }
    }

    // Relative per-event API & messaging cost index (0-100)
    let spend =
      shield === 'passkeys'
        ? 0
        : shield === 'push'
          ? 6
          : shield === 'sms'
            ? 20
            : shield === 'rcs'
              ? 24
              : shield === 'silent_ip'
                ? 30
                : 38;

    if (radar === 'risk') spend += 12;
    else if (radar === 'insights') spend += 18;
    else if (radar === 'all') spend += 66;

    if (door === 'sms_open') spend += 4;
    else if (door === 'rcs_check') spend += 6;
    else if (door === 'hard_lock') spend += 4;
    else if (door === 'ts43_step') spend += 8;

    if (helpDesk) spend += 3;

    // Unstopped SMS OTP Bot Farm visibly spikes B2C messaging cost into High!
    const pumpingActive = isConsumer && activeHackers.includes('pumper') && evaluations.pumper.score < 1;
    if (pumpingActive) {
      spend += 54;
    }

    spend = Math.min(100, spend);
    // Describe the stack that is actually on screen, never a stack the player is not running
    const loginCost = {
      passkeys: 'Passkeys cost $0 per login (rollout and hardware keys still cost money)',
      push: 'Push prompts cost near $0 per login',
      sms: 'Every login pays for a text',
      rcs: 'Every login pays for an RCS message',
      silent_ip: 'Every login pays for a Cell IP check',
      ts43: 'Every login pays for a Silent SIM check'
    }[shield] || 'Every login pays for a check';
    const signalsCost = {
      off: 'Signals are off, so they cost nothing and catch nothing',
      risk: 'SIM Swap checks run only on risky step-ups',
      insights: 'Full Signals run only on risky step-ups',
      all: 'Signals run on every single login'
    }[radar] || 'Signals run only on step-ups';
    let budgetLabel = 'Low';
    let budgetDetail = `Lean API spend. ${loginCost}. ${signalsCost}.`;
    let budgetTone = 'ok';
    if (spend >= 75) {
      budgetLabel = 'High';
      budgetDetail = pumpingActive
        ? 'Unstopped SMS OTP bots are pumping outbound texts and inflating your messaging bill. Block them at Gate 1 or 2A.'
        : 'Running Carrier Signals on 100% of routine 1st-Gate logins multiplies API volume. Scope Signals to Gate 2A only.';
      budgetTone = 'danger';
    } else if (spend >= 40) {
      budgetLabel = 'Med';
      budgetDetail = `Medium API spend. ${loginCost}. ${signalsCost}.`;
      budgetTone = 'warn';
    } else if (activeHackers.length > 0 && security !== null && security < 55) {
      budgetDetail = `Cheap on paper. ${loginCost}. ${signalsCost}. 1 breach costs way more than the API bill.`;
    }

    let verdict = 'BREACHING';
    let verdictTone = 'danger';
    if (activeHackers.length === 0) {
      verdict = 'NO THREATS';
      verdictTone = 'warn';
    } else if (security < 55) {
      verdict = 'BREACHING';
      verdictTone = 'danger';
    } else if (isConsumer && conversion <= 65) {
      verdict = 'GROWTH ROLLBACK';
      verdictTone = 'danger';
    } else if (!isConsumer && friction >= 55) {
      verdict = 'OPS ROLLBACK';
      verdictTone = 'warn';
    } else if (security === 100 && (isConsumer ? conversion >= 82 : friction < 24) && spend < 75) {
      verdict = 'OPTIMAL STACK';
      verdictTone = 'ok';
    } else if (security === 100) {
      verdict = 'HOLDING (HIGH COST)';
      verdictTone = 'warn';
    } else {
      verdict = 'PARTIAL DEFENSE';
      verdictTone = 'warn';
    }

    const presets = cfg.presets;
    const activePreset =
      presets.find(
        (p) =>
          p.stack.radar === radar &&
          p.stack.shield === shield &&
          p.stack.door === door &&
          Boolean(p.stack.helpDesk) === Boolean(helpDesk) &&
          (shield !== 'push' || Boolean(p.stack.pushMatch) === Boolean(pushMatch))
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
      fullyBlocked,
      breachingCount,
      evaluations,
      security,
      defenseDetail,
      experience: conversion,
      conversion,
      friction,
      metric2Pct: isConsumer ? conversion : friction,
      frictionLabel,
      frictionTone,
      frictionDetail,
      spend,
      budgetLabel,
      budgetDetail,
      budgetTone,
      verdict,
      verdictTone,
      diagnostic: this.buildDiagnostic(activeHackers, security, friction, spend, evaluations),
      totals: { ...this.totals },
      lastEvent: this.recentEvents[0] || ''
    };
  }

  emitScore() {
    if (this.onScoreChange) this.onScoreChange(this.computeScores());
  }

  addPop(x, y, text, color) {
    if (this.pops.length > 6) this.pops.shift();
    // Pops near Gate 1 sit beside the gate and hold still so they never cover the gate's own label
    let rise = true;
    if (y < 110 && Math.abs(x - 335) < 120) {
      x = 335 + (this.compact ? 160 : 125);
      y = Math.max(y, this.compact ? 96 : 90);
      rise = false;
    }
    this.pops.push({ x, y, text, color, life: 74, rise });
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
    // Do NOT auto-reveal Mystery Target! Let the player deduce and click Reveal.
    if (beamFromX !== null && !this.reducedMotion) {
      this.beams.push({ x1: beamFromX, y1: beamFromY, x2: actor.x, y2: actor.y, color, life: 20 });
    }
    const hiddenPop = this.mode === 'attack' && this.attackTarget === 'mystery' && !this.mysteryRevealed;
    const shownPop = hiddenPop ? 'Blocked!' : popText;
    this.burst(actor.x, actor.y, color, 14);
    this.addPop(actor.x, actor.y - 38, shownPop, color);
    this.sfx.play('zap');
    this.recordOutcome(actor, true, popText);
  }

  routeToSecondGate(actor, calloutText = null, calloutColor = PAL.amber) {
    actor.inStepUpLane = true;
    actor.targetY = 256 + (actor.seq % 2 === 0 ? -5 : 5);
    if (calloutText && actor.hostile) {
      this.addPop(actor.x, actor.y - 36, calloutText, calloutColor);
    }
  }

  step(dt = 1) {
    if (!this.running) return;
    const { radar, shield, door, helpDesk, pushMatch } = this.stack;
    const fullSignals = radar === 'insights' || radar === 'all';
    const isConsumer = this.track === 'consumer';
    const speedScale = this.reducedMotion ? 0.55 : 1;

    this.spawnTimer += dt;
    if (this.spawnTimer >= 118 && this.actors.length < 4) {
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
        if (a.zapHold > 0) a.zapHold -= dt;
        else a.life -= 0.045 * dt;
        continue;
      }
      if (a.state === 'vault') {
        a.life -= 0.08 * dt;
        continue;
      }
      if (a.state === 'bonk') {
        a.x -= a.vx * 0.95 * dt;
        a.life -= 0.025 * dt;
        continue;
      }

      a.x += a.vx * speedScale * dt;
      a.y += (a.targetY - a.y) * Math.min(1, 0.11 * dt);

      // 0. Early side-door duck into 2nd Gate (Help Desk Pretext / Recycled Phone ID / Security Qs / BEC)
      if (!a.inStepUpLane && (a.id === 'helpdesk' || a.id === 'fakeid' || a.meta.sideDoor) && a.x >= 165) {
        a.passedFrontSim = true;
        a.passedGate1 = true;
        const label = a.meta.sideDoor || (a.id === 'helpdesk' ? 'Calls Help Desk' : 'Recycled #');
        this.routeToSecondGate(a, label, PAL.amber);
        continue;
      }

      // 1A. Optional 1st-Gate Carrier Signals (only active when radar === 'all')
      if (!a.passedFrontSim && a.x >= 190 && !a.inStepUpLane) {
        a.passedFrontSim = true;
        if (radar === 'all') {
          if (a.meta.generic) {
            const ev = this.getThreatEvaluation(a.id);
            const blockedNow = ev.score >= 1 || (ev.score === 0.5 && a.seq % 2 === 0);
            if (ev.gate === '2A' && blockedNow) {
              const msg = a.id === 'port_out' ? 'Port Flagged' : a.id === 'sim_farm' ? 'SIM Farm Cut' : 'Signals Cut';
              this.zapActor(a, msg, PAL.amber, 185, 120);
              continue;
            }
          } else if (a.id === 'sim_swap' || a.id === 'esim_swap') {
            this.zapActor(a, 'SIM Blocked', PAL.amber, 185, 120);
            continue;
          } else if (a.id === 'fake_hire' || a.id === 'synthetic' || a.id === 'pumper' || a.id === 'scamcall' || a.id === 'voice_clone') {
            const msg = a.id === 'fake_hire' || a.id === 'synthetic' ? 'KYC Flagged' : a.id === 'pumper' ? 'Bot Cut' : 'Call Flagged';
            this.zapActor(a, msg, PAL.amber, 185, 120);
            continue;
          } else if (!a.hostile) {
            this.addGoodTick(a.x, a.y - 34, 'coin');
          }
        }
      }

      // 1B. 1st Gate: Front Login / Signup (x = 335)
      if (!a.passedGate1 && a.x >= 326 && !a.inStepUpLane) {
        a.passedGate1 = true;

        if (!a.hostile) {
          if (isConsumer && shield === 'passkeys' && a.highValueGood) {
            a.state = 'bonk';
            this.burst(a.x, a.y, PAL.amber, 8);
            this.addGoodTick(a.x, a.y - 34, 'lockout');
            this.sfx.play('bonk');
            this.recordOutcome(a, true, 'Signup Drop');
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

        // Generic v34 attackers: routed straight from getThreatEvaluation so board and score always agree
        if (a.meta.generic) {
          const ev = this.getThreatEvaluation(a.id);
          const blockedNow = ev.score >= 1 || (ev.score === 0.5 && a.seq % 2 === 0);
          if (ev.gate === '1' && blockedNow) {
            let pop = 'Gate 1 Stop';
            if (a.id === 'password_spray' || a.id === 'cred_stuffing') pop = '2nd Step Stop';
            else if (a.id === 'push_bomb') pop = shield === 'push' ? 'Num Match Stop' : 'No Push Prompt';
            else if (a.id === 'otp_intercept') pop = 'No SMS Sent';
            else if (a.id === 'aitm_kit' || a.id === 'quishing') {
              pop = shield === 'passkeys' ? 'Passkey Stop' : shield === 'ts43' ? 'Silent SIM Stop' : 'Num Match Stop';
            }
            this.zapActor(a, pop, PAL.green, 335, a.y);
            continue;
          }
          const needsGate2 =
            ev.gate === '2A' ||
            ev.gate === '2B' ||
            a.id === 'port_out' ||
            a.id === 'sim_farm' ||
            a.id === 'oauth_consent' ||
            a.id === 'bec' ||
            (shield === 'silent_ip' && (a.id === 'aitm_kit' || a.id === 'quishing' || a.id === 'otp_intercept')) ||
            (ev.gate === '1' && !blockedNow);
          if (needsGate2) {
            let callout = 'To 2nd Gate';
            if (a.id === 'port_out') callout = 'Ported #';
            else if (a.id === 'sim_farm') callout = 'Real SIMs';
            else if (a.id === 'oauth_consent') callout = 'App Token';
            else if (a.id === 'aitm_kit') callout = ev.gate === '2B' ? 'Relayed Login' : 'Tries 2B Reset';
            else if (a.id === 'quishing') callout = shield === 'silent_ip' ? 'Wi-Fi Step-Up' : 'Tries 2B Reset';
            else if (a.id === 'otp_intercept') callout = '2B SMS Reset';
            this.routeToSecondGate(a, callout, PAL.amber);
            continue;
          }
          // Breaches straight through Gate 1 on Express Lane
          a.targetY = 118;
          let leakPop = 'Slipped Gate 1!';
          if (a.id === 'push_bomb') leakPop = 'Push Approved!';
          else if (a.id === 'aitm_kit') leakPop = 'Relayed Login!';
          else if (a.id === 'quishing') leakPop = 'QR Phished!';
          else if (a.id === 'otp_intercept') leakPop = 'SMS Grabbed!';
          this.addPop(a.x, a.y - 36, leakPop, PAL.red);
          continue;
        }

        // Consumer SMS OTP Bots
        if (a.id === 'pumper') {
          if (shield === 'push' || shield === 'silent_ip' || shield === 'ts43' || shield === 'passkeys') {
            this.zapActor(a, 'No SMS to Pump', PAL.green, 335, a.y);
          } else {
            this.routeToSecondGate(a, 'Pumps OTP $$$', PAL.red);
          }
          continue;
        }

        // Fake Remote Hire: issued valid SSO/Passkey -> enters 2nd Gate for enrollment/risk signals
        if (a.id === 'fake_hire') {
          this.routeToSecondGate(a, shield === 'passkeys' ? 'Hired + Passkey' : 'Fake Hire', PAL.amber);
          continue;
        }

        // Synthetic Identity: it really is their SIM, so the login check passes every time
        if (a.id === 'synthetic') {
          this.routeToSecondGate(a, 'Own SIM: Passes', PAL.amber);
          continue;
        }

        // Stolen Session: walks straight past the login with a copied cookie, then tries a risky move
        if (a.id === 'session_hijack') {
          this.routeToSecondGate(a, 'Skips Login', PAL.red);
          continue;
        }

        // Fake Bank Caller: coached live into high-risk payout step-up
        if (a.id === 'scamcall') {
          this.routeToSecondGate(a, 'Coached Call', PAL.amber);
          continue;
        }

        // SIM Swap / eSIM Swap: always targets recovery/step-up
        if (a.id === 'sim_swap' || a.id === 'esim_swap') {
          this.routeToSecondGate(a, shield === 'passkeys' ? 'Tries Reset' : 'To Step-Up', PAL.amber);
          continue;
        }

        // Live SMS Phisher / Fake Text Smisher (aligned 100% with getThreatEvaluation!)
        if (a.id === 'sms_phish' || a.id === 'smisher') {
          if (shield === 'sms') {
            a.targetY = 118;
            this.addPop(a.x, a.y - 36, 'Phished SMS!', PAL.red);
            continue;
          }
          if (shield === 'rcs') {
            if (a.seq % 2 === 0) {
              this.zapActor(a, 'RCS Badge Stop', PAL.green, 335, a.y);
            } else {
              a.targetY = 118;
              this.addPop(a.x, a.y - 36, 'Phished Code', PAL.red);
            }
            continue;
          }
          if (shield === 'push') {
            if (pushMatch && a.seq % 2 === 0) {
              this.zapActor(a, 'Num Match Stop', PAL.green, 335, a.y);
            } else {
              a.targetY = 118;
              this.addPop(a.x, a.y - 36, pushMatch ? 'Relayed Push!' : 'Push Phished!', PAL.red);
            }
            continue;
          }
          if (shield === 'silent_ip') {
            this.routeToSecondGate(a, 'Wi-Fi Step-Up', PAL.amber);
            continue;
          }
          // Passkeys or TS.43
          if (door === 'ts43_step' || door === 'hard_lock') {
            this.zapActor(a, shield === 'passkeys' ? 'Passkey Stop' : 'Silent SIM Stop', PAL.green, 335, a.y);
          } else if (a.seq % 2 === 0) {
            this.zapActor(a, shield === 'passkeys' ? 'Passkey Stop' : 'Silent SIM Stop', PAL.green, 335, a.y);
          } else {
            this.routeToSecondGate(a, 'Tries 2B Reset', PAL.amber);
          }
          continue;
        }

        // AI Voice Clone (aligned 100% with getThreatEvaluation!)
        if (a.id === 'voice_clone') {
          if (shield === 'sms' || shield === 'rcs' || (shield === 'push' && !pushMatch)) {
            a.targetY = 118;
            this.addPop(a.x, a.y - 36, shield === 'push' ? 'Coached Push!' : 'Read Code Aloud', PAL.red);
            continue;
          }
          if (shield === 'push' && pushMatch) {
            if (fullSignals) {
              this.routeToSecondGate(a, 'Live Call Risk', PAL.amber);
            } else {
              a.targetY = 118;
              this.addPop(a.x, a.y - 36, 'Read Push #!', PAL.red);
            }
            continue;
          }
          if (shield === 'silent_ip') {
            this.routeToSecondGate(a, 'Wi-Fi Step-Up', PAL.amber);
            continue;
          }
          // Passkeys or TS.43
          if (fullSignals || door === 'ts43_step' || door === 'hard_lock') {
            this.zapActor(a, shield === 'passkeys' ? 'No Code to Read' : 'Silent SIM Stop', PAL.green, 335, a.y);
          } else if (a.seq % 2 === 0) {
            this.zapActor(a, 'Gate 1 Blocked', PAL.green, 335, a.y);
          } else {
            this.routeToSecondGate(a, 'Pushes 2B Reset', PAL.amber);
          }
          continue;
        }
      }

      // 2A. 2nd Gate Checkpoint A (x = 575): Carrier Signals Radar
      if (a.inStepUpLane && !a.passedStepSim && a.x >= 566) {
        a.passedStepSim = true;
        if (a.meta.generic) {
          const ev = this.getThreatEvaluation(a.id);
          const blockedNow = ev.score >= 1 || (ev.score === 0.5 && a.seq % 2 === 0);
          if (ev.gate === '2A' && blockedNow) {
            const msg = a.id === 'port_out' ? 'Port Caught' : a.id === 'sim_farm' ? 'SIM Farm Flag' : 'Signals Stop';
            this.zapActor(a, msg, PAL.green, 575, 268);
            continue;
          }
        } else {
          if (radar !== 'off' && (a.id === 'sim_swap' || a.id === 'esim_swap')) {
            this.zapActor(a, a.id === 'esim_swap' ? 'eSIM Caught' : 'SIM Swap Caught', PAL.green, 575, 268);
            continue;
          }
          if (fullSignals) {
            if (a.id === 'fake_hire' || a.id === 'synthetic') {
              this.zapActor(a, a.id === 'synthetic' ? 'KYC Mismatch' : 'KYC / Loc Flag', PAL.green, 575, 268);
              continue;
            }
            // Location only matters when 2B has no re-check of its own, so the popup matches the scored reason
            if (a.id === 'session_hijack' && a.seq % 2 === 0 && door === 'sms_open') {
              this.zapActor(a, 'Wrong Location', PAL.green, 575, 268);
              continue;
            }
            if (a.id === 'voice_clone' && shield === 'push' && pushMatch) {
              if (a.seq % 2 === 0) {
                this.zapActor(a, 'Live Call Alert', PAL.green, 575, 268);
                continue;
              }
            } else if (a.id === 'voice_clone' || a.id === 'scamcall') {
              this.zapActor(a, 'Live Call Alert', PAL.green, 575, 268);
              continue;
            }
            if (a.id === 'pumper') {
              this.zapActor(a, 'VoIP Bot Cut', PAL.green, 575, 268);
              continue;
            }
            if (a.id === 'fakeid' && !helpDesk && a.seq % 2 === 0) {
              this.zapActor(a, 'Recycled # Flag', PAL.green, 575, 268);
              continue;
            }
          }
        }
      }

      // 2B. 2nd Gate Checkpoint B (x = 740): API Step-Up + Recovery Policy
      if (a.inStepUpLane && !a.passedStepAuth && a.x >= 732) {
        a.passedStepAuth = true;

        if (!a.hostile) {
          if (door === 'hard_lock') {
            a.state = 'bonk';
            this.burst(a.x, a.y, PAL.amber, 10);
            this.addGoodTick(a.x, a.y - 34, 'lockout');
            this.sfx.play('bonk');
            this.recordOutcome(a, true, 'User Lockout');
            continue;
          } else {
            this.addGoodTick(a.x, a.y - 30, 'check');
          }
        } else {
          if (door === 'hard_lock') {
            this.zapActor(a, 'Hard Blocked', PAL.cyan, 740, a.y);
            continue;
          }
          if (a.meta.generic) {
            const ev = this.getThreatEvaluation(a.id);
            const blockedNow = ev.score >= 1 || (ev.score === 0.5 && a.seq % 2 === 0);
            if (ev.gate === '2B' && blockedNow) {
              let pop = 'Step-Up Stop';
              if (a.id === 'recovery_abuse') pop = 'KYC + ID Stop';
              else if (a.id === 'oauth_consent') pop = door === 'ts43_step' ? 'SIM Re-Check' : 'RCS Check';
              else if (a.id === 'bec') pop = helpDesk ? 'Mgr Callback' : '2B Wire Stop';
              else if (a.id === 'aitm_kit' || a.id === 'quishing' || a.id === 'otp_intercept') pop = 'Silent SIM Stop';
              this.zapActor(a, pop, PAL.green, 740, a.y);
              continue;
            }
            let leakPop = 'Slipped 2B';
            if (a.id === 'port_out') leakPop = 'No Port Check';
            else if (a.id === 'sim_farm') leakPop = 'Prepaid SIMs';
            else if (a.id === 'recovery_abuse') leakPop = 'Security Qs!';
            else if (a.id === 'oauth_consent') leakPop = 'Rogue Token!';
            else if (a.id === 'bec') leakPop = 'Fake Wire!';
            else if (a.id === 'otp_intercept') leakPop = 'SMS Reset!';
            else if (a.id === 'aitm_kit' || a.id === 'quishing') leakPop = 'Reset Bypassed';
            this.addPop(a.x, a.y - 36, leakPop, PAL.red);
            continue;
          }
          if (a.id === 'sim_swap' || a.id === 'esim_swap') {
            this.addPop(a.x, a.y - 36, 'No SIM Check', PAL.red);
          } else if (a.id === 'fake_hire' || a.id === 'synthetic') {
            this.addPop(a.x, a.y - 36, a.id === 'synthetic' ? 'Opens Account' : 'Need Full Signals', PAL.red);
          } else if (a.id === 'session_hijack') {
            if (door === 'ts43_step') {
              this.zapActor(a, 'SIM Re-Check', PAL.green, 740, a.y);
              continue;
            } else if (door === 'rcs_check' && a.seq % 2 === 0) {
              this.zapActor(a, 'Code to Real Phone', PAL.green, 740, a.y);
              continue;
            } else {
              this.addPop(a.x, a.y - 36, door === 'rcs_check' ? 'Talked Out Code' : 'No Re-Check', PAL.red);
            }
          } else if (a.id === 'scamcall') {
            this.addPop(a.x, a.y - 36, 'Need Scam Signal', PAL.red);
          } else if (a.id === 'pumper') {
            this.addPop(a.x, a.y - 36, 'OTP Pumped', PAL.red);
          } else if (a.id === 'helpdesk') {
            if (helpDesk) {
              this.zapActor(a, 'Mgr Pass Stop', PAL.green, 740, a.y);
              continue;
            } else {
              this.addPop(a.x, a.y - 36, 'Lost-Phone Lie', PAL.red);
            }
          } else if (a.id === 'fakeid') {
            if (helpDesk) {
              this.zapActor(a, 'KYC + ID Stop', PAL.green, 740, a.y);
              continue;
            } else {
              this.addPop(a.x, a.y - 36, 'Open SMS Reset', PAL.red);
            }
          } else if (a.id === 'sms_phish' || a.id === 'smisher') {
            if (door === 'ts43_step') {
              this.zapActor(a, 'Silent SIM Stop', PAL.green, 740, a.y);
              continue;
            } else if (door === 'rcs_check' && a.seq % 2 === 0) {
              this.zapActor(a, 'RCS Blocked', PAL.green, 740, a.y);
              continue;
            } else {
              this.addPop(a.x, a.y - 36, 'Reset Bypassed', PAL.red);
            }
          } else if (a.id === 'voice_clone') {
            if (door === 'ts43_step' && shield !== 'push') {
              this.zapActor(a, 'Silent SIM Stop', PAL.green, 740, a.y);
              continue;
            } else {
              this.addPop(a.x, a.y - 36, shield === 'push' ? 'Read Push #!' : 'Code Read Aloud', PAL.red);
            }
          }
        }
      }

      if (a.inStepUpLane && a.x >= 820) {
        a.targetY = 140;
      }

      // 3. Vault (x >= 905)
      if (a.x >= 905) {
        a.state = 'vault';
        if (a.hostile) {
          this.vaultFlash = this.reducedMotion ? -6 : -24;
          if (!this.reducedMotion) this.shake = 5;
          this.burst(940, 140, PAL.red, 16);
          this.sfx.play('breach');
          this.recordOutcome(a, false);
        } else {
          this.vaultFlash = this.reducedMotion ? 6 : 12;
          this.burst(940, 140, PAL.green, 7);
          this.sfx.play('ok');
          this.recordOutcome(a, false);
        }
      }
    }

    this.actors = this.actors.filter((a) => a.life > 0 && a.x > -20);
  }

  // Phones render the 1080px board at about 1/3 scale, so labels grow in compact mode to stay readable.
  fs(px) {
    return Math.round(px * (this.compact ? 1.5 : 1) * 10) / 10;
  }

  monoFont(px) {
    return `700 ${this.fs(px)}px "JetBrains Mono", monospace`;
  }

  drawPillText(text, x, y, fg, bg = 'rgba(5, 11, 16, 0.96)', borderCol = null, font = null) {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = font || this.monoFont(17);
    ctx.textAlign = 'center';
    const h = this.compact ? 38 : 28;
    const w = Math.ceil(ctx.measureText(text).width) + 22;
    const rx = Math.round(Math.max(24, Math.min(this.w - 24 - w, x - w / 2)));
    const ry = Math.round(y - h * 0.68);
    const tx = rx + w / 2;
    ctx.fillStyle = bg;
    ctx.fillRect(rx, ry, w, h);
    if (borderCol) {
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 2;
      ctx.strokeRect(rx, ry, w, h);
    }
    ctx.fillStyle = fg;
    ctx.fillText(text, tx, ry + h * 0.72);
    ctx.restore();
  }

  drawCrispLabel(text, x, y, fillCol, font) {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(6, 11, 18, 0.96)';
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
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(225, 218, 640, 102);

    const faintArrow = 'rgba(148, 163, 184, 0.16)';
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

    // High-contrast accessible lane cues (WCAG AA compliant on #0b1019, clear of actor nameplates)
    ctx.save();
    ctx.font = this.monoFont(13.5);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a8c2';
    ctx.fillText('1ST GATE', 42, 42);
    ctx.fillText('2ND GATE', 42, 332);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#9fb4cc';
    // Sits below the top-lane nameplates so walkers past Gate 1 never cover it
    ctx.fillText(cfg.rampLabel, 118, this.compact ? 224 : 220);
    ctx.restore();

    if (this.getActiveHackerIds().length === 0) {
      this.drawPillText(
        this.compact ? 'ALL ATTACKERS OFF' : 'ALL ATTACKERS OFF (Open Threats to turn ON)',
        540,
        120,
        PAL.amber,
        'rgba(8, 16, 24, 0.95)',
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
    ctx.lineWidth = 2.4;
    ctx.stroke();

    if (doubleRing) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = '#142b38';
    ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx - Math.cos(sweep) * 5, cy - Math.sin(sweep) * 5, 3.8, 0, Math.PI * 2); ctx.fill();

    this.drawCrispLabel(label, cx, labelY, col, this.monoFont(19));
    ctx.restore();
  }

  drawGates() {
    const ctx = this.ctx;
    const sweep = this.reducedMotion ? 0.2 : Math.sin(this.frame * 0.035) * 0.45;
    const isConsumer = this.track === 'consumer';

    if (!this.mysteryRevealed) {
      [
        { gx: 335, y1: 68, y2: 174, ly: 56 },
        { gx: 575, y1: 218, y2: 320, ly: 209 },
        { gx: 740, y1: 218, y2: 320, ly: 209 }
      ].forEach(({ gx, y1, y2, ly }) => {
        ctx.save();
        ctx.strokeStyle = PAL.purple;
        ctx.lineWidth = 4;
        ctx.setLineDash([7, 7]);
        ctx.beginPath(); ctx.moveTo(gx, y1); ctx.lineTo(gx, y2); ctx.stroke();
        this.drawCrispLabel('???', gx, ly, PAL.purple, this.monoFont(20));
        ctx.restore();
      });
      return;
    }

    const { radar, shield, door, helpDesk, pushMatch } = this.stack;

    if (this.mode === 'defend' && this.focusSlot) {
      ctx.save();
      ctx.strokeStyle = 'rgba(235, 106, 56, 0.75)';
      ctx.fillStyle = 'rgba(235, 106, 56, 0.08)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([6, 4]);
      if (this.focusSlot === 'shield') {
        // Wide enough for PASSKEY ONLY / PUSH APPROVE without touching the dashed edge
        if (this.compact) { ctx.beginPath(); ctx.roundRect(250, 21, 170, 161, 10); ctx.fill(); ctx.stroke(); }
        else { ctx.beginPath(); ctx.roundRect(252, 30, 166, 152, 10); ctx.fill(); ctx.stroke(); }
      } else if (this.focusSlot === 'radar') {
        if (radar === 'all') {
          ctx.beginPath(); ctx.roundRect(96, 30, 168, 144, 10); ctx.fill(); ctx.stroke();
        } else {
          ctx.beginPath(); ctx.roundRect(466, 186, 192, 140, 10); ctx.fill(); ctx.stroke();
        }
      } else if (this.focusSlot === 'door') {
        ctx.beginPath(); ctx.roundRect(682, 186, 146, 140, 10); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    // 1st Gate: Front Login (x = 335)
    let col = PAL.red; let beams = 1; let dash = true; let name = 'SMS CODE';
    if (shield === 'passkeys') { col = isConsumer ? PAL.amber : PAL.cyan; beams = 3; dash = false; name = isConsumer ? 'PASSKEY ONLY' : 'PASSKEYS'; }
    else if (shield === 'ts43') { col = PAL.green; beams = 3; dash = false; name = 'SILENT SIM'; }
    else if (shield === 'silent_ip') { col = PAL.amber; beams = 2; dash = true; name = 'CELL IP'; }
    else if (shield === 'push') {
      col = pushMatch ? PAL.amber : PAL.red;
      beams = pushMatch ? 2 : 1;
      dash = true;
      name = this.compact ? (pushMatch ? 'PUSH MATCH' : 'PUSH') : (pushMatch ? 'PUSH + MATCH' : 'PUSH APPROVE');
    }
    else if (shield === 'rcs') { col = PAL.amber; beams = 2; dash = true; name = 'RCS CODE'; }

    ctx.fillStyle = PAL.wallTop;
    ctx.fillRect(321, 63, 28, 7);
    ctx.fillRect(321, 172, 28, 7);

    ctx.save();
    ctx.shadowColor = col;
    ctx.shadowBlur = dash ? 4 : 12;
    ctx.strokeStyle = col;
    ctx.lineWidth = beams === 3 ? 3.6 : 2.8;
    if (dash) ctx.setLineDash([7, 5]);
    (beams === 3 ? [-7, 0, 7] : beams === 2 ? [-4, 4] : [0]).forEach((dx) => {
      ctx.beginPath(); ctx.moveTo(335 + dx, 70); ctx.lineTo(335 + dx, 172); ctx.stroke();
    });
    ctx.restore();

    this.drawCrispLabel(name, 335, this.compact ? 57 : 55, col, this.monoFont(19.5));

    // 2A: Carrier Signals Radar
    if (radar === 'all') {
      this.drawRadarDish(180, 120, 100, PAL.amber, sweep, this.compact ? 'ALL ($$$)' : 'ALL LOGINS ($$$)', this.compact ? 92 : 55, true);
      this.drawCrispLabel(this.compact ? 'AT GATE 1' : 'SIGNALS AT 1ST GATE', this.compact ? 520 : 542, 209, '#cbd5e1', this.monoFont(17.5));
    } else if (radar === 'insights') {
      this.drawRadarDish(575, 266, 114, PAL.green, sweep, 'FULL SIGNALS', 209, true);
    } else if (radar === 'risk') {
      this.drawRadarDish(575, 266, 105, PAL.amber, sweep, 'SIM SWAP', 209, false);
    } else {
      ctx.fillStyle = '#15232d';
      ctx.beginPath(); ctx.arc(575, 266, 12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.2; ctx.stroke();
      this.drawCrispLabel('SIGNALS: OFF', 550, 209, PAL.red, this.monoFont(19));
    }

    // 2B: API Step-Up + Recovery Policy (x = 740)
    ctx.save();
    const policyTag = isConsumer ? 'KYC' : 'MGR';
    let dCol = PAL.red; let dName = helpDesk ? `SMS + ${policyTag}` : 'SMS';
    if (door === 'ts43_step') {
      dCol = PAL.green;
      dName = helpDesk ? `SIM + ${policyTag}` : 'SILENT SIM';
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
      ctx.lineWidth = 3.4;
      const offsets = helpDesk ? [-6, 0, 6] : [-4, 4];
      offsets.forEach((dx) => {
        ctx.beginPath(); ctx.moveTo(740 + dx, 220); ctx.lineTo(740 + dx, 318); ctx.stroke();
      });
    } else {
      ctx.strokeStyle = dCol;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(740, 220); ctx.lineTo(740, 318); ctx.stroke();
    }
    ctx.restore();

    this.drawCrispLabel(dName, 760, 209, dCol, this.monoFont(19));
  }

  drawVault(dt = 1) {
    const ctx = this.ctx;
    const cx = 960; const cy = 140;
    const col = this.vaultFlash < 0 ? PAL.red : this.vaultFlash > 0 ? PAL.green : PAL.cyan;
    if (this.vaultFlash > 0) this.vaultFlash = Math.max(0, this.vaultFlash - dt);
    if (this.vaultFlash < 0) this.vaultFlash = Math.min(0, this.vaultFlash + dt);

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
    ctx.fillRect(cx - 46, cy - 52, 92, 104);
    ctx.strokeStyle = col;
    ctx.lineWidth = 3.2;
    ctx.strokeRect(cx - 46, cy - 52, 92, 104);

    ctx.strokeStyle = PAL.white;
    ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(cx, cy - 8, 22, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.6;
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI / 2) * i + (this.running && !this.reducedMotion ? this.frame * 0.01 : 0);
      ctx.beginPath();
      ctx.moveTo(cx, cy - 8);
      ctx.lineTo(cx + Math.cos(a) * 18, cy - 8 + Math.sin(a) * 18);
      ctx.stroke();
    }
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx, cy - 8, 5, 0, Math.PI * 2); ctx.fill();

    this.drawCrispLabel('VAULT', cx, cy + (this.compact ? 38 : 40), PAL.white, this.monoFont(this.compact ? 16.5 : 19));

    if (this.vaultBanner && this.vaultBanner.life > 0) {
      this.drawPillText(
        this.vaultBanner.text,
        cx - 24,
        cy - 66,
        this.vaultBanner.color,
        'rgba(5, 11, 16, 0.96)',
        this.vaultBanner.color,
        this.monoFont(14)
      );
      this.vaultBanner.life -= dt;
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

      const spriteScale = this.compact ? 1.42 : 1.18;
      ctx.translate(x, y);
      ctx.scale(spriteScale, spriteScale);
      ctx.translate(-x, -y);

      if (a.state === 'zapped') {
        ctx.strokeStyle = PAL.cyan;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(x, y - 4, 26, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!a.hostile) {
        const p = a.persona || GOOD_USER_VARIANTS[0];

        ctx.fillStyle = 'rgba(52, 211, 153, 0.34)';
        ctx.beginPath(); ctx.ellipse(x, y + 17, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.ellipse(x, y + 17, 19, 6.4, 0, 0, Math.PI * 2); ctx.stroke();

        ctx.fillStyle = '#0c261d';
        ctx.fillRect(x - 8 + step, y + 9, 6, 8);
        ctx.fillRect(x + 2 - step, y + 9, 6, 8);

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

        ctx.fillStyle = p.skin;
        ctx.beginPath(); ctx.arc(x, y - 14 + bob, 8.8, 0, Math.PI * 2); ctx.fill();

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

      // Hostile arcade character sprites
      ctx.fillStyle = 'rgba(255, 64, 98, 0.34)';
      ctx.beginPath(); ctx.ellipse(x, y + 17, 19, 6.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ff5270';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(x, y + 17, 18.5, 6, 0, 0, Math.PI * 2); ctx.stroke();

      ctx.fillStyle = '#0b131a';
      ctx.fillRect(x - 8 + step, y + 9, 6, 8);
      ctx.fillRect(x + 2 - step, y + 9, 6, 8);

      if (a.id === 'sim_swap') {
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
      } else if (a.id === 'sms_phish' || a.id === 'smisher') {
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
      } else if (a.id === 'helpdesk') {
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
        ctx.fillStyle = '#8f241c';
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#130c12';
        ctx.beginPath(); ctx.arc(x + 1, y - 14.2 + bob, 7.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = PAL.amber;
        ctx.fillRect(x - 2, y - 16.8 + bob, 2.5, 2.2);
        ctx.fillRect(x + 3.5, y - 16.8 + bob, 2.5, 2.2);
        ctx.fillRect(x + 1, y - 14.2 + bob, 2, 1.8);
        ctx.strokeStyle = PAL.amber;
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(x, y - 16 + bob, 10.2, Math.PI, Math.PI * 1.9); ctx.stroke();
        ctx.fillStyle = PAL.amber;
        ctx.fillRect(x + 4, y - 11.5 + bob, 8, 2.5);
      } else if (a.id === 'fake_hire') {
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
        ctx.fillStyle = '#0d1b26';
        ctx.fillRect(x + 10, y - 9 + bob, 12, 10);
        ctx.strokeStyle = PAL.cyan;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(x + 10, y - 9 + bob, 12, 10);
      } else if (a.id === 'voice_clone') {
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
      } else if (a.id === 'session_hijack') {
        // Hooded figure holding a stolen cookie
        ctx.fillStyle = '#1f2d12';
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = '#2b3d18';
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 10.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0b1208';
        ctx.beginPath(); ctx.arc(x + 1, y - 13.8 + bob, 6.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#a3e635';
        ctx.fillRect(x - 3, y - 16 + bob, 9, 3);
        ctx.fillStyle = '#b7793a';
        ctx.beginPath(); ctx.arc(x + 16, y - 4 + bob, 6.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3b2210';
        ctx.fillRect(x + 13, y - 7 + bob, 2.2, 2.2);
        ctx.fillRect(x + 17.5, y - 5 + bob, 2.2, 2.2);
        ctx.fillRect(x + 14.5, y - 2 + bob, 2.2, 2.2);
      } else if (a.id === 'synthetic') {
        // Stitched-together face holding a fake ID
        ctx.fillStyle = '#3a1630';
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = '#f472b6';
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.2, Math.PI / 2, Math.PI * 1.5); ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.2, -Math.PI / 2, Math.PI / 2); ctx.fill();
        ctx.strokeStyle = PAL.white;
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(x, y - 23.5 + bob); ctx.lineTo(x, y - 5.5 + bob); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - 2, y - 20 + bob); ctx.lineTo(x + 2, y - 20 + bob);
        ctx.moveTo(x - 2, y - 15 + bob); ctx.lineTo(x + 2, y - 15 + bob);
        ctx.moveTo(x - 2, y - 10 + bob); ctx.lineTo(x + 2, y - 10 + bob);
        ctx.stroke();
        ctx.fillStyle = '#0a121d';
        ctx.fillRect(x - 5, y - 16.5 + bob, 3, 2.5);
        ctx.fillRect(x + 2.5, y - 16.5 + bob, 3, 2.5);
        ctx.fillStyle = PAL.white;
        ctx.fillRect(x + 10, y - 10 + bob, 13, 9);
        ctx.fillStyle = '#f472b6';
        ctx.fillRect(x + 11.5, y - 8.5 + bob, 4, 5);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(x + 16.5, y - 8 + bob, 5, 1.6);
        ctx.fillRect(x + 16.5, y - 5 + bob, 4, 1.6);
      } else if (a.id === 'fakeid') {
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
      } else if (a.meta.sprite) {
        const sp = a.meta.sprite;
        const acc = a.meta.accent || PAL.amber;
        ctx.fillStyle = sp.body;
        ctx.fillRect(x - 11, y - 7 + bob, 22, 17);
        ctx.fillStyle = sp.visor;
        ctx.fillRect(x - 11, y - 7 + bob, 22, 3);
        ctx.fillStyle = sp.head;
        ctx.beginPath(); ctx.arc(x, y - 14.5 + bob, 9.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = sp.visor;
        ctx.fillRect(x - 5.5, y - 17 + bob, 13, 4);
        ctx.fillStyle = PAL.white;
        ctx.fillRect(x - 2, y - 16 + bob, 2.5, 2);
        ctx.fillRect(x + 3.5, y - 16 + bob, 2.5, 2);
        if (sp.prop === 'bell') {
          ctx.fillStyle = acc;
          ctx.beginPath(); ctx.arc(x + 15, y - 6 + bob, 5, Math.PI, 0); ctx.lineTo(x + 21, y + 1 + bob); ctx.lineTo(x + 9, y + 1 + bob); ctx.closePath(); ctx.fill();
          ctx.fillStyle = sp.visor;
          ctx.beginPath(); ctx.arc(x + 15, y + 2.5 + bob, 2, 0, Math.PI * 2); ctx.fill();
        } else if (sp.prop === 'list') {
          ctx.fillStyle = PAL.white;
          ctx.fillRect(x + 11, y - 10 + bob, 10, 12);
          ctx.fillStyle = acc;
          ctx.fillRect(x + 13, y - 8 + bob, 6, 2);
          ctx.fillRect(x + 13, y - 4.5 + bob, 5, 2);
          ctx.fillRect(x + 13, y - 1 + bob, 6, 2);
        } else if (sp.prop === 'hook') {
          ctx.strokeStyle = acc;
          ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(x + 15, y - 13 + bob); ctx.lineTo(x + 15, y - 1 + bob); ctx.arc(x + 18, y - 1 + bob, 3.2, Math.PI, 0, true); ctx.stroke();
        } else if (sp.prop === 'qr') {
          ctx.fillStyle = PAL.white;
          ctx.fillRect(x + 11, y - 10 + bob, 11, 11);
          ctx.fillStyle = '#090e14';
          ctx.fillRect(x + 12.5, y - 8.5 + bob, 3, 3);
          ctx.fillRect(x + 17.5, y - 8.5 + bob, 3, 3);
          ctx.fillRect(x + 12.5, y - 3.5 + bob, 3, 3);
          ctx.fillRect(x + 17.5, y - 3.5 + bob, 2, 2);
        } else if (sp.prop === 'tower') {
          ctx.strokeStyle = acc;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(x + 12, y + 3 + bob); ctx.lineTo(x + 16, y - 11 + bob); ctx.lineTo(x + 20, y + 3 + bob); ctx.stroke();
          ctx.fillStyle = sp.visor;
          ctx.beginPath(); ctx.arc(x + 16, y - 12 + bob, 2.4, 0, Math.PI * 2); ctx.fill();
        } else if (sp.prop === 'antenna') {
          ctx.strokeStyle = acc;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(x + 15, y + 2 + bob); ctx.lineTo(x + 15, y - 11 + bob); ctx.stroke();
          ctx.beginPath(); ctx.arc(x + 15, y - 10 + bob, 4.5, -0.8, 0.8); ctx.stroke();
          ctx.beginPath(); ctx.arc(x + 15, y - 10 + bob, 4.5, Math.PI - 0.8, Math.PI + 0.8); ctx.stroke();
        } else if (sp.prop === 'question') {
          ctx.fillStyle = acc;
          ctx.beginPath(); ctx.arc(x + 16, y - 5 + bob, 6.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#1b0b12';
          ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('?', x + 16, y - 1 + bob);
        } else if (sp.prop === 'rack') {
          ctx.fillStyle = '#161b26';
          ctx.fillRect(x + 11, y - 11 + bob, 10, 14);
          ctx.strokeStyle = acc;
          ctx.lineWidth = 1.4;
          ctx.strokeRect(x + 11, y - 11 + bob, 10, 14);
          ctx.fillStyle = acc;
          ctx.fillRect(x + 13, y - 8 + bob, 6, 2);
          ctx.fillRect(x + 13, y - 4 + bob, 6, 2);
          ctx.fillRect(x + 13, y + 0 + bob, 6, 2);
        } else if (sp.prop === 'badge') {
          ctx.fillStyle = acc;
          ctx.beginPath(); ctx.arc(x + 16, y - 4 + bob, 5.8, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#0b1829';
          ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(x + 13.5, y - 4 + bob); ctx.lineTo(x + 15.4, y - 2 + bob); ctx.lineTo(x + 19, y - 6.5 + bob); ctx.stroke();
        } else if (sp.prop === 'mail') {
          ctx.fillStyle = PAL.white;
          ctx.fillRect(x + 10, y - 8 + bob, 12, 9);
          ctx.strokeStyle = acc;
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(x + 10, y - 8 + bob); ctx.lineTo(x + 16, y - 3 + bob); ctx.lineTo(x + 22, y - 8 + bob); ctx.stroke();
        }
      } else {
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

      // High-contrast attacker nameplate: 2 lines on desktop, 1 big line on phones
      if (this.compact) {
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, a.life));
        ctx.font = this.monoFont(18);
        ctx.textAlign = 'center';
        const label = a.meta.shortMobile || a.meta.line1;
        const lw = ctx.measureText(label).width + 20;
        const lx = Math.round(Math.max(24, Math.min(this.w - 24 - lw, x - lw / 2)));
        ctx.fillStyle = 'rgba(4, 9, 15, 0.97)';
        ctx.fillRect(lx, y + 22, Math.round(lw), 36);
        ctx.strokeStyle = 'rgba(255, 82, 112, 0.92)';
        ctx.lineWidth = 2.4;
        ctx.strokeRect(lx, y + 22, Math.round(lw), 36);
        ctx.fillStyle = '#ffe4e8';
        ctx.fillText(label, lx + lw / 2, y + 49);
        ctx.restore();
        continue;
      }
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      const w1 = ctx.measureText(a.meta.line1).width;
      const w2 = ctx.measureText(a.meta.line2).width;
      const pillW = Math.max(w1, w2) + 22;
      const px = Math.round(x - pillW / 2);
      ctx.fillStyle = 'rgba(4, 9, 15, 0.97)';
      ctx.fillRect(px, y + 16, Math.round(pillW), 41);
      ctx.strokeStyle = 'rgba(255, 82, 112, 0.92)';
      ctx.lineWidth = 2;
      ctx.strokeRect(px, y + 16, Math.round(pillW), 41);
      ctx.fillStyle = '#ffbdc7';
      ctx.fillText(a.meta.line1, x, y + 34);
      ctx.fillStyle = PAL.white;
      ctx.fillText(a.meta.line2, x, y + 52);

      ctx.restore();
    }
  }

  drawVfx(dt = 1) {
    const ctx = this.ctx;

    this.beams = this.beams.filter((b) => b.life > 0);
    for (const b of this.beams) {
      ctx.save(); ctx.globalAlpha = Math.min(1, b.life / 10);
      ctx.strokeStyle = b.color; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
      ctx.strokeStyle = PAL.white; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
      ctx.restore();
      b.life -= dt;
    }

    this.sparks = this.sparks.filter((s) => s.life > 0);
    for (const s of this.sparks) {
      ctx.fillStyle = s.color;
      ctx.fillRect(Math.round(s.x), Math.round(s.y), 4, 4);
      s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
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
      if (!this.reducedMotion) g.y -= 0.24 * dt;
      g.life -= dt;
    }

    this.pops = this.pops.filter((p) => p.life > 0);
    for (const p of this.pops) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 20);
      this.drawPillText(p.text, p.x, p.y, p.color, 'rgba(4, 10, 15, 0.96)', p.color);
      ctx.restore();
      if (!this.reducedMotion && p.rise !== false) p.y -= 0.22 * dt;
      p.life -= dt;
    }

    if (!this.running) {
      const pw = this.compact ? 300 : 210;
      const ph = this.compact ? 80 : 56;
      ctx.fillStyle = 'rgba(6, 14, 20, 0.9)';
      ctx.fillRect(540 - pw / 2, 176 - ph / 2, pw, ph);
      ctx.strokeStyle = PAL.amber; ctx.lineWidth = 2.5; ctx.strokeRect(540 - pw / 2, 176 - ph / 2, pw, ph);
      ctx.fillStyle = PAL.amber;
      ctx.font = this.monoFont(20);
      ctx.textAlign = 'center';
      ctx.fillText('PAUSED', 540, 176 + this.fs(7));
    }
  }

  renderOnce() {
    this.drawFrame(0);
  }

  drawFrame(dt) {
    const cssW = this.canvas.clientWidth || 0;
    this.compact = cssW > 0 && cssW < 640;
    if (dt > 0) this.step(dt);
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (this.shake > 0) {
      ctx.translate(((Math.floor(this.frame) % 2) * 2 - 1) * 4, (((Math.floor(this.frame) + 1) % 2) * 2 - 1) * 3);
      this.shake = Math.max(0, this.shake - dt);
    }
    this.drawStage();
    this.drawGates();
    this.drawVault(dt);
    this.drawCharacters();
    this.drawVfx(dt);
    ctx.restore();
  }

  startLoop() {
    if (this.rafId !== null) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.lastTs = null;
    const tick = (ts) => {
      if (!this.running || (typeof document !== 'undefined' && document.hidden)) {
        this.rafId = null;
        this.lastTs = null;
        return;
      }
      const rawDt = this.lastTs === null ? 1 : (ts - this.lastTs) / 16.6667;
      this.lastTs = ts;
      const dt = Math.max(0.2, Math.min(rawDt, 3));
      this.frame += dt;
      this.drawFrame(dt);
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  stopLoop() {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastTs = null;
  }
}

export function renderGoodUserSvg(wifi = false) {
  if (!wifi) {
    return `<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#09241a"/><rect x="10.5" y="9" width="15" height="15" rx="7" fill="#2a1b14"/><circle cx="18" cy="14.5" r="5.5" fill="#e8be9e"/><path d="M12.2 14.5a6 6 0 0 1 11.6 0v-1.2a6 6 0 0 0-11.6 0z" fill="#2a1b14"/><rect x="9" y="21" width="18" height="12" rx="4" fill="#2ee89e"/><circle cx="18" cy="27" r="4.5" fill="#f5fcff"/><path d="M15.8 27l1.5 1.6 2.9-3.1" fill="none" stroke="#0b3b28" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  const wifiArcs = `<path d="M12 6.5a8 8 0 0 1 12 0M14.5 9.2a4.5 4.5 0 0 1 7 0" fill="none" stroke="#4be0ff" stroke-width="2" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#09241a"/>${wifiArcs}<circle cx="18" cy="15.2" r="5.5" fill="#ffe0c4"/><path d="M12.5 14.2a5.8 5.8 0 0 1 11 0c-1.8-1.5-9.2-1.5-11 0z" fill="#4a2e1f"/><rect x="9" y="21.5" width="18" height="11.5" rx="4" fill="#2ee89e"/><circle cx="18" cy="27.2" r="4.4" fill="#f5fcff"/><path d="M15.8 27.2l1.5 1.5 2.9-3" fill="none" stroke="#0b3b28" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

export function renderMiniCharacterSvg(charId) {
  if (charId === 'sim_swap') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#1e0c12"/><circle cx="15" cy="14" r="7.5" fill="#141926"/><rect x="9.5" y="11.5" width="11.5" height="4.2" fill="#fb7185"/><rect x="11.5" y="12.5" width="2.4" height="2.2" fill="#f5fcff"/><rect x="16.5" y="12.5" width="2.4" height="2.2" fill="#f5fcff"/><rect x="7" y="22" width="16" height="12" fill="#36131c"/><rect x="7" y="22" width="16" height="3.5" fill="#fb7185"/><rect x="24" y="13" width="9" height="12" fill="#ffd257"/><rect x="26" y="17" width="5" height="5" fill="#5c3c00"/></svg>`;
  }
  if (charId === 'sms_phish' || charId === 'smisher') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#1b0d26"/><circle cx="18" cy="14" r="9" fill="#b44cff"/><rect x="10" y="21" width="16" height="13" fill="#40185c"/><rect x="13" y="12" width="3.5" height="3.5" fill="#ffd257"/><rect x="20" y="12" width="3.5" height="3.5" fill="#ffd257"/></svg>`;
  }
  if (charId === 'helpdesk') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#21100c"/><circle cx="18" cy="14" r="8" fill="#8f241c"/><circle cx="18" cy="14.2" r="5.6" fill="#130c12"/><rect x="14.5" y="12.2" width="2.4" height="2" fill="#ffd257"/><rect x="19.2" y="12.2" width="2.4" height="2" fill="#ffd257"/><path d="M9 14a9 9 0 0 1 18 0" fill="none" stroke="#ffd257" stroke-width="2.4"/><rect x="20" y="16.5" width="8" height="2.4" fill="#ffd257"/><rect x="9" y="22" width="18" height="12" fill="#7c211b"/><circle cx="18" cy="27.5" r="3" fill="#1b0b0d"/></svg>`;
  }
  if (charId === 'fake_hire') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#0d1924"/><circle cx="15" cy="14" r="7.6" fill="#101824" stroke="#334e6b" stroke-width="1.4"/><rect x="10.5" y="12" width="10" height="3.4" fill="#38bdf8"/><rect x="7" y="22" width="16" height="12" fill="#1b2b3b"/><rect x="7" y="22" width="16" height="3" fill="#fb7185"/><rect x="23" y="16" width="10" height="10" fill="#0d1b26" stroke="#38bdf8" stroke-width="1.6"/></svg>`;
  }
  if (charId === 'voice_clone') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#210a16"/><rect x="9" y="7" width="18" height="14" fill="#203344" stroke="#ff427b" stroke-width="2"/><rect x="13" y="13" width="10" height="3.5" fill="#4be0ff"/><rect x="9" y="22" width="18" height="12" fill="#4f1329"/></svg>`;
  }
  if (charId === 'pumper') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#241608"/><line x1="18" y1="4" x2="18" y2="9" stroke="#fbbf24" stroke-width="2"/><circle cx="18" cy="4" r="2.2" fill="#fbbf24"/><rect x="9" y="9" width="18" height="12" fill="#2b1e16" stroke="#fbbf24" stroke-width="1.8"/><rect x="13" y="13" width="3.5" height="3.5" fill="#fb7185"/><rect x="19.5" y="13" width="3.5" height="3.5" fill="#fb7185"/><rect x="9" y="22" width="18" height="12" fill="#5c2b10"/></svg>`;
  }
  if (charId === 'scamcall') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#220b14"/><circle cx="15" cy="14" r="7.6" fill="#2c0b18" stroke="#fb7185" stroke-width="1.4"/><rect x="12" y="12.4" width="2.4" height="2.2" fill="#fbbf24"/><rect x="16.5" y="12.4" width="2.4" height="2.2" fill="#fbbf24"/><rect x="7" y="22" width="16" height="12" fill="#5c1428"/><rect x="22" y="10" width="4.5" height="12" rx="1.5" fill="#fb7185"/><path d="M28 12a6 6 0 0 1 0 8M31 9.5a9.5 9.5 0 0 1 0 13" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  }
  if (charId === 'session_hijack') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#121a0a"/><circle cx="15" cy="14" r="8" fill="#2b3d18"/><circle cx="15.6" cy="14.6" r="5.4" fill="#0b1208"/><rect x="12.5" y="12.6" width="7" height="2.6" fill="#a3e635"/><rect x="7" y="22" width="16" height="12" fill="#1f2d12"/><circle cx="27" cy="22" r="5.6" fill="#b7793a"/><rect x="24.6" y="19.6" width="2" height="2" fill="#3b2210"/><rect x="28.2" y="21.4" width="2" height="2" fill="#3b2210"/><rect x="25.6" y="24" width="2" height="2" fill="#3b2210"/></svg>`;
  }
  if (charId === 'synthetic') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#1c0b18"/><path d="M15 6.6a7.4 7.4 0 0 0 0 14.8z" fill="#f472b6"/><path d="M15 6.6a7.4 7.4 0 0 1 0 14.8z" fill="#38bdf8"/><path d="M15 6.6v14.8M13.4 9.6h3.2M13.4 14h3.2M13.4 18.4h3.2" stroke="#f8fafc" stroke-width="1.1"/><rect x="11" y="12.4" width="2.4" height="2.2" fill="#0a121d"/><rect x="16.8" y="12.4" width="2.4" height="2.2" fill="#0a121d"/><rect x="7" y="22" width="16" height="12" fill="#3a1630"/><rect x="22.5" y="15" width="11" height="8" fill="#f1f5f9"/><rect x="23.8" y="16.4" width="3.4" height="4.4" fill="#f472b6"/><rect x="28" y="17" width="4.2" height="1.3" fill="#64748b"/><rect x="28" y="19.4" width="3.4" height="1.3" fill="#64748b"/></svg>`;
  }
  if (charId === 'fakeid') {
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#0d1c28"/><circle cx="15" cy="14" r="7.4" fill="#27384d"/><path d="M15 6.6a7.4 7.4 0 0 1 0 14.8z" fill="#38bdf8"/><rect x="11.2" y="12.5" width="2.6" height="2.2" fill="#0a121d"/><rect x="16.4" y="12.5" width="2.6" height="2.2" fill="#0a121d"/><rect x="7" y="22" width="16" height="12" fill="#1b3145"/><rect x="23" y="15" width="10" height="8" fill="#f1f5f9"/><rect x="24.5" y="16.5" width="3.5" height="3.5" fill="#fb7185"/></svg>`;
  }
  const meta = ALL_HACKERS_BY_ID[charId];
  if (meta && meta.sprite) {
    const sp = meta.sprite;
    const acc = meta.accent || '#fbbf24';
    const props = {
      bell: `<path d="M23 22a4.5 4.5 0 0 1 9 0l1.5 4.5h-12z" fill="${acc}"/><circle cx="27.5" cy="28" r="1.8" fill="${sp.visor}"/>`,
      list: `<rect x="23" y="15" width="9" height="12" fill="#f5fcff"/><rect x="24.6" y="17.5" width="5.8" height="1.8" fill="${acc}"/><rect x="24.6" y="20.6" width="4.8" height="1.8" fill="${acc}"/><rect x="24.6" y="23.6" width="5.8" height="1.8" fill="${acc}"/>`,
      hook: `<path d="M27 13v10a3 3 0 0 0 6 0" fill="none" stroke="${acc}" stroke-width="2.2" stroke-linecap="round"/>`,
      qr: `<rect x="23" y="15" width="10" height="10" fill="#f5fcff"/><rect x="24.5" y="16.5" width="2.6" height="2.6" fill="#090e14"/><rect x="29" y="16.5" width="2.6" height="2.6" fill="#090e14"/><rect x="24.5" y="21" width="2.6" height="2.6" fill="#090e14"/><rect x="29.4" y="21.4" width="2" height="2" fill="#090e14"/>`,
      tower: `<path d="M24 27l3.5-12L31 27" fill="none" stroke="${acc}" stroke-width="2" stroke-linejoin="round"/><circle cx="27.5" cy="14" r="2.2" fill="${sp.visor}"/>`,
      antenna: `<line x1="27.5" y1="27" x2="27.5" y2="15" stroke="${acc}" stroke-width="2"/><path d="M24 14a4.5 4.5 0 0 0 0 5M31 14a4.5 4.5 0 0 1 0 5" fill="none" stroke="${sp.visor}" stroke-width="1.8" stroke-linecap="round"/>`,
      question: `<circle cx="28" cy="21" r="5.5" fill="${acc}"/><text x="28" y="24.5" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#1b0b12">?</text>`,
      rack: `<rect x="23" y="14" width="9.5" height="13" fill="#161b26" stroke="${acc}" stroke-width="1.4"/><rect x="24.8" y="16.5" width="6" height="1.8" fill="${acc}"/><rect x="24.8" y="20" width="6" height="1.8" fill="${acc}"/><rect x="24.8" y="23.5" width="6" height="1.8" fill="${acc}"/>`,
      badge: `<circle cx="28" cy="21" r="5.4" fill="${acc}"/><path d="M25.6 21l1.6 1.7 3.2-3.4" fill="none" stroke="#0b1829" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
      mail: `<rect x="22" y="17" width="11.5" height="8.5" fill="#f5fcff"/><path d="M22 17l5.75 4.5L33.5 17" fill="none" stroke="${acc}" stroke-width="1.8" stroke-linejoin="round"/>`
    };
    return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="${sp.head}"/><circle cx="15" cy="14" r="7.4" fill="${sp.body}" stroke="${sp.visor}" stroke-width="1.2"/><rect x="10" y="11.8" width="10.5" height="3.6" fill="${sp.visor}"/><rect x="12" y="12.6" width="2.2" height="2" fill="#f5fcff"/><rect x="16.4" y="12.6" width="2.2" height="2" fill="#f5fcff"/><rect x="7" y="22" width="16" height="12" fill="${sp.body}"/><rect x="7" y="22" width="16" height="2.8" fill="${sp.visor}"/>${props[sp.prop] || ''}</svg>`;
  }
  return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect width="36" height="36" fill="#241308"/><circle cx="15" cy="14" r="7.6" fill="#171c28"/><rect x="9.5" y="11.5" width="12" height="3.8" fill="#ff4d6a"/><rect x="16.5" y="12.3" width="3.2" height="2" fill="#ffd257"/><rect x="8" y="22" width="16" height="12" fill="#823110"/><rect x="8" y="26" width="16" height="2.5" fill="#fbbf24"/><rect x="24" y="14" width="9" height="9" fill="#f5fcff"/><rect x="26" y="16" width="3" height="3" fill="#090e14"/></svg>`;
}
