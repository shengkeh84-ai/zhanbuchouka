import { drawBirthdaySignal, isValidBirthdaySignal } from "./birthdaySignal.ts";
import { createUniqueTarotTrack, drawRandomCard, getTarotDeck } from "./tarotData.ts";

type SuitKey = "wands" | "cups" | "swords" | "pentacles";

const EXPECTED_MAJOR_ARCANA = [
  { value: "0", name: "THE FOOL" },
  { value: "I", name: "THE MAGICIAN" },
  { value: "II", name: "THE HIGH PRIESTESS" },
  { value: "III", name: "THE EMPRESS" },
  { value: "IV", name: "THE EMPEROR" },
  { value: "V", name: "THE HIEROPHANT" },
  { value: "VI", name: "THE LOVERS" },
  { value: "VII", name: "THE CHARIOT" },
  { value: "VIII", name: "STRENGTH" },
  { value: "IX", name: "THE HERMIT" },
  { value: "X", name: "WHEEL OF FORTUNE" },
  { value: "XI", name: "JUSTICE" },
  { value: "XII", name: "THE HANGED MAN" },
  { value: "XIII", name: "DEATH" },
  { value: "XIV", name: "TEMPERANCE" },
  { value: "XV", name: "THE DEVIL" },
  { value: "XVI", name: "THE TOWER" },
  { value: "XVII", name: "THE STAR" },
  { value: "XVIII", name: "THE MOON" },
  { value: "XIX", name: "THE SUN" },
  { value: "XX", name: "JUDGEMENT" },
  { value: "XXI", name: "THE WORLD" }
] as const;

const EXPECTED_MINOR_SUITS: SuitKey[] = ["wands", "cups", "swords", "pentacles"];
const EXPECTED_MINOR_RANKS = [
  "Ace",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Page",
  "Knight",
  "Queen",
  "King"
] as const;

export interface EveOracleAuditResult {
  deck: {
    total: number;
    major: number;
    minor: number;
    suits: Record<SuitKey, number>;
    duplicateIds: string[];
    duplicateNames: string[];
    missingCards: string[];
    valid: boolean;
  };
  tarotRandomTest: {
    draws: number;
    uniqueCards: number;
    consecutiveDuplicates: number;
    trackDuplicateFailures: number;
    landingMismatches: number;
    sampleResults: string[];
    suspiciousPatternFound: boolean;
  };
  birthdayRandomTest: {
    spins: number;
    uniqueMonths: number;
    uniqueDays: number;
    consecutiveDuplicates: number;
    invalidDates: string[];
    sampleResults: string[];
    suspiciousPatternFound: boolean;
  };
}

type ViteImportMeta = ImportMeta & {
  env?: {
    DEV?: boolean;
  };
};

let hasLoggedAuditSummary = false;

declare global {
  interface Window {
    EVE_ORACLE_AUDIT?: () => EveOracleAuditResult;
  }
}

function normalize(value: string): string {
  return value.trim().toUpperCase();
}

function findDuplicates(values: string[]): string[] {
  const counts = new Map<string, number>();

  values.forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1));

  return [...counts.entries()]
    .filter(([, count]) => count > 1)
    .map(([value]) => value);
}

function auditDeck(): EveOracleAuditResult["deck"] {
  const deck = getTarotDeck();
  const majorCards = deck.filter((card) => card.type === "major");
  const minorCards = deck.filter((card) => card.type === "minor");
  const duplicateIds = findDuplicates(deck.map((card) => card.id));
  const duplicateNames = findDuplicates(
    deck.map((card) => (card.suit ? `${normalize(card.name)}:${card.suit}` : normalize(card.name)))
  );

  const suits = EXPECTED_MINOR_SUITS.reduce(
    (counts, suit) => ({
      ...counts,
      [suit]: minorCards.filter((card) => card.suit === suit).length
    }),
    {
      wands: 0,
      cups: 0,
      swords: 0,
      pentacles: 0
    }
  );

  const missingMajor = EXPECTED_MAJOR_ARCANA.filter(
    (expected) =>
      !majorCards.some(
        (card) => card.value === expected.value && normalize(card.name) === expected.name
      )
  ).map((card) => `${card.value} ${card.name}`);

  const missingMinor = EXPECTED_MINOR_SUITS.flatMap((suit) =>
    EXPECTED_MINOR_RANKS.filter(
      (rank) => !minorCards.some((card) => card.suit === suit && card.value === rank)
    ).map((rank) => `${rank} of ${suit}`)
  );

  const missingCards = [...missingMajor, ...missingMinor];
  const valid =
    deck.length === 78 &&
    majorCards.length === 22 &&
    minorCards.length === 56 &&
    EXPECTED_MINOR_SUITS.every((suit) => suits[suit] === 14) &&
    duplicateIds.length === 0 &&
    duplicateNames.length === 0 &&
    missingCards.length === 0;

  return {
    total: deck.length,
    major: majorCards.length,
    minor: minorCards.length,
    suits,
    duplicateIds,
    duplicateNames,
    missingCards,
    valid
  };
}

export function runTarotRandomTest(draws = 100): EveOracleAuditResult["tarotRandomTest"] {
  let lastCardId: string | null = null;
  let consecutiveDuplicates = 0;
  let trackDuplicateFailures = 0;
  let landingMismatches = 0;
  const drawnIds = new Set<string>();
  const sampleResults: string[] = [];

  for (let i = 0; i < draws; i++) {
    const card = drawRandomCard(lastCardId);
    const landingIndex = 38;
    const track = createUniqueTarotTrack(45, { card, index: landingIndex });
    const trackIds = track.map((trackCard) => trackCard.id);

    if (card.id === lastCardId) {
      consecutiveDuplicates += 1;
    }

    if (new Set(trackIds).size !== trackIds.length) {
      trackDuplicateFailures += 1;
    }

    if (track[landingIndex].id !== card.id) {
      landingMismatches += 1;
    }

    drawnIds.add(card.id);

    if (sampleResults.length < 20) {
      sampleResults.push(`${card.id}: ${card.name}`);
    }

    lastCardId = card.id;
  }

  return {
    draws,
    uniqueCards: drawnIds.size,
    consecutiveDuplicates,
    trackDuplicateFailures,
    landingMismatches,
    sampleResults,
    suspiciousPatternFound:
      drawnIds.size <= 1 ||
      consecutiveDuplicates > 0 ||
      trackDuplicateFailures > 0 ||
      landingMismatches > 0
  };
}

export function runBirthdayRandomTest(spins = 100): EveOracleAuditResult["birthdayRandomTest"] {
  let lastValue: string | null = null;
  let consecutiveDuplicates = 0;
  const months = new Set<string>();
  const days = new Set<string>();
  const invalidDates: string[] = [];
  const sampleResults: string[] = [];

  for (let i = 0; i < spins; i++) {
    const signal = drawBirthdaySignal();
    const value = `${signal.month} ${signal.day}`;

    if (value === lastValue) {
      consecutiveDuplicates += 1;
    }

    months.add(signal.month);
    days.add(signal.day);

    if (!isValidBirthdaySignal(signal.monthIndex, signal.dayIndex)) {
      invalidDates.push(value);
    }

    if (sampleResults.length < 20) {
      sampleResults.push(value);
    }

    lastValue = value;
  }

  return {
    spins,
    uniqueMonths: months.size,
    uniqueDays: days.size,
    consecutiveDuplicates,
    invalidDates,
    sampleResults,
    suspiciousPatternFound: months.size <= 1 || days.size <= 1 || invalidDates.length > 0
  };
}

export function createEveOracleAudit(): EveOracleAuditResult {
  return {
    deck: auditDeck(),
    tarotRandomTest: runTarotRandomTest(100),
    birthdayRandomTest: runBirthdayRandomTest(100)
  };
}

function isDevRuntime(): boolean {
  return Boolean((import.meta as ViteImportMeta).env?.DEV);
}

function logAuditSummary(result: EveOracleAuditResult): void {
  console.log("EVE ORACLE AUDIT");
  console.log(`Tarot deck total: ${result.deck.total}`);
  console.log(`Major Arcana: ${result.deck.major}`);
  console.log(`Minor Arcana: ${result.deck.minor}`);
  console.log(`Wands: ${result.deck.suits.wands}`);
  console.log(`Cups: ${result.deck.suits.cups}`);
  console.log(`Swords: ${result.deck.suits.swords}`);
  console.log(`Pentacles: ${result.deck.suits.pentacles}`);
  console.log(
    `Duplicate ids: ${result.deck.duplicateIds.length > 0 ? result.deck.duplicateIds.join(", ") : "none"}`
  );
  console.log(`Deck status: ${result.deck.valid ? "VALID" : "INVALID"}`);
}

export function installEveOracleAudit(): () => void {
  if (!isDevRuntime() || typeof window === "undefined") {
    return () => undefined;
  }

  window.EVE_ORACLE_AUDIT = createEveOracleAudit;

  if (!hasLoggedAuditSummary) {
    logAuditSummary(window.EVE_ORACLE_AUDIT());
    hasLoggedAuditSummary = true;
  }

  return () => {
    delete window.EVE_ORACLE_AUDIT;
  };
}
