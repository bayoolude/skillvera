import { Router } from "express";
import { requireAuthSession } from "../auth/auth.middleware.js";
import {
  createOrientationBooking,
  getOrientationSlots,
} from "./orientation.controller.js";

export const orientationRoutes = Router();

orientationRoutes.get(
  "/orientation/slots",
  requireAuthSession,
  getOrientationSlots,
);
orientationRoutes.post(
  "/orientation/bookings",
  requireAuthSession,
  createOrientationBooking,
);
