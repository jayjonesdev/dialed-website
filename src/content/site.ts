import appRecipes from '../assets/app-recipes-blue.png'
import appLog from '../assets/app-log-blue.png'
import appDetail from '../assets/app-detail-blue.png'
import appBeans from '../assets/app-beans-blue.png'
import appGear from '../assets/app-gear-blue.png'
import appActivity from '../assets/app-activity-blue.png'

export const siteUrl = 'https://dialinyour.coffee'

export const meta = {
  title: 'Dialed — Every cup you dialed in, written down.',
  description:
    'Dialed keeps your coffee recipes, beans, gear and every brew you log in one place: dose, grind, water, time and how it actually tasted. Free on iPhone.',
}

/** Reachable contact, which Apple requires on the privacy policy. */
export const supportEmail = 'jayjonesdevelopment@gmail.com'

/*
 * Outbound destinations. The App Store listing and Android waitlist are still
 * unwired and point at the closing CTA; swap them when they exist.
 */
export const links = {
  appStore: '/#get',
  login: 'https://app.dialinyour.coffee',
  androidWaitlist: '/#get',
  contact: `mailto:${supportEmail}`,
  changelog: '/#get',
  privacy: '/privacy/',
  terms: '/terms/',
} as const

/*
 * Governing law for the terms. The backend omits this clause entirely when
 * LEGAL_JURISDICTION is unset; naming a state rather than a city because
 * contract law is supplied at state level.
 */
export const legalJurisdiction = 'the State of Illinois, USA'

/** Bump when the substance of either legal document changes. */
export const legalLastUpdated = '19 August 2026'

export const nav = [
  { label: 'HOW IT WORKS', href: '/#how' },
  { label: 'AI', href: '/#ai' },
  { label: 'SHARING', href: '/#sharing' },
  { label: 'PRICING', href: '/#pricing' },
  { label: 'FAQ', href: '/#faq' },
]

export const hero = {
  eyebrow: 'COFFEE RECIPES · BREW LOG · BEANS · GEAR',
  heading: 'Every cup you dialed in, written down.',
  lede: 'Dialed keeps your recipes, beans, gear and every brew you log in one place: dose, grind, water, time and how it actually tasted. Espresso or pour over, the next cup starts from what already worked.',
  fine: ['Recipes, logging and gear are free, forever.', 'AI, photos and cloud sync with Dialed+, from $19.99 a year.'],
  images: {
    front: { src: appRecipes, alt: 'Recipe list in Dialed' },
    back: { src: appLog, alt: 'Logging a brew in Dialed' },
  },
}

/** Cased as they read mid-sentence, under the how-it-works steps. */
export const methods = ['espresso', 'pour over', 'AeroPress', 'Chemex', 'French press', 'cold brew']

/*
 * The loop the app is built around, in the order you live it. Each step links
 * to the section that shows it, so the page reads as one walk through the app
 * rather than a list of screens.
 */
export const how = {
  eyebrow: 'HOW IT WORKS',
  heading: 'Bag in, better cup out.',
  steps: [
    {
      n: '01',
      title: 'Add the bag',
      body: 'Type it in or photograph the label. Days off roast count themselves.',
      href: '#beans',
    },
    {
      n: '02',
      title: 'Start from a recipe',
      body: 'Your own numbers, or one generated for this bag, method and grinder.',
      href: '#recipes',
    },
    {
      n: '03',
      title: 'Brew, log, change one thing',
      body: 'Log the cup in seconds and get one adjustment for the next one.',
      href: '#logging',
    },
  ],
}

/** Which supporting element sits under a feature row's copy. */
export type FeatureExtra = 'facets' | 'dialin' | null

export type Feature = {
  /** Anchor the how-it-works steps link to. */
  id: string
  eyebrow: string
  heading: string
  body: string
  image: { src: string; alt: string }
  /** Which side the screenshot sits on at the desktop breakpoint. */
  imageSide: 'left' | 'right'
  extra: FeatureExtra
}

export const features: Feature[] = [
  {
    id: 'beans',
    eyebrow: '01 · BEANS',
    heading: 'The shelf, with roast dates you can trust.',
    body: 'Roaster, origin, process, roast level, your rating and how much of the bag is left. Days off roast are counted for you, so a flat cup usually explains itself. Photograph the bag and Dialed reads the label — roaster, origin, process, tasting notes — instead of you typing it.',
    image: { src: appBeans, alt: 'Beans shelf screen' },
    imageSide: 'right',
    extra: null,
  },
  {
    id: 'recipes',
    eyebrow: '02 · RECIPES',
    heading: 'A recipe holds every variable, not just the ratio.',
    body: 'Dose and yield, grinder and clicks, filter, water build, TDS, temperature, time. Tasting notes and the last few brews sit right underneath, so you can see what you changed and whether it helped.',
    image: { src: appDetail, alt: 'Recipe detail screen' },
    imageSide: 'left',
    extra: 'facets',
  },
  {
    id: 'logging',
    eyebrow: '03 · LOG & DIAL IN',
    heading: 'Log a brew before the cup cools.',
    body: "Method, beans, dose, yield. Tap a ratio and the water figure follows your dose. Everything else (grinder, filter, water, temperature) hides behind one line until the day you're actually chasing something.",
    image: { src: appLog, alt: 'Log a brew screen' },
    imageSide: 'right',
    extra: 'dialin',
  },
]

export const recipeFacets = [
  { label: 'GEAR', value: 'Grinder, brewer, basket' },
  { label: 'WATER', value: 'Build and TDS in ppm' },
  { label: 'TASTING', value: 'Flavour tags and notes' },
  { label: 'HISTORY', value: 'Recent brews per recipe' },
]

/** The free half of the feedback loop, under the logging row. */
export const dialInCard = {
  label: 'AFTER EVERY BREW',
  pill: 'FREE',
  body: 'Tag how the cup tasted and Dialed suggests one change for the next: bitter means grind coarser or brew cooler, sour means grind finer or go longer. Dialed+ adds AI dial-in, which reads your last three brews.',
}

/*
 * The parts of the app that sit around the loop rather than in it. Smaller
 * than the loop's rows on purpose: they matter, but nobody downloads a coffee
 * app for a descaling reminder.
 */
export const around = {
  eyebrow: 'AROUND THE BAR',
  heading: 'The rest of what you keep track of.',
  cards: [
    {
      title: 'Gear and upkeep',
      body: 'Backflush, descale, burr clean, filter cartridge. Set an interval once and Dialed reminds you on schedule. Each piece of gear shows how many of your recipes depend on it.',
      image: { src: appGear, alt: 'Gear and maintenance screen' },
    },
    {
      title: 'Activity',
      body: 'Every brew in order, with the note you left about it: your streak, the week at a glance, and the change that finally fixed the sour shot.',
      image: { src: appActivity, alt: 'Activity screen' },
    },
  ],
}

export const ai = {
  eyebrow: '✦ DIALED+ AI',
  heading: 'Help with the part that takes six cups.',
  lede: 'Dialed+ has six AI features; these are the three you will lean on most. A free account gets one AI recipe a month. Each one reads your actual bean, gear and recent brews, so a suggestion comes back as a setting on your grinder rather than generic advice.',
}

/*
 * Six AI features exist; only three are described here. The other three are
 * unnamed on purpose — do not backfill them without a content decision.
 */
export const aiCards = [
  {
    eyebrow: '✦ GENERATE',
    heading: 'A starting recipe for a new bag',
    body: 'Generate in the recipe editor, or suggest straight into the Log form. It reads the method, roast level, days off roast and tasting notes, then fills in dose, ratio, temperature, time and grind, with a rationale card and one adjustment rule to try next.',
    footer: { kind: 'grind' as const, primary: 'med-fine · 24 clicks', secondary: 'Comandante C40 · 400–600 µm' },
  },
  {
    eyebrow: '✦ DIAL IN',
    heading: "The feedback loop it's named for",
    body: 'Log a cup, get one change to make. Bitter reads as over-extracted and goes coarser, shorter, cooler. Ask AI to dial this in looks at your last three brews and returns a single adjustment with its expected effect. A good cup gets left alone.',
    footer: {
      kind: 'dialing' as const,
      label: '✦ DIALING IN',
      value: 'grind 12.4 → 12.1',
      note: 'The basic version of this one is free.',
    },
  },
  {
    eyebrow: '✦ SHOT PROFILES',
    heading: 'A pressure profile for your machine',
    body: "Tick a box while generating and Dialed also builds a shot profile: phases, pump mode, targets and exit conditions. One plan, translated into each machine's own format. Export it, copy the JSON, or save it to the machine.",
    footer: { kind: 'chips' as const, chips: ['GaggiMate', 'Gaggiuino', 'Decent DE1', 'Meticulous'] },
  },
]

export const sharing = {
  eyebrow: 'SHARING',
  heading: "Hand a recipe over in the format they'll use.",
  lede: 'Same recipe, four ways out of the app. Nothing to sign up for on the other end.',
  formats: [
    {
      title: 'Share link',
      body: 'A page anyone can open in a browser, and save into their own Dialed with a tap. Needs a free account to send.',
    },
    {
      title: 'Social card',
      body: 'Square image with the cup, the beans and the numbers. 1080 × 1080, saved to Photos.',
    },
    {
      title: 'Recipe card',
      body: 'Printable card with the full parameter table. Tape it to the cupboard door.',
    },
    {
      title: 'Plain text',
      body: 'Monospaced table that survives any chat window. Copy, paste, done.',
    },
  ],
  card: {
    brand: 'DIALED',
    method: 'V60 · POUR OVER',
    name: 'Kenya V60',
    origin: 'Kiamugumo AA · Kenya — Kirinyaga',
    params: [
      { label: 'Dose', value: '15 g' },
      { label: 'Water', value: '250 g' },
      { label: 'Ratio', value: '1:16.7' },
      { label: 'Temp', value: '96 °C' },
      { label: 'Grind', value: '24 clicks' },
      { label: 'Time', value: '2:45' },
    ],
    // Matches a real share link: PUBLIC_BASE_URL/r/:slug, printed without the
    // scheme the way the app's own share sheet prints it.
    url: 'app.dialinyour.coffee/r/kenya-v60',
  },
}

export const pricing = {
  eyebrow: 'PRICING',
  heading: 'Free where it counts.',
  lede: 'Recipes, logging, beans, gear and sharing cost nothing, and a free account gets one AI recipe a month. Membership buys three things: more AI, photos and cloud sync.',
  free: {
    label: 'FREE',
    price: '$0',
    per: 'forever',
    blurb: 'The whole brewing side of the app, with no cap on anything.',
    perks: [
      'Unlimited recipes and brew logs',
      'Bean shelf with roast-date tracking',
      'Gear list and maintenance reminders',
      'Activity, streaks and history',
      'Heuristic dial-in advice after every brew',
      'Sharing as card, image, text or a link friends can save',
      'One AI-generated recipe a month (free account)',
    ],
    cta: 'Download Dialed',
  },
  plus: {
    label: 'DIALED+',
    perks: [
      'Everything in Free',
      'Ten AI-generated recipes a month, plus AI dial-in and four more AI features',
      'Machine shot profiles for GaggiMate, Gaggiuino, Decent and Meticulous',
      'Photos on bags, cups and share cards',
      'Identify beans from a photo of the label',
      'Cloud backup of every recipe and brew',
      'Sync across your iPhone and iPad',
    ],
    cta: 'Start 3-day free trial',
  },
}

export type Billing = 'annual' | 'monthly'

export const billingPlans: Record<Billing, {
  label: string
  price: string
  per: string
  badge: string
  blurb: string
  fine: string
}> = {
  annual: {
    label: 'Annual',
    price: '$19.99',
    per: 'per year',
    badge: '2 MONTHS FREE',
    blurb: 'Works out to $1.67 a month, billed once a year.',
    fine: '$19.99/year',
  },
  monthly: {
    label: 'Monthly',
    price: '$2.49',
    per: 'per month',
    badge: 'MOST FLEXIBLE',
    blurb: 'Month to month, cancel whenever you like.',
    fine: '$2.49/month',
  },
}

export const faqs = [
  {
    q: 'Do I need an account to use it?',
    a: 'No. Everything works on the device out of the box, stored locally, and you can save recipes friends send you. A free account adds share links and one AI recipe a month; Dialed+ adds cloud backup, sync and more AI.',
  },
  {
    q: 'What exactly does Dialed+ unlock?',
    a: 'Three things. The six AI features (ten AI-generated recipes a month, AI dial-in, machine shot profiles and more; a free account gets one AI recipe a month), photos on bags, cups and share cards, including identifying beans from a photo of the label, and cloud backup with sync across your devices. Recipes, logging, beans, gear, activity and sharing are free and uncapped.',
  },
  {
    q: 'Which brew methods are covered?',
    a: 'Espresso, pour over, AeroPress, Chemex, French press and cold brew. Espresso recipes track yield and shot time; filter methods track water in and total brew time, with ratio presets for each.',
  },
  {
    q: 'How does the AI recipe work?',
    a: 'It takes the roast level, process and origin of the bag you selected plus the method you are brewing, and fills the form with a dose, ratio, temperature, time and grind to start from. It is a starting point, not a verdict, so you adjust from the first cup. A free account gets one a month; Dialed+ gets ten.',
  },
  {
    q: 'Can I get my recipes out of the app?',
    a: 'Yes. Any recipe exports as a printable card, a square image or a plain-text table you can paste anywhere. Nothing is locked in.',
  },
  {
    q: 'Is there an Android version?',
    a: 'Not yet. iPhone first; Android is next, and the waitlist on this page is where it gets announced.',
  },
]

export const closing = {
  heading: 'Stop rebuilding the same recipe from memory.',
  lede: 'Dialed is a one-tap log and a permanent record of what worked. Free to start, no account needed.',
  primary: 'Download for iPhone',
  secondary: 'Android waitlist',
  fine: 'iOS 17 OR LATER · 24 MB',
}

export const footer = {
  description: ['Recipes, beans and brews for people', 'who keep changing one variable.'],
  columns: [
    {
      heading: 'APP',
      links: [
        { label: 'How it works', href: '/#how' },
        { label: 'Pricing', href: '/#pricing' },
        { label: 'AI features', href: '/#ai' },
        { label: 'Sharing', href: '/#sharing' },
      ],
    },
    {
      heading: 'SUPPORT',
      links: [
        { label: 'FAQ', href: '/#faq' },
        { label: 'Contact', href: links.contact },
        { label: 'Changelog', href: links.changelog },
      ],
    },
    {
      heading: 'LEGAL',
      links: [
        { label: 'Privacy', href: links.privacy },
        { label: 'Terms', href: links.terms },
      ],
    },
  ],
  copyright: '© 2026 DIALED',
}
