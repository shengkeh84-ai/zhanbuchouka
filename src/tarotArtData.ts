import type { TarotCard } from "./tarotData";

export type TarotArtAccent = "gold" | "fire" | "water" | "violet" | "shadow";
type MinorArtRank =
  | "ace"
  | "two"
  | "three"
  | "four"
  | "five"
  | "six"
  | "seven"
  | "eight"
  | "nine"
  | "ten"
  | "page"
  | "knight"
  | "queen"
  | "king";

export type TarotMotif =
  | "open-path"
  | "manifestation-beam"
  | "veiled-moon"
  | "floral-bloom"
  | "throne-geometry"
  | "ritual-gate"
  | "mirrored-union"
  | "chariot-forces"
  | "lion-sun"
  | "hermit-lantern"
  | "fortune-wheel"
  | "justice-scale"
  | "inverted-suspension"
  | "eclipse-threshold"
  | "alchemy-vessels"
  | "star-pool"
  | "bound-flame"
  | "fractured-tower"
  | "moon-tides"
  | "solar-disc"
  | "awakening-signal"
  | "world-mandala"
  | "overflowing-cup"
  | "solar-flame"
  | `wands-${MinorArtRank}`
  | `cups-${MinorArtRank}`
  | `swords-${MinorArtRank}`
  | `pentacles-${MinorArtRank}`;

export interface TarotFrontArt {
  cardId: string;
  marker: string;
  title: string;
  keywords: string[];
  motif: TarotMotif;
  geometry: string;
  mood: string;
  accent: TarotArtAccent;
}

export const SAMPLE_TAROT_FRONT_ART: Record<string, TarotFrontArt> = {
  major_0: {
    cardId: "major_0",
    marker: "0",
    title: "THE FOOL",
    keywords: ["beginning", "openness", "leap"],
    motif: "open-path",
    geometry: "upward diagonal path and open horizon circle",
    mood: "airy and optimistic",
    accent: "gold"
  },
  major_1: {
    cardId: "major_1",
    marker: "I",
    title: "THE MAGICIAN",
    keywords: ["manifestation", "focus", "channel"],
    motif: "manifestation-beam",
    geometry: "vertical beam joining above and below",
    mood: "controlled power",
    accent: "violet"
  },
  major_2: {
    cardId: "major_2",
    marker: "II",
    title: "THE HIGH PRIESTESS",
    keywords: ["intuition", "mystery", "hidden"],
    motif: "veiled-moon",
    geometry: "layered veil arcs and lunar symmetry",
    mood: "quiet and sacred",
    accent: "violet"
  },
  major_3: {
    cardId: "major_3",
    marker: "III",
    title: "THE EMPRESS",
    keywords: ["abundance", "beauty", "growth"],
    motif: "floral-bloom",
    geometry: "cosmic petals opening from a central seed",
    mood: "lush but refined",
    accent: "gold"
  },
  major_4: {
    cardId: "major_4",
    marker: "IV",
    title: "THE EMPEROR",
    keywords: ["order", "structure", "authority"],
    motif: "throne-geometry",
    geometry: "angular throne frame and mountain base",
    mood: "firm and commanding",
    accent: "fire"
  },
  major_5: {
    cardId: "major_5",
    marker: "V",
    title: "THE HIEROPHANT",
    keywords: ["ritual", "teaching", "tradition"],
    motif: "ritual-gate",
    geometry: "temple gate around a sacred seal",
    mood: "ceremonial",
    accent: "gold"
  },
  major_6: {
    cardId: "major_6",
    marker: "VI",
    title: "THE LOVERS",
    keywords: ["union", "duality", "alignment"],
    motif: "mirrored-union",
    geometry: "twin arcs meeting in a shared center",
    mood: "intimate and balanced",
    accent: "violet"
  },
  major_7: {
    cardId: "major_7",
    marker: "VII",
    title: "THE CHARIOT",
    keywords: ["will", "motion", "control"],
    motif: "chariot-forces",
    geometry: "forward arrow held between twin forces",
    mood: "powerful and directed",
    accent: "gold"
  },
  major_8: {
    cardId: "major_8",
    marker: "VIII",
    title: "STRENGTH",
    keywords: ["courage", "calm", "mastery"],
    motif: "lion-sun",
    geometry: "solar lion seal held by an infinity curve",
    mood: "soft strength",
    accent: "fire"
  },
  major_9: {
    cardId: "major_9",
    marker: "IX",
    title: "THE HERMIT",
    keywords: ["search", "solitude", "wisdom"],
    motif: "hermit-lantern",
    geometry: "single lantern beam over a narrow path",
    mood: "introspective",
    accent: "shadow"
  },
  major_10: {
    cardId: "major_10",
    marker: "X",
    title: "WHEEL OF FORTUNE",
    keywords: ["cycles", "fate", "turning"],
    motif: "fortune-wheel",
    geometry: "rotating concentric fate wheel",
    mood: "active destiny",
    accent: "gold"
  },
  major_11: {
    cardId: "major_11",
    marker: "XI",
    title: "JUSTICE",
    keywords: ["balance", "truth", "consequence"],
    motif: "justice-scale",
    geometry: "exact central axis and balanced pans",
    mood: "precise and clear",
    accent: "gold"
  },
  major_12: {
    cardId: "major_12",
    marker: "XII",
    title: "THE HANGED MAN",
    keywords: ["surrender", "suspension", "view"],
    motif: "inverted-suspension",
    geometry: "inverted glyph hanging from a triangle",
    mood: "still and contemplative",
    accent: "water"
  },
  major_13: {
    cardId: "major_13",
    marker: "XIII",
    title: "DEATH",
    keywords: ["passage", "ending", "change"],
    motif: "eclipse-threshold",
    geometry: "eclipse gate crossed by a transformation line",
    mood: "solemn transformation",
    accent: "shadow"
  },
  major_14: {
    cardId: "major_14",
    marker: "XIV",
    title: "TEMPERANCE",
    keywords: ["harmony", "alchemy", "blend"],
    motif: "alchemy-vessels",
    geometry: "two vessels exchanging a braided stream",
    mood: "balanced and healing",
    accent: "water"
  },
  major_15: {
    cardId: "major_15",
    marker: "XV",
    title: "THE DEVIL",
    keywords: ["temptation", "bondage", "shadow"],
    motif: "bound-flame",
    geometry: "tethered circle with tension lines",
    mood: "magnetic and shadowed",
    accent: "shadow"
  },
  major_16: {
    cardId: "major_16",
    marker: "XVI",
    title: "THE TOWER",
    keywords: ["rupture", "shock", "reveal"],
    motif: "fractured-tower",
    geometry: "split pillar struck by lightning",
    mood: "dramatic shock",
    accent: "fire"
  },
  major_17: {
    cardId: "major_17",
    marker: "XVII",
    title: "THE STAR",
    keywords: ["hope", "clarity", "guidance"],
    motif: "star-pool",
    geometry: "starburst and reflective rings",
    mood: "luminous and serene",
    accent: "gold"
  },
  major_18: {
    cardId: "major_18",
    marker: "XVIII",
    title: "THE MOON",
    keywords: ["dream", "illusion", "tide"],
    motif: "moon-tides",
    geometry: "crescent above wavering mirrored tides",
    mood: "dreamy and psychic",
    accent: "violet"
  },
  major_19: {
    cardId: "major_19",
    marker: "XIX",
    title: "THE SUN",
    keywords: ["joy", "clarity", "vitality"],
    motif: "solar-disc",
    geometry: "radiant solar disc with warm radial lines",
    mood: "warm and triumphant",
    accent: "fire"
  },
  major_20: {
    cardId: "major_20",
    marker: "XX",
    title: "JUDGEMENT",
    keywords: ["calling", "awakening", "rise"],
    motif: "awakening-signal",
    geometry: "signal horn and ascending sound arcs",
    mood: "elevated awakening",
    accent: "gold"
  },
  major_21: {
    cardId: "major_21",
    marker: "XXI",
    title: "THE WORLD",
    keywords: ["completion", "whole", "orbit"],
    motif: "world-mandala",
    geometry: "completed orbit and integrated mandala",
    mood: "fulfilled and whole",
    accent: "gold"
  },
  minor_wands_1: {
    cardId: "minor_wands_1",
    marker: "ACE",
    title: "ACE OF WANDS",
    keywords: ["ignition", "seed", "will"],
    motif: "wands-ace",
    geometry: "single ignited wand rising from a flame seed",
    mood: "ignition",
    accent: "fire"
  },
  minor_wands_2: {
    cardId: "minor_wands_2",
    marker: "TWO",
    title: "TWO OF WANDS",
    keywords: ["planning", "vision", "choice"],
    motif: "wands-two",
    geometry: "two fire lines opening outward from a central horizon",
    mood: "planning and vision",
    accent: "fire"
  },
  minor_wands_3: {
    cardId: "minor_wands_3",
    marker: "THREE",
    title: "THREE OF WANDS",
    keywords: ["expansion", "growth", "distance"],
    motif: "wands-three",
    geometry: "three rising flame pillars expanding above an arc",
    mood: "expansion",
    accent: "fire"
  },
  minor_wands_4: {
    cardId: "minor_wands_4",
    marker: "FOUR",
    title: "FOUR OF WANDS",
    keywords: ["stability", "gateway", "joy"],
    motif: "wands-four",
    geometry: "four ceremonial fire posts forming a gateway",
    mood: "stable celebration",
    accent: "fire"
  },
  minor_wands_5: {
    cardId: "minor_wands_5",
    marker: "FIVE",
    title: "FIVE OF WANDS",
    keywords: ["friction", "contest", "heat"],
    motif: "wands-five",
    geometry: "crossed fiery rods in active angular conflict",
    mood: "friction",
    accent: "fire"
  },
  minor_wands_6: {
    cardId: "minor_wands_6",
    marker: "SIX",
    title: "SIX OF WANDS",
    keywords: ["victory", "ascent", "honor"],
    motif: "wands-six",
    geometry: "crowned wand ascending through a laurel fire arc",
    mood: "recognition",
    accent: "fire"
  },
  minor_wands_7: {
    cardId: "minor_wands_7",
    marker: "SEVEN",
    title: "SEVEN OF WANDS",
    keywords: ["defense", "test", "resolve"],
    motif: "wands-seven",
    geometry: "one high wand defending against six incoming vectors",
    mood: "resistance",
    accent: "fire"
  },
  minor_wands_8: {
    cardId: "minor_wands_8",
    marker: "EIGHT",
    title: "EIGHT OF WANDS",
    keywords: ["speed", "motion", "signal"],
    motif: "wands-eight",
    geometry: "eight fire streaks driving in one direction",
    mood: "speed",
    accent: "fire"
  },
  minor_wands_9: {
    cardId: "minor_wands_9",
    marker: "NINE",
    title: "NINE OF WANDS",
    keywords: ["resilience", "guard", "endurance"],
    motif: "wands-nine",
    geometry: "guarded final defense line around a central flame",
    mood: "resilience",
    accent: "fire"
  },
  minor_wands_10: {
    cardId: "minor_wands_10",
    marker: "TEN",
    title: "TEN OF WANDS",
    keywords: ["burden", "load", "cycle"],
    motif: "wands-ten",
    geometry: "heavy bundled fire rods pressing into a low arc",
    mood: "burden",
    accent: "fire"
  },
  minor_wands_11: {
    cardId: "minor_wands_11",
    marker: "PAGE",
    title: "PAGE OF WANDS",
    keywords: ["spark", "message", "curiosity"],
    motif: "wands-page",
    geometry: "fresh messenger spark rising from a young wand",
    mood: "curiosity",
    accent: "fire"
  },
  minor_wands_12: {
    cardId: "minor_wands_12",
    marker: "KNIGHT",
    title: "KNIGHT OF WANDS",
    keywords: ["pursuit", "charge", "boldness"],
    motif: "wands-knight",
    geometry: "charging comet flame crossing forward lines",
    mood: "bold pursuit",
    accent: "fire"
  },
  minor_wands_13: {
    cardId: "minor_wands_13",
    marker: "QUEEN",
    title: "QUEEN OF WANDS",
    keywords: ["confidence", "charisma", "control"],
    motif: "wands-queen",
    geometry: "controlled radiant flame held inside a solar halo",
    mood: "confidence and magnetism",
    accent: "fire"
  },
  minor_wands_14: {
    cardId: "minor_wands_14",
    marker: "KING",
    title: "KING OF WANDS",
    keywords: ["leadership", "command", "fire"],
    motif: "wands-king",
    geometry: "commanding fire scepter with sovereign solar seal",
    mood: "leadership",
    accent: "fire"
  },
  minor_cups_1: {
    cardId: "minor_cups_1",
    marker: "ACE",
    title: "ACE OF CUPS",
    keywords: ["opening", "water", "feeling"],
    motif: "cups-ace",
    geometry: "single chalice fountain with soft lunar ripples",
    mood: "emotional opening",
    accent: "water"
  },
  minor_cups_2: {
    cardId: "minor_cups_2",
    marker: "TWO",
    title: "TWO OF CUPS",
    keywords: ["union", "exchange", "flow"],
    motif: "cups-two",
    geometry: "two cups joined by a flowing luminous arc",
    mood: "union",
    accent: "water"
  },
  minor_cups_3: {
    cardId: "minor_cups_3",
    marker: "THREE",
    title: "THREE OF CUPS",
    keywords: ["friendship", "joy", "circle"],
    motif: "cups-three",
    geometry: "three cups held in a shared celebration circle",
    mood: "friendship and joy",
    accent: "water"
  },
  minor_cups_4: {
    cardId: "minor_cups_4",
    marker: "FOUR",
    title: "FOUR OF CUPS",
    keywords: ["stillness", "withdrawal", "pause"],
    motif: "cups-four",
    geometry: "three still cups around a withdrawn central cup",
    mood: "contemplation",
    accent: "water"
  },
  minor_cups_5: {
    cardId: "minor_cups_5",
    marker: "FIVE",
    title: "FIVE OF CUPS",
    keywords: ["grief", "loss", "remaining"],
    motif: "cups-five",
    geometry: "spilled cups before two upright vessels",
    mood: "focus on loss",
    accent: "water"
  },
  minor_cups_6: {
    cardId: "minor_cups_6",
    marker: "SIX",
    title: "SIX OF CUPS",
    keywords: ["memory", "tenderness", "gift"],
    motif: "cups-six",
    geometry: "nostalgic paired cups exchanging small moonlit blooms",
    mood: "tenderness",
    accent: "water"
  },
  minor_cups_7: {
    cardId: "minor_cups_7",
    marker: "SEVEN",
    title: "SEVEN OF CUPS",
    keywords: ["illusion", "choices", "dream"],
    motif: "cups-seven",
    geometry: "dreamlike array of seven floating options",
    mood: "illusion and choice",
    accent: "water"
  },
  minor_cups_8: {
    cardId: "minor_cups_8",
    marker: "EIGHT",
    title: "EIGHT OF CUPS",
    keywords: ["departure", "search", "release"],
    motif: "cups-eight",
    geometry: "departing path away from stacked moonlit cups",
    mood: "walking away",
    accent: "water"
  },
  minor_cups_9: {
    cardId: "minor_cups_9",
    marker: "NINE",
    title: "NINE OF CUPS",
    keywords: ["satisfaction", "fulfillment", "ease"],
    motif: "cups-nine",
    geometry: "fulfilled arc of nine cups over a quiet pool",
    mood: "contentment",
    accent: "water"
  },
  minor_cups_10: {
    cardId: "minor_cups_10",
    marker: "TEN",
    title: "TEN OF CUPS",
    keywords: ["harmony", "completion", "heart"],
    motif: "cups-ten",
    geometry: "complete emotional rainbow arc of ten vessels",
    mood: "emotional completion",
    accent: "water"
  },
  minor_cups_11: {
    cardId: "minor_cups_11",
    marker: "PAGE",
    title: "PAGE OF CUPS",
    keywords: ["sensitivity", "message", "shimmer"],
    motif: "cups-page",
    geometry: "small cup revealing a surprising inner shimmer",
    mood: "sensitivity",
    accent: "water"
  },
  minor_cups_12: {
    cardId: "minor_cups_12",
    marker: "KNIGHT",
    title: "KNIGHT OF CUPS",
    keywords: ["quest", "romance", "motion"],
    motif: "cups-knight",
    geometry: "flowing vessel in motion over a curved path",
    mood: "pursuit of feeling",
    accent: "water"
  },
  minor_cups_13: {
    cardId: "minor_cups_13",
    marker: "QUEEN",
    title: "QUEEN OF CUPS",
    keywords: ["intuition", "depth", "care"],
    motif: "cups-queen",
    geometry: "sacred chalice held by moon-water throne lines",
    mood: "deep intuition",
    accent: "water"
  },
  minor_cups_14: {
    cardId: "minor_cups_14",
    marker: "KING",
    title: "KING OF CUPS",
    keywords: ["control", "depth", "mastery"],
    motif: "cups-king",
    geometry: "stabilized cup above composed waves",
    mood: "emotional control",
    accent: "water"
  },
  minor_swords_1: {
    cardId: "minor_swords_1",
    marker: "ACE",
    title: "ACE OF SWORDS",
    keywords: ["truth", "clarity", "breakthrough"],
    motif: "swords-ace",
    geometry: "single sharp blade carrying a vertical truth beam",
    mood: "breakthrough",
    accent: "violet"
  },
  minor_swords_2: {
    cardId: "minor_swords_2",
    marker: "TWO",
    title: "TWO OF SWORDS",
    keywords: ["stalemate", "choice", "pause"],
    motif: "swords-two",
    geometry: "crossed blades held in precise symmetrical balance",
    mood: "indecision",
    accent: "violet"
  },
  minor_swords_3: {
    cardId: "minor_swords_3",
    marker: "THREE",
    title: "THREE OF SWORDS",
    keywords: ["fracture", "sorrow", "truth"],
    motif: "swords-three",
    geometry: "three piercing lines through fractured heart geometry",
    mood: "heartbreak",
    accent: "shadow"
  },
  minor_swords_4: {
    cardId: "minor_swords_4",
    marker: "FOUR",
    title: "FOUR OF SWORDS",
    keywords: ["rest", "retreat", "silence"],
    motif: "swords-four",
    geometry: "resting blade inside a silent mental chamber",
    mood: "rest and retreat",
    accent: "violet"
  },
  minor_swords_5: {
    cardId: "minor_swords_5",
    marker: "FIVE",
    title: "FIVE OF SWORDS",
    keywords: ["conflict", "tension", "aftermath"],
    motif: "swords-five",
    geometry: "asymmetrical angled blades creating win-loss tension",
    mood: "conflict",
    accent: "shadow"
  },
  minor_swords_6: {
    cardId: "minor_swords_6",
    marker: "SIX",
    title: "SIX OF SWORDS",
    keywords: ["transition", "passage", "distance"],
    motif: "swords-six",
    geometry: "six crossing blades over water-like passage lines",
    mood: "transition",
    accent: "water"
  },
  minor_swords_7: {
    cardId: "minor_swords_7",
    marker: "SEVEN",
    title: "SEVEN OF SWORDS",
    keywords: ["strategy", "stealth", "withdrawal"],
    motif: "swords-seven",
    geometry: "hidden angled withdrawal line carrying seven sharp marks",
    mood: "cunning",
    accent: "violet"
  },
  minor_swords_8: {
    cardId: "minor_swords_8",
    marker: "EIGHT",
    title: "EIGHT OF SWORDS",
    keywords: ["restriction", "grid", "constraint"],
    motif: "swords-eight",
    geometry: "enclosed blade grid around a trapped center",
    mood: "restriction",
    accent: "violet"
  },
  minor_swords_9: {
    cardId: "minor_swords_9",
    marker: "NINE",
    title: "NINE OF SWORDS",
    keywords: ["anxiety", "night", "pressure"],
    motif: "swords-nine",
    geometry: "descending mental blades through a dark night arc",
    mood: "worry",
    accent: "shadow"
  },
  minor_swords_10: {
    cardId: "minor_swords_10",
    marker: "TEN",
    title: "TEN OF SWORDS",
    keywords: ["ending", "collapse", "release"],
    motif: "swords-ten",
    geometry: "final collapsed sequence of ten blades",
    mood: "painful ending",
    accent: "shadow"
  },
  minor_swords_11: {
    cardId: "minor_swords_11",
    marker: "PAGE",
    title: "PAGE OF SWORDS",
    keywords: ["vigilance", "message", "alert"],
    motif: "swords-page",
    geometry: "alert upright blade with wind-scout signal lines",
    mood: "vigilance",
    accent: "violet"
  },
  minor_swords_12: {
    cardId: "minor_swords_12",
    marker: "KNIGHT",
    title: "KNIGHT OF SWORDS",
    keywords: ["charge", "direct", "storm"],
    motif: "swords-knight",
    geometry: "storm-charging blade cutting through forward air lines",
    mood: "direct action",
    accent: "violet"
  },
  minor_swords_13: {
    cardId: "minor_swords_13",
    marker: "QUEEN",
    title: "QUEEN OF SWORDS",
    keywords: ["discernment", "clarity", "wisdom"],
    motif: "swords-queen",
    geometry: "elevated clear sword held inside a cool crown axis",
    mood: "sharp wisdom",
    accent: "violet"
  },
  minor_swords_14: {
    cardId: "minor_swords_14",
    marker: "KING",
    title: "KING OF SWORDS",
    keywords: ["logic", "law", "command"],
    motif: "swords-king",
    geometry: "commanding blade with exact geometric authority",
    mood: "law and logic",
    accent: "gold"
  },
  minor_pentacles_1: {
    cardId: "minor_pentacles_1",
    marker: "ACE",
    title: "ACE OF PENTACLES",
    keywords: ["opportunity", "seed", "earth"],
    motif: "pentacles-ace",
    geometry: "single radiant coin holding a seed of manifestation",
    mood: "grounded opportunity",
    accent: "gold"
  },
  minor_pentacles_2: {
    cardId: "minor_pentacles_2",
    marker: "TWO",
    title: "TWO OF PENTACLES",
    keywords: ["balance", "resources", "flow"],
    motif: "pentacles-two",
    geometry: "infinity loop balancing two luminous coins",
    mood: "balancing resources",
    accent: "gold"
  },
  minor_pentacles_3: {
    cardId: "minor_pentacles_3",
    marker: "THREE",
    title: "THREE OF PENTACLES",
    keywords: ["craft", "collaboration", "skill"],
    motif: "pentacles-three",
    geometry: "three-coin craft structure joined by building lines",
    mood: "skilled building",
    accent: "gold"
  },
  minor_pentacles_4: {
    cardId: "minor_pentacles_4",
    marker: "FOUR",
    title: "FOUR OF PENTACLES",
    keywords: ["control", "holding", "security"],
    motif: "pentacles-four",
    geometry: "tightly held four-coin square geometry",
    mood: "holding and control",
    accent: "gold"
  },
  minor_pentacles_5: {
    cardId: "minor_pentacles_5",
    marker: "FIVE",
    title: "FIVE OF PENTACLES",
    keywords: ["hardship", "lack", "endurance"],
    motif: "pentacles-five",
    geometry: "sparse coin constellation over a cold threshold",
    mood: "material hardship",
    accent: "shadow"
  },
  minor_pentacles_6: {
    cardId: "minor_pentacles_6",
    marker: "SIX",
    title: "SIX OF PENTACLES",
    keywords: ["generosity", "exchange", "scale"],
    motif: "pentacles-six",
    geometry: "giving-receiving coin scale with balanced exchange",
    mood: "generosity",
    accent: "gold"
  },
  minor_pentacles_7: {
    cardId: "minor_pentacles_7",
    marker: "SEVEN",
    title: "SEVEN OF PENTACLES",
    keywords: ["patience", "growth", "assessment"],
    motif: "pentacles-seven",
    geometry: "growing coin-seeds rising from rooted earth lines",
    mood: "patience and assessment",
    accent: "gold"
  },
  minor_pentacles_8: {
    cardId: "minor_pentacles_8",
    marker: "EIGHT",
    title: "EIGHT OF PENTACLES",
    keywords: ["mastery", "craft", "work"],
    motif: "pentacles-eight",
    geometry: "repeated crafted coins aligned in a disciplined sequence",
    mood: "mastery through work",
    accent: "gold"
  },
  minor_pentacles_9: {
    cardId: "minor_pentacles_9",
    marker: "NINE",
    title: "NINE OF PENTACLES",
    keywords: ["independence", "luxury", "abundance"],
    motif: "pentacles-nine",
    geometry: "refined abundance garden of nine coin blooms",
    mood: "solo luxury",
    accent: "gold"
  },
  minor_pentacles_10: {
    cardId: "minor_pentacles_10",
    marker: "TEN",
    title: "TEN OF PENTACLES",
    keywords: ["legacy", "wealth", "completion"],
    motif: "pentacles-ten",
    geometry: "full legacy coin pattern held by ancestral structure",
    mood: "wealth completion",
    accent: "gold"
  },
  minor_pentacles_11: {
    cardId: "minor_pentacles_11",
    marker: "PAGE",
    title: "PAGE OF PENTACLES",
    keywords: ["study", "offer", "attention"],
    motif: "pentacles-page",
    geometry: "student glyph holding one luminous coin",
    mood: "study and opportunity",
    accent: "gold"
  },
  minor_pentacles_12: {
    cardId: "minor_pentacles_12",
    marker: "KNIGHT",
    title: "KNIGHT OF PENTACLES",
    keywords: ["reliability", "discipline", "steady"],
    motif: "pentacles-knight",
    geometry: "steady forward earth-force with disciplined coin path",
    mood: "reliability",
    accent: "gold"
  },
  minor_pentacles_13: {
    cardId: "minor_pentacles_13",
    marker: "QUEEN",
    title: "QUEEN OF PENTACLES",
    keywords: ["care", "grounding", "abundance"],
    motif: "pentacles-queen",
    geometry: "nurturing abundance throne with fertile coin halo",
    mood: "grounded luxury",
    accent: "gold"
  },
  minor_pentacles_14: {
    cardId: "minor_pentacles_14",
    marker: "KING",
    title: "KING OF PENTACLES",
    keywords: ["prosperity", "stability", "command"],
    motif: "pentacles-king",
    geometry: "sovereign pentacle seal of complete material command",
    mood: "stability and prosperity",
    accent: "gold"
  }
};

export function getTarotFrontArt(cardId?: string): TarotFrontArt | undefined {
  return cardId ? SAMPLE_TAROT_FRONT_ART[cardId] : undefined;
}

export function getSampleTarotArtCoverage(deck: TarotCard[]) {
  const mappedIds = Object.keys(SAMPLE_TAROT_FRONT_ART);
  const missingFromDeck = mappedIds.filter((id) => !deck.some((card) => card.id === id));
  const majorMappings = mappedIds.filter((id) => id.startsWith("major_"));
  const wandsMappings = mappedIds.filter((id) => id.startsWith("minor_wands_"));
  const cupsMappings = mappedIds.filter((id) => id.startsWith("minor_cups_"));
  const swordsMappings = mappedIds.filter((id) => id.startsWith("minor_swords_"));
  const pentaclesMappings = mappedIds.filter((id) => id.startsWith("minor_pentacles_"));

  return {
    mappedCards: mappedIds.length,
    majorMappings: majorMappings.length,
    wandsMappings: wandsMappings.length,
    cupsMappings: cupsMappings.length,
    swordsMappings: swordsMappings.length,
    pentaclesMappings: pentaclesMappings.length,
    missingFromDeck,
    valid:
      majorMappings.length === 22 &&
      wandsMappings.length === 14 &&
      cupsMappings.length === 14 &&
      swordsMappings.length === 14 &&
      pentaclesMappings.length === 14 &&
      missingFromDeck.length === 0
  };
}
