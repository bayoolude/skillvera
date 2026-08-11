export const ORIENTATION_SLOT_IDS = [
  "2026-09-05",
  "2026-09-12",
  "2026-09-19",
] as const;

export type OrientationSlotId = (typeof ORIENTATION_SLOT_IDS)[number];

export interface OrientationSlotDefinition {
  id: OrientationSlotId;
  startsAt: Date;
  day: string;
  month: string;
  dayNumber: string;
  fullDate: string;
  time: string;
  timeZone: string;
  durationMinutes: number;
  capacity: number;
}

export const orientationSlotDefinitions: readonly OrientationSlotDefinition[] = [
  {
    id: "2026-09-05",
    startsAt: new Date("2026-09-05T16:00:00.000Z"),
    day: "Saturday",
    month: "Sep",
    dayNumber: "05",
    fullDate: "Saturday, 5 September 2026",
    time: "5:00 PM WAT",
    timeZone: "Africa/Lagos",
    durationMinutes: 60,
    capacity: 15,
  },
  {
    id: "2026-09-12",
    startsAt: new Date("2026-09-12T16:00:00.000Z"),
    day: "Saturday",
    month: "Sep",
    dayNumber: "12",
    fullDate: "Saturday, 12 September 2026",
    time: "5:00 PM WAT",
    timeZone: "Africa/Lagos",
    durationMinutes: 60,
    capacity: 15,
  },
  {
    id: "2026-09-19",
    startsAt: new Date("2026-09-19T16:00:00.000Z"),
    day: "Saturday",
    month: "Sep",
    dayNumber: "19",
    fullDate: "Saturday, 19 September 2026",
    time: "5:00 PM WAT",
    timeZone: "Africa/Lagos",
    durationMinutes: 60,
    capacity: 15,
  },
];

export function getOrientationSlotDefinition(slotId: string) {
  return orientationSlotDefinitions.find((slot) => slot.id === slotId);
}
