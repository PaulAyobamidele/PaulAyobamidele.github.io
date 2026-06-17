/**
 * ────────────────────────────────────────────────────────────
 *  SITE CONFIG — edit these values to make the site yours.
 *  This is the ONE place you change your brand details.
 * ────────────────────────────────────────────────────────────
 */

export const SITE = {
  /** Your GitHub username. For a user site the repo MUST be named
   *  `<username>.github.io`. Change this everywhere it appears. */
  githubUsername: "your-username",

  /** Full public URL of the deployed site (no trailing slash). */
  url: "https://your-username.github.io",

  /** The big nameplate at the top of every page. Keep it short. */
  name: "PAUL A. ADUBI",

  /** Sits under the nameplate, newspaper-motto style. */
  motto: "Ideas worth setting in type.",

  /** Used in <meta> tags, RSS author, footer. */
  author: "Paul Adubi",

  /** One-line description for SEO / social cards. */
  description:
    "Long-form essays, short notes, and a periodic newsletter — set in black and white.",

  /** City / dateline shown in the masthead, newspaper-style. */
  city: "Lagos",

  /** Founded / "Vol." year shown in the masthead. */
  established: 2026,

  /** ── HEADER / LOGO (gadsaad-style) ────────────────────
   *  Name on the left (your logo, in the heading font) with social
   *  icons beneath it; credential lines on the right. */
  header: {
    /** The logo wordmark. Title case reads cleaner than all-caps here. */
    logo: "Paul A. Adubi",
    /** One or two short credential lines shown on the right. */
    taglineLines: [
      "Writer · Essayist · Public Intellectual",
      "Author of The Dispatch newsletter",
    ],
  },

  /** ── HERO ──────────────────────────────────────────────
   *  Your portrait. If the file is missing, a monogram shows instead. */
  hero: {
    image: "/images/uploads/paulone.jpg",
    /** Used as the alt text and for the monogram fallback initials. */
    name: "Paul A. Adubi",
    /** Big line under your name in the hero. */
    headline: "Writer. Thinker. Public intellectual in the making.",
    /** A short paragraph — who you are, what you do. 1–3 sentences. */
    bio: "I write long-form essays on ideas worth keeping — clarity, craft, and the convictions behind them. This is my record, set deliberately in black and white.",
    /** Call-to-action buttons in the hero. */
    ctas: [
      { label: "Read the essays", href: "/essays/", primary: true },
      { label: "Subscribe", href: "/newsletter/", primary: false },
    ],
  },

  /** ── ABOUT (homepage section, gadsaad-style) ──────────
   *  Full-bleed banner image + heading + paragraphs + a stats row.
   *  Edit freely; this is your authority statement. */
  about: {
    image: "/images/uploads/paultwo.jpg",
    heading: "About Me",
    body: [
      "I am a writer working at the intersection of ideas, culture, and conviction. My essays are an attempt to think clearly in public — to take the questions that matter and set them down in plain, deliberate language.",
      "This site is the record of that work: long-form essays, shorter notes, and a periodic newsletter. No noise, no filler — only ideas worth keeping, printed in black and white.",
    ],
    /** Authority metrics, gadsaad-style. Edit or empty the array to hide. */
    stats: [
      { value: "50+", label: "Essays published" },
      { value: "5k+", label: "Readers monthly" },
      { value: "1", label: "Newsletter, weekly" },
    ],
    cta: { label: "Read my full story", href: "/about/" },
  },

  /** ── SOCIAL ────────────────────────────────────────────
   *  Leave any value "" to hide that icon. Order here = order shown. */
  social: {
    email: "pauladubiayobamidele@gmail.com",
    twitter: "", // e.g. https://twitter.com/yourhandle
    linkedin: "",
    youtube: "",
    instagram: "",
    github: "https://github.com/your-username",
  },

  /** ── SUPPORT ───────────────────────────────────────────
   *  Leave any value "" to hide that button. Hide the whole section
   *  by setting `sections.support` to false below. */
  support: {
    patreon: "", // e.g. https://patreon.com/yourname
    paypal: "", // e.g. https://paypal.me/yourname
    kofi: "",
  },

  /** Toggle homepage sections on/off without touching templates. */
  sections: {
    topbar: true, // slim social bar above the masthead (gadsaad-style)
    hero: true,
    about: true,
    featured: true,
    support: true,
    newsletter: true,
  },
} as const;

/**
 * ── FEATURED WRITING / "BOOKS" ───────────────────────────
 *  gadsaad-style horizontal highlight row. Point each item at an
 *  internal essay (/essays/...) or an external URL. `cover` is an
 *  optional image in /public; omit it for a clean text card.
 */
export const FEATURED = [
  {
    title: "The Weight of Words",
    blurb: "On the discipline of writing plainly — and standing behind it.",
    href: "/essays/the-weight-of-words/",
    cover: "", // e.g. "/images/featured/weight-of-words.jpg"
    label: "Signature Essay",
  },
  {
    title: "On Building in Public",
    blurb: "A case for doing the work where others can see.",
    href: "/essays/on-building-in-public/",
    cover: "",
    label: "Essay",
  },
] as const;

/** Primary navigation — boxy, uppercase, authoritative. */
export const NAV = [
  { label: "Home", href: "/" },
  { label: "Essays", href: "/essays/" },
  { label: "Notes", href: "/notes/" },
  { label: "Newsletter", href: "/newsletter/" },
  { label: "About", href: "/about/" },
] as const;
