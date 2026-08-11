import { z } from "zod";
import { ORIENTATION_SLOT_IDS } from "./orientation.slots.js";

const whatsAppNumberSchema = z
  .string()
  .trim()
  .max(30)
  .regex(/^[+()\d\s-]{7,30}$/, "Enter a valid WhatsApp number");

export const createOrientationBookingSchema = z
  .object({
    slotId: z.enum(ORIENTATION_SLOT_IDS),
    whatsAppNumber: z.union([whatsAppNumberSchema, z.literal("")]).optional(),
  })
  .strict();

export type CreateOrientationBookingInput = z.infer<
  typeof createOrientationBookingSchema
>;
