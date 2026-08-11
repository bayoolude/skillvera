import { z } from "zod";
import { GET, POST } from "../../shared/utils/fetchData";

export const orientationSlotSchema = z.object({
  id: z.string(),
  date: z.string(),
  startsAt: z.string(),
  day: z.string(),
  month: z.string(),
  dayNumber: z.string(),
  fullDate: z.string(),
  time: z.string(),
  timeZone: z.string(),
  durationMinutes: z.number().positive(),
  capacity: z.number().int().positive(),
  reserved: z.number().int().nonnegative(),
  placesLeft: z.number().int().nonnegative(),
  isBookedByCurrentUser: z.boolean(),
});

const orientationSlotsResponseSchema = z.object({
  slots: z.array(orientationSlotSchema),
});

const createBookingInputSchema = z.object({
  slotId: z.string(),
  whatsAppNumber: z.string().max(30).optional(),
});

const orientationBookingResponseSchema = z.object({
  booking: orientationSlotSchema,
  created: z.boolean(),
  invitationQueued: z.boolean(),
});

export type OrientationSlot = z.infer<typeof orientationSlotSchema>;
export type OrientationBookingResponse = z.infer<
  typeof orientationBookingResponseSchema
>;

export function fetchOrientationSlots() {
  return GET("/orientation/slots", orientationSlotsResponseSchema, {
    force: true,
  });
}

export function bookOrientation(input: {
  slotId: string;
  whatsAppNumber?: string;
}) {
  return POST("/orientation/bookings", input, {
    inputSchema: createBookingInputSchema,
    responseSchema: orientationBookingResponseSchema,
  });
}
