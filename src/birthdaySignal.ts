type RandomSource = () => number;

export const MONTHS = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER"
];

export const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));

const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

export const REPEATED_MONTHS = Array.from({ length: 15 }).flatMap((_, loopIdx) =>
  MONTHS.map((month, idx) => ({
    name: month,
    idx,
    globalIndex: loopIdx * 12 + idx
  }))
);

export const REPEATED_DAYS = Array.from({ length: 15 }).flatMap((_, loopIdx) =>
  DAYS.map((day, idx) => ({
    name: day,
    idx,
    globalIndex: loopIdx * 31 + idx
  }))
);

export interface BirthdaySignalResult {
  monthIndex: number;
  dayIndex: number;
  month: string;
  day: string;
}

function getRandomIndex(length: number, random: RandomSource = Math.random): number {
  return Math.floor(random() * length);
}

export function getDaysInMonth(monthIndex: number): number {
  return DAYS_IN_MONTH[monthIndex] ?? 31;
}

export function isValidBirthdaySignal(monthIndex: number, dayIndex: number): boolean {
  return (
    monthIndex >= 0 &&
    monthIndex < MONTHS.length &&
    dayIndex >= 0 &&
    dayIndex < getDaysInMonth(monthIndex)
  );
}

export function drawBirthdaySignal(random: RandomSource = Math.random): BirthdaySignalResult {
  const monthIndex = getRandomIndex(MONTHS.length, random);
  const dayIndex = getRandomIndex(getDaysInMonth(monthIndex), random);

  return {
    monthIndex,
    dayIndex,
    month: MONTHS[monthIndex],
    day: DAYS[dayIndex]
  };
}
