export interface OrientationSlot {
  id: string;
  date: Date;
  day: string;
  month: string;
  dayNumber: string;
  fullDate: string;
  time: string;
  capacity: number;
  reserved: number;
}

export const orientationSlots: OrientationSlot[] = [
  {
    id: "2026-09-05",
    date: new Date(2026, 8, 5),
    day: "Saturday",
    month: "Sep",
    dayNumber: "05",
    fullDate: "Saturday, 5 September 2026",
    time: "5:00 PM WAT",
    capacity: 15,
    reserved: 4,
  },
  {
    id: "2026-09-12",
    date: new Date(2026, 8, 12),
    day: "Saturday",
    month: "Sep",
    dayNumber: "12",
    fullDate: "Saturday, 12 September 2026",
    time: "5:00 PM WAT",
    capacity: 15,
    reserved: 7,
  },
  {
    id: "2026-09-19",
    date: new Date(2026, 8, 19),
    day: "Saturday",
    month: "Sep",
    dayNumber: "19",
    fullDate: "Saturday, 19 September 2026",
    time: "5:00 PM WAT",
    capacity: 15,
    reserved: 2,
  },
];
