import { connectMongoose } from "../../database/connection.js";
import type { AuthSession } from "../auth/auth.middleware.js";
import {
  OrientationSessionModel,
  type OrientationBooking,
  type OrientationSession,
} from "./orientation.model.js";
import {
  getOrientationSlotDefinition,
  orientationSlotDefinitions,
} from "./orientation.slots.js";
import type { CreateOrientationBookingInput } from "./orientation.validation.js";

let indexesReady: Promise<unknown> | undefined;

export class OrientationSlotFullError extends Error {}

export class OrientationAlreadyBookedError extends Error {
  constructor(public readonly slotId: string) {
    super("You already have an orientation booking.");
  }
}

async function prepareOrientationSessions() {
  await connectMongoose();
  indexesReady ??= OrientationSessionModel.init();
  await indexesReady;

  await OrientationSessionModel.bulkWrite(
    orientationSlotDefinitions.map((slot) => ({
      updateOne: {
        filter: { slotId: slot.id },
        update: {
          $set: {
            startsAt: slot.startsAt,
            timeZone: slot.timeZone,
            durationMinutes: slot.durationMinutes,
            capacity: slot.capacity,
          },
          $setOnInsert: { bookings: [] },
        },
        upsert: true,
      },
    })),
  );
}

function toSlotResponse(session: OrientationSession, userId: string) {
  const definition = getOrientationSlotDefinition(session.slotId);
  if (!definition) throw new Error(`Unknown orientation slot: ${session.slotId}`);

  const reserved = session.bookings.length;
  return {
    id: definition.id,
    date: definition.id,
    startsAt: definition.startsAt.toISOString(),
    day: definition.day,
    month: definition.month,
    dayNumber: definition.dayNumber,
    fullDate: definition.fullDate,
    time: definition.time,
    timeZone: definition.timeZone,
    durationMinutes: definition.durationMinutes,
    capacity: session.capacity,
    reserved,
    placesLeft: Math.max(session.capacity - reserved, 0),
    isBookedByCurrentUser: session.bookings.some(
      (booking) => booking.userId === userId,
    ),
  };
}

function findBooking(session: OrientationSession, userId: string) {
  return session.bookings.find((booking) => booking.userId === userId);
}

async function findExistingBooking(userId: string) {
  const session = await OrientationSessionModel.findOne({
    "bookings.userId": userId,
  })
    .lean<OrientationSession>()
    .exec();

  if (!session) return null;
  const booking = findBooking(session, userId);
  return booking ? { session, booking } : null;
}

function isDuplicateKeyError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}

export async function listOrientationSlots(userId: string) {
  await prepareOrientationSessions();
  const sessions = await OrientationSessionModel.find({
    slotId: { $in: orientationSlotDefinitions.map((slot) => slot.id) },
  })
    .sort({ startsAt: 1 })
    .lean<OrientationSession[]>()
    .exec();

  return sessions.map((session) => toSlotResponse(session, userId));
}

interface BookOrientationInput extends CreateOrientationBookingInput {
  session: AuthSession;
}

export async function bookOrientation({
  session,
  slotId,
  whatsAppNumber,
}: BookOrientationInput) {
  await prepareOrientationSessions();
  const existing = await findExistingBooking(session.user.id);

  if (existing) {
    if (existing.session.slotId !== slotId) {
      throw new OrientationAlreadyBookedError(existing.session.slotId);
    }

    return {
      created: false,
      booking: existing.booking,
      slot: toSlotResponse(existing.session, session.user.id),
    };
  }

  const booking: OrientationBooking = {
    userId: session.user.id,
    learnerName: session.user.name,
    learnerEmail: session.user.email.toLowerCase(),
    whatsAppNumber: whatsAppNumber || undefined,
    bookedAt: new Date(),
  };

  let updatedSession: OrientationSession | null;
  try {
    updatedSession = await OrientationSessionModel.findOneAndUpdate(
      {
        slotId,
        "bookings.userId": { $ne: session.user.id },
        $expr: { $lt: [{ $size: "$bookings" }, "$capacity"] },
      },
      { $push: { bookings: booking } },
      { new: true, runValidators: true },
    )
      .lean<OrientationSession>()
      .exec();
  } catch (error) {
    if (!isDuplicateKeyError(error)) throw error;

    const conflictingBooking = await findExistingBooking(session.user.id);
    if (conflictingBooking?.session.slotId === slotId) {
      return {
        created: false,
        booking: conflictingBooking.booking,
        slot: toSlotResponse(conflictingBooking.session, session.user.id),
      };
    }

    throw new OrientationAlreadyBookedError(
      conflictingBooking?.session.slotId ?? slotId,
    );
  }

  if (!updatedSession) {
    const concurrentBooking = await findExistingBooking(session.user.id);
    if (concurrentBooking?.session.slotId === slotId) {
      return {
        created: false,
        booking: concurrentBooking.booking,
        slot: toSlotResponse(concurrentBooking.session, session.user.id),
      };
    }

    throw new OrientationSlotFullError("This orientation session is full.");
  }

  const savedBooking = findBooking(updatedSession, session.user.id);
  if (!savedBooking) throw new Error("Orientation booking was not saved");

  return {
    created: true,
    booking: savedBooking,
    slot: toSlotResponse(updatedSession, session.user.id),
  };
}
