import type { RequestHandler } from "express";
import { getAuthSession } from "../auth/auth.middleware.js";
import { sendOrientationBookingEmail } from "../email/index.js";
import {
  bookOrientation,
  listOrientationSlots,
  OrientationAlreadyBookedError,
  OrientationSlotFullError,
} from "./orientation.service.js";
import { createOrientationBookingSchema } from "./orientation.validation.js";

export const getOrientationSlots: RequestHandler = async (_req, res, next) => {
  try {
    const session = getAuthSession(res);
    const slots = await listOrientationSlots(session.user.id);
    res.json({ slots });
  } catch (error) {
    next(error);
  }
};

export const createOrientationBooking: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const parsed = createOrientationBookingSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        code: "INVALID_BOOKING",
        error: parsed.error.issues[0]?.message ?? "Invalid booking details.",
      });
      return;
    }

    const session = getAuthSession(res);
    const result = await bookOrientation({
      ...parsed.data,
      session,
    });
    let invitationQueued = false;

    if (result.created) {
      try {
        sendOrientationBookingEmail({
          name: result.booking.learnerName,
          to: result.booking.learnerEmail,
          slot: result.slot,
        });
        invitationQueued = true;
      } catch (error) {
        console.error("Could not queue the orientation invitation", error);
      }
    }

    res.status(result.created ? 201 : 200).json({
      booking: result.slot,
      created: result.created,
      invitationQueued,
    });
  } catch (error) {
    if (error instanceof OrientationSlotFullError) {
      res.status(409).json({
        code: "SLOT_FULL",
        error: error.message,
      });
      return;
    }

    if (error instanceof OrientationAlreadyBookedError) {
      res.status(409).json({
        code: "ALREADY_BOOKED",
        error: error.message,
        slotId: error.slotId,
      });
      return;
    }

    next(error);
  }
};
