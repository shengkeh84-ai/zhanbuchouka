/**
 * Pure 78-Card Tarot Deck Database
 * 22 Major Arcana + 56 Minor Arcana
 */

export interface TarotCard {
  id: string;
  name: string;
  type: "major" | "minor";
  suit: "wands" | "cups" | "swords" | "pentacles" | null;
  value: string;
  number?: number;
  keywords: string[];
  message: string;
  glyph: string; // Tells the card renderer what key celestial motif to use
  color: string; // Gold aura color tint (e.g., violet, amber, Emerald, sapphire)
}

type RandomSource = () => number;

// 22 Detailed Major Arcana
const majorArcana: TarotCard[] = [
  {
    id: "major_0",
    name: "THE FOOL",
    type: "major",
    suit: null,
    value: "0",
    number: 0,
    keywords: ["Spontaneity", "Adventure", "Pure Faith"],
    message: "Leap into the infinite; the cosmos will catch you.",
    glyph: "compass",
    color: "from-amber-500/20 to-purple-500/20"
  },
  {
    id: "major_1",
    name: "THE MAGICIAN",
    type: "major",
    suit: null,
    value: "I",
    number: 1,
    keywords: ["Manifestation", "Willpower", "Creation"],
    message: "Your will is the brush; reality, your canvas.",
    glyph: "sparkles",
    color: "from-yellow-500/25 to-violet-600/15"
  },
  {
    id: "major_2",
    name: "THE HIGH PRIESTESS",
    type: "major",
    suit: null,
    value: "II",
    number: 2,
    keywords: ["Intuition", "Mystery", "Inner Knowing"],
    message: "The answer is already quiet inside you.",
    glyph: "eye",
    color: "from-purple-600/30 to-fuchsia-500/10"
  },
  {
    id: "major_3",
    name: "THE EMPRESS",
    type: "major",
    suit: null,
    value: "III",
    number: 3,
    keywords: ["Abundance", "Creativity", "Nurturing"],
    message: "In your stillness, a thousand worlds bloom.",
    glyph: "flower",
    color: "from-emerald-500/20 to-fuchsia-500/20"
  },
  {
    id: "major_4",
    name: "THE EMPEROR",
    type: "major",
    suit: null,
    value: "IV",
    number: 4,
    keywords: ["Structure", "Authority", "Order"],
    message: "Build your kingdom on the stone of truth.",
    glyph: "crown",
    color: "from-red-500/25 to-amber-600/15"
  },
  {
    id: "major_5",
    name: "THE HIEROPHANT",
    type: "major",
    suit: null,
    value: "V",
    number: 5,
    keywords: ["Sovereignty", "Ancient Wisdom", "Beliefs"],
    message: "Listen to the ancient echoes of the soul.",
    glyph: "key",
    color: "from-blue-600/20 to-purple-800/20"
  },
  {
    id: "major_6",
    name: "THE LOVERS",
    type: "major",
    suit: null,
    value: "VI",
    number: 6,
    keywords: ["Harmony", "Alignment", "Soul Choice"],
    message: "Two lights, one sacred flame; choose with your heart.",
    glyph: "heart",
    color: "from-pink-500/25 to-violet-600/15"
  },
  {
    id: "major_7",
    name: "THE CHARIOT",
    type: "major",
    suit: null,
    value: "VII",
    number: 7,
    keywords: ["Willpower", "Momentum", "Command"],
    message: "Steer your wild fires with absolute intent.",
    glyph: "shield",
    color: "from-cyan-500/20 to-indigo-600/25"
  },
  {
    id: "major_8",
    name: "STRENGTH",
    type: "major",
    suit: null,
    value: "VIII",
    number: 8,
    keywords: ["Courage", "Gentleness", "Inner Force"],
    message: "True power is a gentle hand on a savage heart.",
    glyph: "infinity",
    color: "from-amber-500/30 to-rose-600/15"
  },
  {
    id: "major_9",
    name: "THE HERMIT",
    type: "major",
    suit: null,
    value: "IX",
    number: 9,
    keywords: ["Solitude", "Guidance", "Introspection"],
    message: "The lantern you seek is carried in your own hand.",
    glyph: "hourglass",
    color: "from-slate-600/30 to-purple-600/10"
  },
  {
    id: "major_10",
    name: "WHEEL OF FORTUNE",
    type: "major",
    suit: null,
    value: "X",
    number: 10,
    keywords: ["Destiny", "Turning Point", "Cycles"],
    message: "Ride the celestial clock; all seasons pass.",
    glyph: "globe",
    color: "from-teal-500/20 to-amber-500/25"
  },
  {
    id: "major_11",
    name: "JUSTICE",
    type: "major",
    suit: null,
    value: "XI",
    number: 11,
    keywords: ["Truth", "Cause & Effect", "Balance"],
    message: "The cosmic scales balance with silent precision.",
    glyph: "scale",
    color: "from-cyan-600/20 to-emerald-600/20"
  },
  {
    id: "major_12",
    name: "THE HANGED MAN",
    type: "major",
    suit: null,
    value: "XII",
    number: 12,
    keywords: ["Surrender", "Perspective", "Letting Go"],
    message: "Suspend your gravity to see the stars aright.",
    glyph: "anchor",
    color: "from-indigo-500/30 to-teal-500/15"
  },
  {
    id: "major_13",
    name: "DEATH",
    type: "major",
    suit: null,
    value: "XIII",
    number: 13,
    keywords: ["Rebirth", "Transition", "Shedding"],
    message: "To be reborn, the leaf must embrace the earth.",
    glyph: "skull",
    color: "from-slate-800/40 to-indigo-950/40"
  },
  {
    id: "major_14",
    name: "TEMPERANCE",
    type: "major",
    suit: null,
    value: "XIV",
    number: 14,
    keywords: ["Alchemy", "Patience", "Moderation"],
    message: "Blend the light and shadow to find golden grace.",
    glyph: "waves",
    color: "from-purple-500/20 to-emerald-500/20"
  },
  {
    id: "major_15",
    name: "THE DEVIL",
    type: "major",
    suit: null,
    value: "XV",
    number: 15,
    keywords: ["Shadow Self", "Illusions", "Liberation"],
    message: "The chains that bind you are made of smoke.",
    glyph: "flame",
    color: "from-red-650/30 to-purple-950/20"
  },
  {
    id: "major_16",
    name: "THE TOWER",
    type: "major",
    suit: null,
    value: "XVI",
    number: 16,
    keywords: ["Revelation", "Sudden Change", "Breakthrough"],
    message: "The illusion falls so the stars can be seen.",
    glyph: "lightning",
    color: "from-yellow-650/25 to-red-650/20"
  },
  {
    id: "major_17",
    name: "THE STAR",
    type: "major",
    suit: null,
    value: "XVII",
    number: 17,
    keywords: ["Hope", "Cosmic Faith", "Rejuvenation"],
    message: "Pour your light back into the infinite well.",
    glyph: "star",
    color: "from-cyan-400/25 to-fuchsia-600/15"
  },
  {
    id: "major_18",
    name: "THE MOON",
    type: "major",
    suit: null,
    value: "XVIII",
    number: 18,
    keywords: ["Dreams", "Illusions", "Subconscious"],
    message: "In the velvet dark, your wild dreams speak.",
    glyph: "moon",
    color: "from-indigo-650/30 to-violet-850/25"
  },
  {
    id: "major_19",
    name: "THE SUN",
    type: "major",
    suit: null,
    value: "XIX",
    number: 19,
    keywords: ["Vitality", "Radiance", "Success"],
    message: "Radiate your warmth without checking who receives it.",
    glyph: "sun",
    color: "from-amber-400/30 to-red-500/15"
  },
  {
    id: "major_20",
    name: "JUDGEMENT",
    type: "major",
    suit: null,
    value: "XX",
    number: 20,
    keywords: ["Awakening", "Absolution", "Calling"],
    message: "The cosmic trumpet sounds; awaken to your truths.",
    glyph: "feather",
    color: "from-blue-500/25 to-fuchsia-650/15"
  },
  {
    id: "major_21",
    name: "THE WORLD",
    type: "major",
    suit: null,
    value: "XXI",
    number: 21,
    keywords: ["Integration", "Wholeness", "Completion"],
    message: "You are the center and the whole universe combined.",
    glyph: "globe",
    color: "from-emerald-500/25 to-indigo-500/25"
  }
];

// Rich structured values & metadata to build 56 Minor Arcana
const suits = [
  {
    id: "wands",
    name: "Wands",
    motif: "flame",
    color: "from-amber-500/20 to-red-600/15",
    theme: "inspiration, action, courage, and creative fires"
  },
  {
    id: "cups",
    name: "Cups",
    motif: "waves",
    color: "from-blue-500/20 to-violet-600/15",
    theme: "emotions, intuition, flows, and sacred relationships"
  },
  {
    id: "swords",
    name: "Swords",
    motif: "shield",
    color: "from-cyan-500/15 to-slate-700/20",
    theme: "clarity, truth, intellect, and resolving shadows"
  },
  {
    id: "pentacles",
    name: "Pentacles",
    motif: "gem",
    color: "from-emerald-500/20 to-amber-600/15",
    theme: "material grounding, abundance, stability, and cosmic circles"
  }
] as const;

const values = [
  { val: "Ace", num: 1, keywords: ["Potential", "Inception", "Spark"] },
  { val: "Two", num: 2, keywords: ["Duality", "Balance", "Decision"] },
  { val: "Three", num: 3, keywords: ["Expansion", "Progress", "Fruition"] },
  { val: "Four", num: 4, keywords: ["Stability", "Rest", "Sanctuary"] },
  { val: "Five", num: 5, keywords: ["Disruption", "Challenge", "Growth"] },
  { val: "Six", num: 6, keywords: ["Harmony", "Generosity", "Reunion"] },
  { val: "Seven", num: 7, keywords: ["Valor", "Assessment", "Options"] },
  { val: "Eight", num: 8, keywords: ["Swiftness", "Focus", "Skill"] },
  { val: "Nine", num: 9, keywords: ["Completion", "Resilience", "Self-reliance"] },
  { val: "Ten", num: 10, keywords: ["Legacy", "Satiety", "Culmination"] },
  { val: "Page", num: 11, keywords: ["Messenger", "Curiosity", "Fresh eyes"] },
  { val: "Knight", num: 12, keywords: ["Action", "Pursuit", "Courageous drive"] },
  { val: "Queen", num: 13, keywords: ["Sovereignty", "Nurture", "Flowing power"] },
  { val: "King", num: 14, keywords: ["Mastery", "Authority", "Stewardship"] }
];

// Combine custom suit context + card value to generate poetic, luxury cards procedurally
function generateMinorArcana(): TarotCard[] {
  const cards: TarotCard[] = [];

  suits.forEach((suit) => {
    values.forEach((valInfo) => {
      const name = `${valInfo.val.toUpperCase()} OF ${suit.name.toUpperCase()}`;
      const id = `minor_${suit.id}_${valInfo.num}`;

      // Custom keywords blending suit theme + value number
      const keywords = [
        valInfo.keywords[0],
        valInfo.keywords[1],
        suit.id === "wands" ? "Inspiration" :
        suit.id === "cups" ? "Heart-flow" :
        suit.id === "swords" ? "Mental Clear" : "Grounding"
      ];

      // Exquisite high-end short poetic messages generated according to values and suits
      let message = "";
      if (valInfo.num === 1) {
        message = `A pure seed of ${suit.theme} enters your cosmic circle. Capture the spark.`;
      } else if (valInfo.num === 2) {
        message = `Two currents align. Weigh your path in the balance of ${suit.theme.replace(', and', '')}.`;
      } else if (valInfo.num === 3) {
        message = `Your visionary foundations bear fruit. Watch the skies with sacred anticipation.`;
      } else if (valInfo.num === 4) {
        message = `Retreat inside your protective geometric seal. Rest, restore, and ground.`;
      } else if (valInfo.num === 5) {
        message = `Storm clouds test the structure. Beneath temporary friction, your soul learns.`;
      } else if (valInfo.num === 6) {
        message = `Sunlight breaks through. Glimmering paths of harmony and support return.`;
      } else if (valInfo.num === 7) {
        message = `Choose which golden chalices and stars are worth your deepest devotion.`;
      } else if (valInfo.num === 8) {
        message = `Swift winds call for precision. Align your arrows of focus directly.`;
      } else if (valInfo.num === 9) {
        message = `You are standing on your own mountain of wisdom. Protect your fire.`;
      } else if (valInfo.num === 10) {
        message = `The complete constellation shines. Embrace total fulfillment in this cycle.`;
      } else if (valInfo.num === 11) {
        message = `A wandering messenger brings vital, fresh currents. Receive with open hands.`;
      } else if (valInfo.num === 12) {
        message = `Ride forward without looking back. Let absolute action lead your quest.`;
      } else if (valInfo.num === 13) {
        message = `Embody the quiet queen of the realm. Safe space is yours to cultivate.`;
      } else {
        message = `Steer your empire with majestic clarity. True mastery comes from within.`;
      }

      cards.push({
        id,
        name,
        type: "minor",
        suit: suit.id,
        value: valInfo.val,
        keywords,
        message,
        glyph: suit.motif,
        color: suit.color
      });
    });
  });

  return cards;
}

// Complete 78-card array
const fullDeck: TarotCard[] = [...majorArcana, ...generateMinorArcana()];

export function getTarotDeck(): TarotCard[] {
  return fullDeck;
}

function getRandomIndex(length: number, random: RandomSource = Math.random): number {
  return Math.floor(random() * length);
}

function shuffleCards(cards: TarotCard[], random: RandomSource = Math.random): TarotCard[] {
  const shuffled = [...cards];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = getRandomIndex(i + 1, random);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export function drawRandomCard(previousCardId: string | null = null, random: RandomSource = Math.random): TarotCard {
  if (fullDeck.length === 0) {
    throw new Error("Tarot deck is empty.");
  }

  const availableCards =
    previousCardId && fullDeck.length > 1
      ? fullDeck.filter((card) => card.id !== previousCardId)
      : fullDeck;

  return availableCards[getRandomIndex(availableCards.length, random)];
}

export function createUniqueTarotTrack(
  length = 45,
  pinned?: { card: TarotCard; index: number },
  random: RandomSource = Math.random
): TarotCard[] {
  if (length < 0 || length > fullDeck.length) {
    throw new Error(`Tarot track length must be between 0 and ${fullDeck.length}.`);
  }

  if (pinned && (pinned.index < 0 || pinned.index >= length)) {
    throw new Error("Pinned tarot card index is outside the track.");
  }

  const pinnedDeckCard = pinned ? fullDeck.find((card) => card.id === pinned.card.id) : undefined;

  if (pinned && !pinnedDeckCard) {
    throw new Error("Pinned tarot card must come from the real deck.");
  }

  const shuffledPool = shuffleCards(
    pinnedDeckCard ? fullDeck.filter((card) => card.id !== pinnedDeckCard.id) : fullDeck,
    random
  );

  const track: TarotCard[] = [];
  let poolIndex = 0;

  for (let i = 0; i < length; i++) {
    if (pinned && pinnedDeckCard && i === pinned.index) {
      track.push(pinnedDeckCard);
    } else {
      track.push(shuffledPool[poolIndex]);
      poolIndex += 1;
    }
  }

  return track;
}
