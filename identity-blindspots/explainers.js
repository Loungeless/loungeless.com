/*
 * IDENTITY BLINDSPOTS: attack explainers (v32)
 * Each attack is a 4-step storyboard plus the single check that breaks the chain.
 * The storyboard plays twice: once with no fix (attacker reaches the vault), once with the fix
 * (a shield lands on the step where the defense stops it). Pure DOM + inline SVG + CSS classes,
 * so it stays light, works under the page CSP (no inline style attributes), and respects
 * prefers-reduced-motion by showing a static, fully readable board instead of animating.
 */

const svg = (body) =>
  `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

export const ICONS = {
  search: svg('<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>'),
  headset: svg('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20a3 3 0 0 1-3 2h-3"/>'),
  key: svg('<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2 2M15 8l2 2"/>'),
  vault: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v1M12 15v1M8 12h1M15 12h1M6 20v1.5M18 20v1.5"/>'),
  idcard: svg('<rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5.5 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14 10h5M14 13.5h4"/>'),
  laptop: svg('<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>'),
  video: svg('<rect x="2.5" y="6" width="13" height="12" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/>'),
  sms: svg('<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>'),
  link: svg('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  code: svg('<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6.5 10v4M10 10h2l-2 4h2M15 10h2.5l-1.5 2 1.5 2H15"/>'),
  voice: svg('<path d="M3 12h1.5M6.5 8v8M10 5v14M13.5 9v6M17 7v10M20.5 11v2"/>'),
  phone: svg('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18h2"/>'),
  call: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
  store: svg('<path d="M3 9 5 4h14l2 5"/><path d="M4 9v11h16V9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M10 20v-5h4v5"/>'),
  sim: svg('<path d="M7 2.5h7l4.5 4.5v14a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5z"/><rect x="9" y="11" width="6" height="7" rx="1"/><path d="M12 11v7M9 14.5h6"/>'),
  bot: svg('<rect x="4" y="8" width="16" height="11" rx="2.5"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5"/><circle cx="12" cy="3.5" r="1"/>'),
  dollar: svg('<path d="M12 2.5v19"/><path d="M17 6.5c-1-1.3-2.8-2-5-2-2.8 0-4.5 1.4-4.5 3.5 0 4.8 9.5 2.7 9.5 7.6 0 2.1-2 3.6-5 3.6-2.4 0-4.3-.8-5.3-2.3"/>'),
  bill: svg('<path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2z"/><path d="M9 7.5h6M9 11h6M9 14.5h4"/>'),
  bank: svg('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>'),
  cookie: svg('<path d="M20.5 12.5A8.5 8.5 0 1 1 11.5 3.5a3 3 0 0 0 4 3.5 3 3 0 0 0 5 5.5z"/><path d="M8.5 9.5h.01M8 14h.01M12 12.5h.01M14.5 16.5h.01M11 17h.01"/>'),
  bug: svg('<rect x="7.5" y="7" width="9" height="12" rx="4.5"/><path d="M9.5 7a2.5 2.5 0 0 1 5 0M3.5 10l4 1.5M20.5 10l-4 1.5M3.5 17l4-1.5M20.5 17l-4-1.5M12 10v9"/>'),
  swap: svg('<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>'),
  person: svg('<circle cx="12" cy="8" r="4"/><path d="M4.5 21c1-4 4-6 7.5-6s6.5 2 7.5 6"/>'),
  stitch: svg('<circle cx="12" cy="9" r="5.5"/><path d="M12 3.5v11M10.5 6h3M10.5 9h3M10.5 12h3M4.5 21c1-3.5 4-5.5 7.5-5.5s6.5 2 7.5 5.5"/>'),
  check: svg('<path d="m4.5 12.5 5 5 10-11"/>'),
  shield: svg('<path d="M12 2.5 4 5.5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10v-6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
  alert: svg('<path d="M12 3 2 20.5h20z"/><path d="M12 10v4.5M12 17.5h.01"/>'),
  upload: svg('<path d="M12 15V3.5M7 8l5-4.5L17 8"/><path d="M4 14.5v5h16v-5"/>'),
  bell: svg('<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5"/><path d="M10 19.5a2 2 0 0 0 4 0"/>'),
  list: svg('<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M8 8.5h8M8 12.5h8M8 16.5h5"/>'),
  qr: svg('<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.5v2.5H14zM18 14h2.5M14 19h6.5"/>'),
  tower: svg('<path d="M12 4v16M7 20l5-14 5 14M8.5 15h7M6 7.5a7 7 0 0 1 12 0"/>'),
  antenna: svg('<path d="M12 11v9M8 20h8"/><circle cx="12" cy="8.5" r="2"/><path d="M7.5 5a7 7 0 0 0 0 7M16.5 5a7 7 0 0 1 0 7"/>'),
  question: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.7-2.3 2-2.3 3.4M12 17.2h.01"/>'),
  rack: svg('<rect x="4" y="3.5" width="16" height="5" rx="1"/><rect x="4" y="9.5" width="16" height="5" rx="1"/><rect x="4" y="15.5" width="16" height="5" rx="1"/><path d="M7.5 6h.01M7.5 12h.01M7.5 18h.01"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 6.5L20.5 6"/>'),
  app: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="m8.5 12.5 2.5 2.5 5-5.5"/>')
};

// Plain-English storyboards. stopAt = index of the step where the fix breaks the chain.
export const EXPLAINERS = {
  helpdesk: {
    lesson: 'Your login can be perfect. If the help desk will reset it for anyone with a good story, the help desk is the real front door.',
    steps: [
      { icon: 'search', title: 'Does homework', text: 'Pulls your name, title, and manager from public profiles.' },
      { icon: 'headset', title: 'Calls IT', text: '"New phone, locked out, big meeting in 10 minutes. Can you help?"' },
      { icon: 'key', title: 'Gets a reset', text: 'Support resets your 2-step login after a few easy security questions.' },
      { icon: 'phone', title: 'Enrolls their phone', text: 'Their device is now "you" for every future login.' }
    ],
    stopAt: 2,
    bad: 'They log in as you, with your blessing.',
    fix: 'Manager callback + 1-hour pass',
    fixText: 'The desk calls your real manager on a number already on file, then issues a pass that dies in 1 hour. A sad story stops being enough.',
    where: '2B Step-Up: Lost-Phone Desk set to Mgr + 1h Pass'
  },
  fake_hire: {
    lesson: 'Passkeys prove the right device showed up. They cannot tell you whether the person you hired is who they said they were.',
    steps: [
      { icon: 'idcard', title: 'Borrows an identity', text: 'Applies with a stolen real identity and an internet phone number.' },
      { icon: 'video', title: 'Aces the interview', text: 'Polished resume, remote interview, camera trouble right on cue.' },
      { icon: 'key', title: 'Gets real access', text: 'IT ships a laptop and issues a real login and passkey.' },
      { icon: 'laptop', title: 'Works from a laptop farm', text: 'Logs in every day and copies data out for months.' }
    ],
    stopAt: 2,
    bad: 'A real employee badge on a fake person.',
    fix: 'Full Signals at onboarding',
    fixText: 'Ask the carrier: is this a real mobile line, does the name match, and is the phone anywhere near the claimed home city? A VoIP number in the wrong country fails all 3.',
    where: '2A Signals set to Full Signals'
  },
  sms_phish: {
    lesson: 'If a code can be typed, it can be typed into the wrong website. Take the code away and the trick stops working.',
    steps: [
      { icon: 'sms', title: 'Fake IT text', text: '"Your password expires today. Log in here to keep access."' },
      { icon: 'link', title: 'Lookalike login page', text: 'A live proxy passes everything you type to the real site.' },
      { icon: 'code', title: 'Steals the code', text: 'You type your 6-digit code. They use it the same second.' },
      { icon: 'laptop', title: 'Walks in', text: 'They have your session. You see a normal login screen.' }
    ],
    stopAt: 2,
    bad: 'Account taken while you were "logging in."',
    fix: 'Passkey or Silent SIM, no code to type',
    fixText: 'A passkey only works on the real website, and Silent SIM checks the SIM directly. With nothing to type, a fake page has nothing to steal. Close the SMS fallback in 2B too.',
    where: 'Gate 1 set to Passkey or Silent SIM, plus 2B set to Silent SIM'
  },
  voice_clone: {
    lesson: 'A familiar voice is not proof anymore. A few seconds of audio is enough to fake one.',
    steps: [
      { icon: 'voice', title: 'Clones a voice', text: 'Grabs a few seconds of a coworker from a video or voicemail.' },
      { icon: 'call', title: 'Calls you', text: '"Hey, it\'s me. IT needs the code that just hit your phone."' },
      { icon: 'code', title: 'You read it out', text: 'The code goes straight to the attacker.' },
      { icon: 'laptop', title: 'They log in', text: 'Valid code, valid login, nobody notices.' }
    ],
    stopAt: 2,
    bad: 'You handed over the keys yourself.',
    fix: 'No code to read, plus Scam Signal',
    fixText: 'With a passkey or Silent SIM there is no code on screen to read aloud. Scam Signal also flags that you are on a live call with an unknown number while approving a login.',
    where: 'Gate 1 set to Passkey or Silent SIM, plus 2A Full Signals'
  },
  sim_swap: {
    lesson: 'Your phone number is only as safe as the least careful store clerk. Check whether the SIM just moved before trusting a text.',
    steps: [
      { icon: 'store', title: 'Visits a store', text: 'Fake ID or a bribed insider asks to "replace a lost SIM."' },
      { icon: 'sim', title: 'Number moves', text: 'Your phone drops to No Service. Theirs lights up.' },
      { icon: 'sms', title: 'Requests resets', text: 'Every reset code now lands on their phone.' },
      { icon: 'key', title: 'Takes over', text: 'Email first, then everything that trusts your email.' }
    ],
    stopAt: 2,
    bad: 'Every account tied to your number is theirs.',
    fix: 'SIM Swap check before resets',
    fixText: 'Before sending a reset, ask the carrier whether this SIM changed in the last few days. If it did, stop and step up.',
    where: '2A Signals set to SIM Swap or Full Signals'
  },
  session_hijack: {
    lesson: 'Passkeys protect the login. Once someone steals the session, they skip the login entirely.',
    steps: [
      { icon: 'bug', title: 'Malware lands', text: 'A cracked app or fake browser plugin installs an infostealer.' },
      { icon: 'cookie', title: 'Steals the session', text: 'Copies the cookie that says "already logged in."' },
      { icon: 'laptop', title: 'Replays it', text: 'Opens the account on their machine. No password, no passkey.' },
      { icon: 'upload', title: 'Makes a risky move', text: 'Changes payout details, adds a device, or exports data.' }
    ],
    stopAt: 3,
    bad: 'The login never even saw them.',
    fix: 'Re-check on risky moves',
    fixText: 'When someone changes payouts or exports data, check again. Silent SIM asks the real SIM, and the attacker does not have it. Location signals catch some replays from far away.',
    where: '2B Step-Up set to Silent SIM'
  },
  pumper: {
    lesson: 'Every text you send costs money. Bots will happily make you send millions of them.',
    steps: [
      { icon: 'bot', title: 'Bots hit signup', text: 'Thousands of fake signups a minute.' },
      { icon: 'sms', title: 'You send codes', text: 'Each one fires a paid text to a premium-rate number.' },
      { icon: 'dollar', title: 'They get a cut', text: 'A shady carrier shares the fees with the attacker.' },
      { icon: 'bill', title: 'You get the bill', text: 'Your messaging bill jumps overnight.' }
    ],
    stopAt: 1,
    bad: 'You paid for your own attack.',
    fix: 'Verify without sending a text',
    fixText: 'Silent SIM or Cell IP verifies the phone without sending a text, so there is nothing to pump. Full Signals also blocks junk number ranges before a code ever fires.',
    where: 'Gate 1 set to Silent SIM or Cell IP'
  },
  esim_swap: {
    lesson: 'eSIM turned a trip to the store into a 5-minute online form. Same attack, way faster.',
    steps: [
      { icon: 'link', title: 'Phishes the carrier login', text: 'Gets into your mobile account with a fake text.' },
      { icon: 'swap', title: 'Transfers the eSIM', text: 'Your number moves to their phone in about 5 minutes.' },
      { icon: 'sms', title: 'Grabs recovery codes', text: 'Resets your banking and crypto apps by text.' },
      { icon: 'dollar', title: 'Drains the balance', text: 'Money is gone before you notice the missing bars.' }
    ],
    stopAt: 2,
    bad: 'Balance drained in under an hour.',
    fix: 'SIM Swap check on recovery and payouts',
    fixText: 'Check for a fresh SIM change right when someone resets a password or moves money. It only runs on risky moments, so it stays cheap.',
    where: '2A Signals set to SIM Swap or Full Signals'
  },
  scamcall: {
    lesson: 'Nothing gets hacked. The scammer talks the real customer into doing it, so your login sees the right person and says yes.',
    steps: [
      { icon: 'call', title: '"This is your bank"', text: 'Spoofed caller ID and a scary story about fraud.' },
      { icon: 'person', title: 'Coaches the victim', text: '"Move your money to this safe account. I\'ll stay on the line."' },
      { icon: 'check', title: 'Victim approves', text: 'Real customer, real phone, real passkey.' },
      { icon: 'dollar', title: 'Money is gone', text: 'And it looks like the customer did it.' }
    ],
    stopAt: 2,
    bad: 'Your fraud team sees a perfectly normal transfer.',
    fix: 'Scam Signal during payouts',
    fixText: 'Scam Signal checks if the customer is on a live call with an unknown number right now. If so, pause the transfer and warn them.',
    where: '2A Signals set to Full Signals'
  },
  smisher: {
    lesson: 'People click links. Plan for it by making the thing they type useless.',
    steps: [
      { icon: 'sms', title: '"Your package is held"', text: 'A text from a random number with a link.' },
      { icon: 'link', title: 'Lookalike login', text: 'Looks just like your app, logo and all.' },
      { icon: 'code', title: 'Steals password and code', text: 'Whatever they type goes to the attacker live.' },
      { icon: 'key', title: 'Account taken', text: 'Saved cards, address, order history.' }
    ],
    stopAt: 2,
    bad: '1 click, 1 lost account.',
    fix: 'Silent SIM, no code to steal',
    fixText: 'Silent SIM removes the 6-digit code, so there is nothing to paste into a fake page. Verified RCS helps people spot fakes, but a typed code can still be stolen.',
    where: 'Gate 1 set to Silent SIM, plus 2B set to Silent SIM'
  },
  fakeid: {
    lesson: 'Phone numbers get recycled. The next owner of your old number can reset your account if a text is all it takes.',
    steps: [
      { icon: 'sim', title: 'Gets a recycled number', text: 'Carriers hand dropped numbers to new people after a few months.' },
      { icon: 'key', title: 'Taps "Forgot password"', text: 'The reset code goes to the number they now own.' },
      { icon: 'person', title: 'Becomes the customer', text: 'New password, same account.' },
      { icon: 'dollar', title: 'Uses saved cards', text: 'Orders ship to a new address.' }
    ],
    stopAt: 1,
    bad: 'An honest stranger or a fraudster, either way they are in.',
    fix: 'Carrier KYC + ID on recovery',
    fixText: 'Before a reset, confirm the current owner of the number still matches your customer. Full Signals flags some numbers that recently changed hands.',
    where: '2B Step-Up: Lost-Phone Recovery set to Carrier KYC + ID'
  },
  synthetic: {
    lesson: 'Proving someone holds a phone is not the same as proving who they are. A fake person can own a real SIM.',
    steps: [
      { icon: 'stitch', title: 'Builds a fake person', text: 'A real stolen ID number stitched to a made-up name.' },
      { icon: 'sim', title: 'Buys a fresh SIM', text: 'Brand-new prepaid number, registered to nobody real.' },
      { icon: 'check', title: 'Passes signup', text: 'Text code, Silent SIM, passkey: all pass. It is their phone.' },
      { icon: 'dollar', title: 'Cashes out', text: 'Builds credit for months, maxes it out, vanishes.' }
    ],
    stopAt: 2,
    bad: 'You approved a customer who does not exist.',
    fix: 'KYC Match + number age',
    fixText: 'Ask the carrier whether the name matches and how long the number has existed. A 3-day-old prepaid number under a different name is a loud red flag.',
    where: '2A Signals set to Full Signals'
  },
  push_bomb: {
    lesson: 'Plain Approve prompts train tired people to tap yes. Make the prompt require a number from the real screen, or remove the prompt.',
    steps: [
      { icon: 'key', title: 'Uses stolen password', text: 'Logs in with a leaked password to fire a Push prompt.' },
      { icon: 'bell', title: 'Spams prompts', text: 'Fires 20 "Approve sign-in?" alerts at 2 AM until your phone buzzes nonstop.' },
      { icon: 'sms', title: 'Sends fake IT nudge', text: '"Known glitch, just tap Approve once so the alerts stop."' },
      { icon: 'laptop', title: 'Walks straight in', text: '1 tired tap hands them a live session.' }
    ],
    stopAt: 2,
    bad: '1 sleepy tap and the vault opens.',
    fix: 'Number Matching, Passkey, or Silent SIM',
    fixText: 'Number Matching makes the user type the 2-digit number shown on the real login screen, so a blind tap fails. Passkeys and Silent SIM remove the prompt altogether.',
    where: 'Gate 1: Push with Number Matching on, or Passkey / Silent SIM'
  },
  password_spray: {
    lesson: 'A single 2nd step kills password spraying dead. The real danger is the old test account or legacy app that skipped it.',
    steps: [
      { icon: 'list', title: 'Builds a staff list', text: 'Scrapes company email addresses from public profiles.' },
      { icon: 'key', title: 'Tries 1 common password', text: 'Tests "Winter2025!" once per account so lockouts never fire.' },
      { icon: 'check', title: 'Hits a weak login', text: 'Finds an account with a matching password.' },
      { icon: 'mail', title: 'Reads the inbox', text: 'If no 2nd step is required, they walk right into mail and files.' }
    ],
    stopAt: 2,
    bad: '1 guessed password opens the account.',
    fix: 'Any 2nd step at Gate 1',
    fixText: 'Every Gate 1 option in this game requires more than a password, so sprayed passwords bounce right off. Audit old test accounts and legacy apps so none of them skip Gate 1.',
    where: 'Gate 1 (every option here stops it)'
  },
  cred_stuffing: {
    lesson: 'People reuse passwords across sites. A leaked password from somewhere else should never be enough to open your app.',
    steps: [
      { icon: 'list', title: 'Buys a breach list', text: 'Loads millions of email and password pairs leaked from other sites.' },
      { icon: 'bot', title: 'Runs login bots', text: 'Tests thousands of pairs a minute through residential proxies.' },
      { icon: 'check', title: 'Finds reused logins', text: 'Anyone who used the same password twice gets a match.' },
      { icon: 'dollar', title: 'Drains the account', text: 'Grabs stored points, gift cards, or saved payment methods.' }
    ],
    stopAt: 2,
    bad: 'Another site\'s breach becomes your breach.',
    fix: 'Any 2nd step at Gate 1',
    fixText: 'A leaked password cannot get past Gate 1 when you also check the phone or device. Every Gate 1 option here bounces stuffing bots at the door.',
    where: 'Gate 1 (every option here stops it)'
  },
  aitm_kit: {
    lesson: 'A live phishing proxy relays passwords, 6-digit codes, and even Push Number Matching. Only device-bound login leaves it nothing to relay.',
    steps: [
      { icon: 'mail', title: 'Sends a lure', text: '"Review this shared invoice" pointing to a lookalike domain.' },
      { icon: 'link', title: 'Sits in the middle', text: 'A rented proxy kit forwards every keystroke to the real site live.' },
      { icon: 'code', title: 'Relays your 2nd step', text: 'Passes your code or Push match through and grabs the finished session cookie.' },
      { icon: 'upload', title: 'Acts as you', text: 'Sets hidden mail rules and sends fake invoices from your real inbox.' }
    ],
    stopAt: 2,
    bad: 'They rode your real login straight into a live session.',
    fix: 'Passkey or Silent SIM, plus 2B Silent SIM',
    fixText: 'Passkeys check the real domain and refuse to sign on a fake site. Silent SIM checks the SIM directly with nothing to relay. Keep 2B on Silent SIM so resets and payouts stay covered.',
    where: 'Gate 1 set to Passkey or Silent SIM, plus 2B set to Silent SIM'
  },
  quishing: {
    lesson: 'QR codes dodge email link scanners and move the victim onto a phone. Fix the login itself so a fake page has nothing to steal.',
    steps: [
      { icon: 'mail', title: 'Sends a QR code', text: 'An email or sticker says "Scan to verify your account today."' },
      { icon: 'qr', title: 'Phone scans it', text: 'Email filters saw an image, not a link, so it sails straight through.' },
      { icon: 'link', title: 'Lookalike login loads', text: 'Victim types their password and 6-digit code on a tiny phone screen.' },
      { icon: 'laptop', title: 'Account taken', text: 'Attacker logs in with the stolen credentials before the tab even closes.' }
    ],
    stopAt: 2,
    bad: 'Email filters missed it because the link was a picture.',
    fix: 'Passkey or Silent SIM, no code to type',
    fixText: 'A passkey will not fire on a fake domain, and Silent SIM leaves no code to type into a spoofed mobile page. Set 2B to Silent SIM too so resets cannot drop back to SMS.',
    where: 'Gate 1 set to Passkey or Silent SIM, plus 2B set to Silent SIM'
  },
  port_out: {
    lesson: 'Moving a phone number to a whole new carrier is the heavy-duty cousin of a SIM swap. SIM Swap Only can miss it if you do not check port history.',
    steps: [
      { icon: 'search', title: 'Gets your carrier PIN', text: 'Phishes or buys your mobile account number and transfer PIN.' },
      { icon: 'tower', title: 'Ports the number out', text: 'Requests a carrier transfer to a SIM they control on another network.' },
      { icon: 'sms', title: 'Steals reset texts', text: 'Your phone loses service while every reset code lands on theirs.' },
      { icon: 'key', title: 'Takes over accounts', text: 'Resets email, banking, and cloud logins tied to your number.' }
    ],
    stopAt: 2,
    bad: 'Your whole phone number walked to a rival carrier.',
    fix: 'Full Signals port & line-age check',
    fixText: 'SIM Swap Only misses some carrier-to-carrier ports. Full Signals in 2A checks for a fresh carrier hop and brand-new line tenure before any reset or payout goes out.',
    where: '2A Signals set to Full Signals'
  },
  otp_intercept: {
    lesson: 'SMS was never built for secrets. A text can be grabbed in transit over old telecom networks or by text-forwarding malware without tricking anyone.',
    steps: [
      { icon: 'key', title: 'Starts with a password', text: 'Buys or phishes your password, then triggers a login text.' },
      { icon: 'antenna', title: 'Grabs text in transit', text: 'Redirects the SMS over SS7 network routing or phone spyware.' },
      { icon: 'code', title: 'Reads the 6 digits', text: 'Copies the code silently. Nobody clicked a link or answered a call.' },
      { icon: 'laptop', title: 'Logs right in', text: 'Valid password plus valid code, 0 social engineering needed.' }
    ],
    stopAt: 1,
    bad: 'Nobody got tricked and they still got your code.',
    fix: 'Ditch SMS texts at Gate 1 and 2B',
    fixText: 'Use Push, Passkey, or Silent SIM at Gate 1 so no text ever travels over the SMS network, and set 2B Step-Up to Silent SIM so recovery does not fall back to texts.',
    where: 'Gate 1 set to Push, Passkey, or Silent SIM, plus 2B set to Silent SIM'
  },
  recovery_abuse: {
    lesson: '"Mother\'s maiden name" and "first car" are public trivia, not security. If Forgot Password accepts them, your front login does not matter.',
    steps: [
      { icon: 'search', title: 'Looks up trivia', text: 'Pulls hometown, high school, and family names from public profiles and leaks.' },
      { icon: 'question', title: 'Clicks "Lost my phone"', text: 'Skips Gate 1 and opens the security-question backup route.' },
      { icon: 'key', title: 'Resets the password', text: '3 easy answers unlock a fresh password and wipe the old phone check.' },
      { icon: 'dollar', title: 'Takes the account', text: 'Changes email, shipping address, and uses saved cards.' }
    ],
    stopAt: 2,
    bad: 'Public facts opened the back door.',
    fix: 'Carrier KYC + ID on recovery',
    fixText: 'Retire security questions. Flip Lost-Phone Recovery in 2B to Carrier KYC + ID so a reset confirms the number owner still matches your customer, backed by a live ID check.',
    where: '2B Step-Up: Lost-Phone Recovery set to Carrier KYC + ID'
  },
  sim_farm: {
    lesson: 'Hundreds of real prepaid SIMs in a rack will pass every possession check. You have to ask how old the line is and what kind of line it is.',
    steps: [
      { icon: 'rack', title: 'Spins up a SIM rack', text: 'Plugs 500 fresh prepaid SIM cards into automated GSM modems.' },
      { icon: 'bot', title: 'Creates bulk signups', text: 'Opens hundreds of accounts to farm promo credits and referral bonuses.' },
      { icon: 'check', title: 'Passes phone checks', text: 'Every SIM is real, so SMS codes and Silent SIM both say yes.' },
      { icon: 'dollar', title: 'Drains promo budget', text: 'Cashes out bonuses and resells aged accounts.' }
    ],
    stopAt: 2,
    bad: 'Every SIM was real, and none of the customers were.',
    fix: 'Full Signals: Number Age + Line Type',
    fixText: 'Possession checks only prove a SIM exists. Full Signals in 2A flags brand-new prepaid numbers and clustered SIM-farm patterns before the bonus pays out.',
    where: '2A Signals set to Full Signals'
  },
  oauth_consent: {
    lesson: 'Passkeys stop fake login pages. They do not stop a real login page that tricks you into handing a rogue app API permissions.',
    steps: [
      { icon: 'mail', title: 'Sends a file invite', text: '"Open Q4 Forecast" launches a real cloud sign-in prompt.' },
      { icon: 'app', title: 'Asks for permissions', text: 'A rogue app asks to read mail and files. You sign in with your real passkey and tap Accept.' },
      { icon: 'key', title: 'Keeps a live token', text: 'The app now calls the API directly, no password or passkey needed.' },
      { icon: 'upload', title: 'Exports data or pivots', text: 'Reads sensitive mail, hunts for invoices, and moves data out.' }
    ],
    stopAt: 3,
    bad: 'You logged into the real site and handed a rogue app the keys.',
    fix: 'Re-check risky moves in 2B (+ admin app lock)',
    fixText: 'Require 2B Silent SIM step-up before bulk exports, forwarding rules, or payout edits run. In real life, also turn on admin consent policies so staff cannot approve unknown apps.',
    where: '2B Step-Up set to Silent SIM'
  },
  bec: {
    lesson: 'When someone emails finance to change a bank routing number, email alone is never proof. Always verify out of band before money moves.',
    steps: [
      { icon: 'mail', title: 'Spoofs or hijacks mail', text: 'Uses a lookalike vendor domain or a compromised inbox to join a real invoice thread.' },
      { icon: 'bill', title: 'Sends new bank details', text: '"Quick update: our bank changed, please wire Friday\'s payment here."' },
      { icon: 'check', title: 'Finance updates payout', text: 'Looks routine, urgent, and comes from a familiar name.' },
      { icon: 'dollar', title: 'Wire vanishes', text: 'Money lands overseas before the real vendor asks why they were not paid.' }
    ],
    stopAt: 2,
    bad: '1 quiet email rerouted the whole wire.',
    fix: 'Out-of-band callback + 2B step-up',
    fixText: 'Pair a callback rule on a known number (Mgr + 1h Pass in 2B) with a 2B Silent SIM re-check or Full Signals before any vendor payout or wire detail changes.',
    where: '2B Step-Up: Mgr + 1h Pass on, plus Silent SIM (or 2A Full Signals)'
  }
};

const STEP_MS = 1150;
const OUTCOME_MS = 2600;

export class AttackStoryboard {
  constructor(root, { onModeChange = null, onRestart = null } = {}) {
    this.root = root;
    this.onModeChange = onModeChange;
    this.onRestart = onRestart;
    this.id = null;
    this.mode = 'open';
    this.autoAlternate = true;
    this.playing = false;
    this.timer = null;
    this.seq = [];
    this.seqIdx = 0;
    this.reducedMotion = false;
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reducedMotion = mq.matches;
      const onChange = (e) => {
        this.reducedMotion = e.matches;
        if (this.id) this.restart();
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.clearTimer();
        else if (this.playing) this.schedule();
      });
    }
  }

  load(id, meta) {
    const ex = EXPLAINERS[id];
    if (!ex) return false;
    this.id = id;
    this.ex = ex;
    this.meta = meta || {};
    this.autoAlternate = true;
    this.mode = 'open';
    this.render();
    this.restart();
    return true;
  }

  render() {
    const ex = this.ex;
    const steps = ex.steps
      .map(
        (st, i) => `
          <li class="sb-step" data-i="${i}">
            <span class="sb-node" aria-hidden="true">${ICONS[st.icon] || ICONS.alert}</span>
            <span class="sb-body">
              <span class="sb-num">Step ${i + 1}</span>
              <strong class="sb-title">${st.title}</strong>
              <span class="sb-text">${st.text}</span>
            </span>
            <span class="sb-shield" aria-hidden="true">${ICONS.shield}<span>Stopped here</span></span>
            <span class="sr-only sb-sr"></span>
          </li>
        `
      )
      .join('');
    this.root.innerHTML = `
      <ol class="sb-steps">
        ${steps}
        <li class="sb-step sb-outcome" data-i="out">
          <span class="sb-node" aria-hidden="true">${ICONS.vault}</span>
          <span class="sb-body">
            <span class="sb-num sb-out-label"></span>
            <strong class="sb-title sb-out-title"></strong>
            <span class="sb-text sb-out-text"></span>
          </span>
        </li>
      </ol>
    `;
    this.stepEls = Array.from(this.root.querySelectorAll('.sb-step:not(.sb-outcome)'));
    this.outEl = this.root.querySelector('.sb-outcome');
    this.outShown = null;
    this.paintOutcomeText(false);
    this.paintScreenReaderText();
  }

  // The vault stays neutral until the chain actually reaches it, so the result is not spoiled early.
  paintOutcomeText(revealed = true) {
    if (!this.outEl) return;
    const fixed = this.mode === 'fixed';
    const next = {
      label: fixed ? 'With the fix' : 'With no fix',
      title: revealed ? (fixed ? 'Attack stopped' : 'They got in') : 'The vault',
      text: revealed ? (fixed ? this.ex.fix : this.ex.bad) : 'Does the attacker get in?'
    };
    if (this.outShown && this.outShown.title === next.title && this.outShown.label === next.label && this.outShown.text === next.text) return;
    this.outShown = next;
    this.outEl.querySelector('.sb-out-label').textContent = next.label;
    this.outEl.querySelector('.sb-out-title').textContent = next.title;
    this.outEl.querySelector('.sb-out-text').textContent = next.text;
  }

  // Screen readers get the result per mode, not per animation frame, so it is there whenever they read the list.
  paintScreenReaderText() {
    if (!this.stepEls) return;
    const fixed = this.mode === 'fixed';
    this.stepEls.forEach((el, i) => {
      const sr = el.querySelector('.sb-sr');
      if (!sr) return;
      let text = '';
      if (fixed && i === this.ex.stopAt) text = ' With the fix, the attack is stopped here.';
      else if (fixed && i > this.ex.stopAt) text = ' With the fix, this step never happens.';
      if (sr.textContent !== text) sr.textContent = text;
    });
  }

  // Short summary for the live region when someone flips between No fix and With the fix.
  describeMode() {
    if (!this.ex) return '';
    if (this.mode === 'fixed') {
      const st = this.ex.steps[this.ex.stopAt];
      return `With the fix: stopped at step ${this.ex.stopAt + 1}, ${st.title.replace(/"/g, '')}. ${this.ex.fix}.`;
    }
    return `No fix: the attacker gets all ${this.ex.steps.length} steps and reaches the vault. ${this.ex.bad}`;
  }

  setMode(mode, userChosen = false) {
    this.mode = mode === 'fixed' ? 'fixed' : 'open';
    if (userChosen) this.autoAlternate = false;
    this.root.dataset.mode = this.mode;
    this.paintOutcomeText(false);
    this.paintScreenReaderText();
    if (this.onModeChange) this.onModeChange(this.mode);
  }

  buildSequence() {
    const n = this.ex.steps.length;
    const seq = [{ at: -1, ms: 450 }];
    if (this.mode === 'open') {
      for (let i = 0; i < n; i++) seq.push({ at: i, ms: STEP_MS });
      seq.push({ at: n, outcome: 'bad', ms: OUTCOME_MS });
    } else {
      for (let i = 0; i <= this.ex.stopAt; i++) seq.push({ at: i, ms: i === this.ex.stopAt ? 700 : STEP_MS });
      seq.push({ at: this.ex.stopAt, blocked: true, ms: 1300 });
      seq.push({ at: this.ex.stopAt, blocked: true, outcome: 'good', ms: OUTCOME_MS });
    }
    return seq;
  }

  paint(frame) {
    const { at, blocked = false, outcome = null } = frame;
    const stopAt = this.ex.stopAt;
    this.stepEls.forEach((el, i) => {
      const lit = i <= at;
      el.classList.toggle('is-lit', lit);
      el.classList.toggle('is-current', i === at && !outcome && !blocked);
      el.classList.toggle('is-blocked', blocked && i === stopAt);
      el.classList.toggle('is-skipped', blocked && i > stopAt);
    });
    this.outEl.classList.toggle('is-bad', outcome === 'bad');
    this.outEl.classList.toggle('is-good', outcome === 'good');
    this.paintOutcomeText(!!outcome);
    this.root.dataset.progress = String(Math.max(0, at));
  }

  // Reduced motion: no timers, show the complete chain for the current mode at once.
  paintStatic() {
    const n = this.ex.steps.length;
    if (this.mode === 'open') this.paint({ at: n, outcome: 'bad' });
    else this.paint({ at: this.ex.stopAt, blocked: true, outcome: 'good' });
  }

  restart() {
    this.clearTimer();
    this.setMode(this.mode);
    if (this.reducedMotion) {
      this.playing = false;
      this.paintStatic();
    } else {
      this.seq = this.buildSequence();
      this.seqIdx = 0;
      this.playing = true;
      this.paint(this.seq[0]);
      this.schedule();
    }
    if (this.onRestart) this.onRestart();
  }

  schedule() {
    this.clearTimer();
    if (!this.playing || this.reducedMotion) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    const cur = this.seq[this.seqIdx];
    this.timer = window.setTimeout(() => this.advance(), cur ? cur.ms : STEP_MS);
  }

  advance() {
    this.seqIdx++;
    if (this.seqIdx >= this.seq.length) {
      if (this.autoAlternate) this.setMode(this.mode === 'open' ? 'fixed' : 'open');
      this.seq = this.buildSequence();
      this.seqIdx = 0;
    }
    this.paint(this.seq[this.seqIdx]);
    this.schedule();
  }

  play() {
    if (this.reducedMotion) return;
    this.playing = true;
    this.schedule();
  }

  pause() {
    this.playing = false;
    this.clearTimer();
  }

  clearTimer() {
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  stop() {
    this.pause();
  }
}
