export interface CharacterItem {
  id: string;
  name: string;
  realName: string;
  actor: string;
  role: string;
  category: string;
  img: string;
  emblemSvg: string;
  desc: string;
  color: string;
  glow: string;
  imgScale?: number;
}

export interface PowerItem {
  n: string;
  title: string;
  stat: string;
  statLabel: string;
  desc: string;
}

export interface ThreatItem {
  n: string;
  name: string;
  threat: string;
  level: number;
  color: string;
  desc: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  accent: string;
  caption: string;
}

export interface TrailerItem {
  type: "youtube" | "local";
  id?: string;
  src?: string;
  label: string;
  title: string;
  sub: string;
  accent: string;
}

export const SITE_CONFIG = {
  brand: "Avengers",
  titleMain: "DOOMSDAY",
  titleSub: "THE FINAL INCURSION",
  studio: "Marvel Studios Presents",
  releaseDateISO: "2026-12-17T00:00:00",
  releaseLabel: "December 17, 2026",
  rating: "PG-13",
  universe: "MULTIVERSE",
  formats: ["PG-13", "IMAX", "4DX", "Dolby Cinema"],

  // Drop your extracted JPEG/WebP frames into public/frames/ and public/outro-frames/
  // Set frameCount > 0 once uploaded to enable frame-by-frame canvas scrubbing.
  // When frameCount === 0, an animated cinematic energy-rift canvas fallback renders automatically.
  hero: {
    folder: "/frames",
    filePrefix: "frame-",
    ext: "jpg",
    firstFrame: 1,
    frameCount: 194,
    fallbackImage: "/gallery/01-hero.jpg",
    captions: [
      { at: 0.05, text: "Every universe ends.", sub: "Not with thunder. With silence." },
      { at: 0.28, text: "One sovereign rises.", sub: "Science forged in emerald sorcery." },
      { at: 0.52, text: "Four legends converge.", sub: "Doom. Thor. Captain America. Wanda." },
      { at: 0.76, text: "The incursion begins", sub: "where every timeline collides." },
    ],
  },

  outro: {
    folder: "/outro-frames",
    filePrefix: "frame-",
    ext: "jpg",
    firstFrame: 1,
    frameCount: 0,
    fallbackImage: "/gallery/01-hero.jpg",
  },

  story: {
    label: "No Rules. No Mercy. Multiverse Unleashed.",
    headlineWords: ["DOOM", "BREAKS", "EVERYTHING."],
    highlightWord: "BREAKS",
    paragraphs: [
      "Plot armor just expired. Across a thousand glitching timelines, an armored legend drops out of Latveria with zero chill, titanium drip, and enough dark sorcery to rewrite the entire cinema canon before your popcorn runs out.",
      "Thunder gods, shield slingers, chaos witches, and wildcard mutants are colliding in one absurd, earth-shaking showdown. Blink once — and you'll miss a universe flipping upside down.",
    ],
    stats: [
      { val: "2026", label: "In Cinemas" },
      { val: "PG-13", label: "Rating" },
      { val: "616", label: "Earth Prime" },
    ],
    acts: [
      {
        label: "ACT I",
        title: "Reality Glitches Out",
        desc: "Emerald rifts blow open across New Asgard, Washington, and Mount Wundagore — zero warning, maximum chaos.",
      },
      {
        label: "ACT II",
        title: "The Iron Monarch Drops",
        desc: "Doctor Doom hijacks science, sorcery, and every broken timeline to crown himself boss of the entire multiverse.",
      },
      {
        label: "ACT III",
        title: "Full Send: Doomsday",
        desc: "Avengers, X-Men, and Fantastic Four crash together for the wildest final stand Marvel has ever thrown on IMAX.",
      },
    ],
  },

  characters: [
    {
      id: "doom",
      name: "Doctor Doom",
      realName: "Victor von Doom",
      actor: "Monarch of Latveria",
      role: "Sovereign / Master of Arcane Science",
      category: "PRIMARY",
      img: "/characters/doctor-doom.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "Brilliant scientist, master sorcerer, and absolute ruler of Latveria. Forged in titanium and emerald fire, Doom believes only his iron will can save reality from total collapse.",
      color: "#22c55e",
      glow: "rgba(34,197,94,0.34)",
      imgScale: 0.9,
    },
    {
      id: "cap",
      name: "Captain America",
      realName: "Sentinel of Liberty",
      actor: "Vibranium Shield",
      role: "Tactical Leader / Earth's First Line",
      category: "AVENGER",
      img: "/characters/captain-america.png",
      emblemSvg: "/characters/emblem-cap.svg",
      desc: "Unbreakable resolve behind a vibranium shield. Even when entire timelines fall to darkness, Captain America refuses to yield a single inch of ground.",
      color: "#ef4444",
      glow: "rgba(239,68,68,0.34)",
      imgScale: 0.88,
    },
    {
      id: "thor",
      name: "Thor",
      realName: "Thor Odinson",
      actor: "God of Thunder",
      role: "King of New Asgard / Stormbreaker",
      category: "AVENGER",
      img: "/characters/thor.png",
      emblemSvg: "/characters/emblem-thor.svg",
      desc: "Wielder of Stormbreaker and living tempest of Asgard. As realms shatter overhead, Thor summons ancient thunder stronger than any sky the Nine Realms have ever endured.",
      color: "#38bdf8",
      glow: "rgba(56,189,248,0.36)",
      imgScale: 0.9,
    },
    {
      id: "wanda",
      name: "Scarlet Witch",
      realName: "Wanda Maximoff",
      actor: "Nexus Being",
      role: "Mistress of Chaos Magic",
      category: "NEXUS",
      img: "/characters/wanda.png",
      emblemSvg: "/characters/emblem-wanda.svg",
      desc: "A nexus being whose chaos magic rewrites the fabric of existence. Neither hero nor villain — Wanda is the single variable capable of breaking Doom's multiverse engine.",
      color: "#f59e0b",
      glow: "rgba(245,158,11,0.32)",
      imgScale: 0.9,
    },
    {
      id: "iron-man",
      name: "Iron Man",
      realName: "Tony Stark",
      actor: "Armored Avenger",
      role: "Genius / Billionaire / Innovator",
      category: "AVENGER",
      img: "/characters/iron-man.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "The legacy of Stark armor echoes across every timeline — high-output arc technology built to stand against impossible odds.",
      color: "#0ea5e9",
      glow: "rgba(14,165,233,0.38)",
      imgScale: 0.9,
    },
    {
      id: "spiderman",
      name: "Spider-Man",
      realName: "Peter Parker",
      actor: "Multiverse Variant",
      role: "Friendly Neighborhood Hero",
      category: "VARIANT",
      img: "/characters/spiderman.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "Pulled across colliding timelines with decades of battle experience — carrying the weight of great power and relentless responsibility.",
      color: "#f97316",
      glow: "rgba(249,115,22,0.34)",
      imgScale: 0.88,
    },
    {
      id: "wolverine",
      name: "Wolverine",
      realName: "Logan",
      actor: "Weapon X",
      role: "Adamantium Mutant",
      category: "X-MEN",
      img: "/characters/wolverine.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "Unbreakable adamantium claws and unstoppable healing factor — the fiercest mutant survivor standing between order and oblivion.",
      color: "#a855f7",
      glow: "rgba(168,85,247,0.34)",
      imgScale: 0.9,
    },
    {
      id: "deadpool",
      name: "Deadpool",
      realName: "Wade Wilson",
      actor: "Merc with a Mouth",
      role: "Wildcard Operative",
      category: "X-MEN",
      img: "/characters/deadpool.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "Unpredictable, unkillable, and entirely immune to the rules of the multiverse — chaos with twin katanas.",
      color: "#14b8a6",
      glow: "rgba(20,184,166,0.34)",
      imgScale: 0.9,
    },
    {
      id: "gambit",
      name: "Gambit",
      realName: "Remy LeBeau",
      actor: "Kinetic Card Master",
      role: "Ragin' Cajun",
      category: "X-MEN",
      img: "/characters/gambit.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "Charges every card and bo-staff strike with explosive kinetic energy — flashing purple fire through the incursion zone.",
      color: "#f43f5e",
      glow: "rgba(244,63,94,0.32)",
      imgScale: 0.9,
    },
    {
      id: "ant-man",
      name: "Ant-Man",
      realName: "Scott Lang",
      actor: "Quantum Hero",
      role: "Master of Pym Particles",
      category: "AVENGER",
      img: "/characters/ant-man.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "Navigating the Quantum Realm between fracturing Earths, Scott Lang bridges micro-scale precision with colossal impact.",
      color: "#38bdf8",
      glow: "rgba(56,189,248,0.34)",
      imgScale: 0.9,
    },
    {
      id: "shang-chi",
      name: "Shang-Chi",
      realName: "Master of the Ten Rings",
      actor: "Martial Arts Legend",
      role: "Bearer of the Rings",
      category: "AVENGER",
      img: "/characters/shang-chi.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "Wielding the ancient Ten Rings whose cosmic signal reaches far beyond Earth-616 into the heart of the multiverse.",
      color: "#eab308",
      glow: "rgba(234,179,8,0.34)",
      imgScale: 0.9,
    },
    {
      id: "mister-fantastic",
      name: "Mister Fantastic",
      realName: "Reed Richards",
      actor: "Leader of the Four",
      role: "Brilliant Polymath",
      category: "FANTASTIC 4",
      img: "/characters/mister-fantastic.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "The smartest mind in the multiverse — racing to calculate an escape before Doctor Doom locks every timeline in place.",
      color: "#f97316",
      glow: "rgba(249,115,22,0.34)",
      imgScale: 0.9,
    },
    {
      id: "invisible-woman",
      name: "Invisible Woman",
      realName: "Sue Storm",
      actor: "Force-Field Tactician",
      role: "Heart of the Fantastic Four",
      category: "FANTASTIC 4",
      img: "/characters/invisible-woman.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "Commands near-impenetrable psionic force fields and light manipulation, shielding her family against multiversal shockwaves.",
      color: "#ec4899",
      glow: "rgba(236,72,153,0.32)",
      imgScale: 0.9,
    },
    {
      id: "human-torch",
      name: "Human Torch",
      realName: "Johnny Storm",
      actor: "Supernova",
      role: "Flame On",
      category: "FANTASTIC 4",
      img: "/characters/human-torch.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "Fearless aerial striker burning hotter than a dying star when the sky tears open above Battleworld.",
      color: "#ea580c",
      glow: "rgba(234,88,12,0.34)",
      imgScale: 0.9,
    },
    {
      id: "the-thing",
      name: "The Thing",
      realName: "Ben Grimm",
      actor: "Ever-Lovin' Powerhouse",
      role: "Frontline Brawler",
      category: "FANTASTIC 4",
      img: "/characters/the-thing.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "Rock-solid loyalty and seismic strength — when it's clobberin' time, not even cosmic armor slows Ben Grimm down.",
      color: "#38bdf8",
      glow: "rgba(56,189,248,0.34)",
      imgScale: 0.9,
    },
    {
      id: "herbie",
      name: "H.E.R.B.I.E.",
      realName: "Humanoid Experimental Robot",
      actor: "Baxter Building AI",
      role: "Systems & Telemetry",
      category: "FANTASTIC 4",
      img: "/characters/herbie.png",
      emblemSvg: "/logo/doomsday-emblem.svg",
      desc: "The Fantastic Four's indispensable robotic assistant — tracking dimensional rifts and keeping the team online in the void.",
      color: "#f59e0b",
      glow: "rgba(245,158,11,0.32)",
      imgScale: 0.86,
    },
  ] as CharacterItem[],

  powers: [
    {
      n: "01",
      title: "Arcane Armor",
      stat: "100T",
      statLabel: "Titanium Output",
      desc: "Doom's mystical-alloy exoskeleton channels cosmic energy, shields against thunder, and deflects chaos hexes.",
    },
    {
      n: "02",
      title: "Stormbreaker",
      stat: "1.2GW",
      statLabel: "Lightning Surge",
      desc: "Dwarven Uru steel capable of channeling the Bifrost and calling down planetary-scale electrical storms.",
    },
    {
      n: "03",
      title: "Vibranium Shield",
      stat: "0%",
      statLabel: "Kinetic Leak",
      desc: "Absorbs and redistributes kinetic shockwaves with surgical precision — unbreakable under impossible odds.",
    },
    {
      n: "04",
      title: "Chaos Magic",
      stat: "∞",
      statLabel: "Reality Variance",
      desc: "Spontaneous reality warping that erases timelines, conjures matter from nothing, and counters eldritch runes.",
    },
    {
      n: "05",
      title: "Temporal Rift",
      stat: "616",
      statLabel: "Linked Realms",
      desc: "Latverian time-platform mechanics merged with dark sorcery to bridge colliding universes.",
    },
    {
      n: "06",
      title: "Nexus Pulse",
      stat: "0.01s",
      statLabel: "Collapse Window",
      desc: "Simultaneous convergence of thunder, vibranium, and chaos capable of resetting an active incursion.",
    },
    {
      n: "07",
      title: "Adamantium Claws",
      stat: "∞",
      statLabel: "Cutting Edge",
      desc: "Unbreakable mutant-forged alloy tearing cleanly through titanium armor and timeline barriers alike.",
    },
    {
      n: "08",
      title: "The Ten Rings",
      stat: "1000y",
      statLabel: "Ancient Signal",
      desc: "Mystical energy bands channeling kinetic shockwaves and broadcasting directly into deep multiverse space.",
    },
    {
      n: "09",
      title: "Kinetic Charge",
      stat: "52×",
      statLabel: "Card Detonation",
      desc: "Every flick of Gambit's deck turns ordinary playing cards into precision purple plasma explosives.",
    },
  ] as PowerItem[],

  gallery: [
    {
      src: "/gallery/01-hero.jpg",
      alt: "Doctor Doom Sovereign",
      accent: "#22c55e",
      caption: "Latverian Rift · Earth-616",
    },
    {
      src: "/gallery/02-tall.jpg",
      alt: "Stormbreaker Awakening",
      accent: "#38bdf8",
      caption: "New Asgard · Stormfront",
    },
    {
      src: "/gallery/03-support-a.jpg",
      alt: "Shield in the Ashes",
      accent: "#3b82f6",
      caption: "Sector Zero · Fallen Citadel",
    },
    {
      src: "/gallery/04-support-b.jpg",
      alt: "The Fantastic Four",
      accent: "#f97316",
      caption: "First Steps · Multiverse Team",
    },
    {
      src: "/gallery/05-banner.jpg",
      alt: "Avengers Assemble Lineup",
      accent: "#22c55e",
      caption: "Battleworld · Convergence Point",
    },
  ] as GalleryItem[],

  threats: [
    {
      n: "01",
      name: "Doctor Doom",
      threat: "SOVEREIGN",
      level: 100,
      color: "#22c55e",
      desc: "Master of science and sorcery. Every incursion moves precisely on his timetable.",
    },
    {
      n: "02",
      name: "Incursion Zero",
      threat: "OMEGA",
      level: 98,
      color: "#4ade80",
      desc: "Two Earths occupying a single point in space — leaving less than eight hours before total annihilation.",
    },
    {
      n: "03",
      name: "Doombots",
      threat: "CRITICAL",
      level: 86,
      color: "#16a34a",
      desc: "Indistinguishable metallic envoys programmed with fragments of Doom's intellect and plasma weaponry.",
    },
    {
      n: "04",
      name: "Chaos Rift",
      threat: "EXTREME",
      level: 94,
      color: "#ef4444",
      desc: "Unstable hex probability fields tearing memory and matter apart across parallel worlds.",
    },
    {
      n: "05",
      name: "Thunder Eclipse",
      threat: "HIGH",
      level: 80,
      color: "#38bdf8",
      desc: "Ionized skystorms triggered whenever fractured Bifrost conduits overload Earth's atmosphere.",
    },
    {
      n: "06",
      name: "Iron Citadel",
      threat: "CRITICAL",
      level: 89,
      color: "#3b82f6",
      desc: "Fortress floating above the convergence zone where every fallen hero's legacy hangs in the balance.",
    },
  ] as ThreatItem[],

  trailers: [
    {
      type: "youtube",
      id: "irVNGjRFZGk",
      label: "Official Trailer",
      title: "AVENGERS: DOOMSDAY — Official Trailer",
      sub: "YouTube · Full Trailer",
      accent: "#22c55e",
    },
    {
      type: "local",
      src: "/videos/doomsday-intro.mp4",
      label: "Doomsday Introduction",
      title: "AVENGERS: DOOMSDAY — Introduction Reveal",
      sub: "HD Reveal Clip · With Audio",
      accent: "#38bdf8",
    },
  ] as TrailerItem[],

  quote: {
    line1: "Every hero fights to save their world.",
    line2: "Doctor Doom",
    line3: "will remake them all.\"",
    attribution: "Avengers: Doomsday · Now In Cinemas · December 17, 2026",
  },
};
