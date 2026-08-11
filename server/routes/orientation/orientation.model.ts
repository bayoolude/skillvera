import mongoose, { type Model } from "mongoose";

const { model, models, Schema } = mongoose;

export interface OrientationBooking {
  userId: string;
  learnerName: string;
  learnerEmail: string;
  whatsAppNumber?: string;
  bookedAt: Date;
}

export interface OrientationSession {
  slotId: string;
  startsAt: Date;
  timeZone: string;
  durationMinutes: number;
  capacity: number;
  bookings: OrientationBooking[];
}

const orientationBookingSchema = new Schema<OrientationBooking>(
  {
    userId: { type: String, required: true },
    learnerName: { type: String, required: true },
    learnerEmail: { type: String, required: true, lowercase: true },
    whatsAppNumber: { type: String },
    bookedAt: { type: Date, required: true },
  },
  { _id: false },
);

const orientationSessionSchema = new Schema<OrientationSession>(
  {
    slotId: { type: String, required: true },
    startsAt: { type: Date, required: true },
    timeZone: { type: String, required: true },
    durationMinutes: { type: Number, required: true, min: 1 },
    capacity: { type: Number, required: true, min: 1 },
    bookings: { type: [orientationBookingSchema], default: [] },
  },
  {
    collection: "orientation_sessions",
    timestamps: true,
  },
);

orientationSessionSchema.index({ slotId: 1 }, { unique: true });
orientationSessionSchema.index(
  { "bookings.userId": 1 },
  { unique: true, sparse: true },
);

export const OrientationSessionModel =
  (models.OrientationSession as Model<OrientationSession> | undefined) ??
  model<OrientationSession>("OrientationSession", orientationSessionSchema);
