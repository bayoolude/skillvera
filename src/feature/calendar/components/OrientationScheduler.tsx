import {
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  Mail,
  RefreshCw,
  UsersRound,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { ApiError } from "../../../shared/utils/fetchData";
import {
  bookOrientation,
  fetchOrientationSlots,
  type OrientationSlot,
} from "../orientation-api";

interface OrientationSchedulerProps {
  learnerName: string;
  learnerEmail: string;
  initialSlots?: OrientationSlot[];
}

type InvitationState = "queued" | "existing" | "needs-retry";

function dateFromSlot(slot: OrientationSlot) {
  const [year, month, day] = slot.date.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function datesMatch(first: Date, second: Date) {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

function getBookingError(error: unknown) {
  if (error instanceof ApiError) {
    if (error.code === "SLOT_FULL") {
      return "That group just filled up. Choose another available date.";
    }
    if (error.code === "ALREADY_BOOKED") {
      return "You already have an orientation reservation.";
    }
    return error.message;
  }

  return "We could not reserve your place. Please try again.";
}

export function OrientationScheduler({
  learnerName,
  learnerEmail,
  initialSlots,
}: OrientationSchedulerProps) {
  const [slots, setSlots] = useState<OrientationSlot[]>(initialSlots ?? []);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(
    initialSlots?.find((slot) => slot.isBookedByCurrentUser)?.id ?? null,
  );
  const [confirmedSlot, setConfirmedSlot] = useState<OrientationSlot | null>(
    initialSlots?.find((slot) => slot.isBookedByCurrentUser) ?? null,
  );
  const [whatsAppNumber, setWhatsAppNumber] = useState("");
  const [isLoading, setIsLoading] = useState(!initialSlots);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [invitationState, setInvitationState] =
    useState<InvitationState | null>(
      initialSlots?.some((slot) => slot.isBookedByCurrentUser)
        ? "existing"
        : null,
    );
  const [reloadKey, setReloadKey] = useState(0);
  const selectedSlot = slots.find((slot) => slot.id === selectedSlotId);
  const existingBooking = slots.find((slot) => slot.isBookedByCurrentUser);

  useEffect(() => {
    if (initialSlots) return;

    let isCurrent = true;
    setIsLoading(true);
    setLoadError(null);

    void fetchOrientationSlots()
      .then(({ slots: loadedSlots }) => {
        if (!isCurrent) return;
        const bookedSlot = loadedSlots.find(
          (slot) => slot.isBookedByCurrentUser,
        );
        setSlots(loadedSlots);
        setSelectedSlotId(bookedSlot?.id ?? null);
        setConfirmedSlot(bookedSlot ?? null);
        setInvitationState(bookedSlot ? "existing" : null);
      })
      .catch((error: unknown) => {
        if (!isCurrent) return;
        setLoadError(
          error instanceof Error
            ? error.message
            : "We could not load the available sessions.",
        );
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [initialSlots, reloadKey]);

  function selectSlot(slotId: string) {
    if (existingBooking && existingBooking.id !== slotId) return;
    setSelectedSlotId(slotId);
    setConfirmedSlot(existingBooking ?? null);
    setBookingError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedSlot || existingBooking || isSubmitting) return;

    setBookingError(null);
    setIsSubmitting(true);

    try {
      const result = await bookOrientation({
        slotId: selectedSlot.id,
        whatsAppNumber: whatsAppNumber.trim() || undefined,
      });
      setSlots((currentSlots) =>
        currentSlots.map((slot) =>
          slot.id === result.booking.id
            ? result.booking
            : { ...slot, isBookedByCurrentUser: false },
        ),
      );
      setSelectedSlotId(result.booking.id);
      setConfirmedSlot(result.booking);
      setInvitationState(
        result.invitationQueued
          ? "queued"
          : result.created
            ? "needs-retry"
            : "existing",
      );
    } catch (error) {
      setBookingError(getBookingError(error));
      if (error instanceof ApiError && error.code === "ALREADY_BOOKED") {
        setReloadKey((current) => current + 1);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="orientation-scheduler-state" role="status">
        <LoaderCircle className="spin" size={22} /> Loading orientation sessions
      </div>
    );
  }

  if (loadError || slots.length === 0) {
    return (
      <div className="orientation-scheduler-state orientation-scheduler-error">
        <p>{loadError || "No orientation sessions are available yet."}</p>
        <button type="button" onClick={() => setReloadKey((value) => value + 1)}>
          <RefreshCw size={17} /> Try again
        </button>
      </div>
    );
  }

  return (
    <div className="orientation-scheduler">
      <div className="orientation-calendar-panel">
        <div className="orientation-tool-heading">
          <span className="section-label">September 2026</span>
          <h2>Available group dates</h2>
          <p>Choose one of the highlighted Saturdays.</p>
        </div>

        <Calendar
          calendarType="iso8601"
          defaultActiveStartDate={dateFromSlot(slots[0])}
          locale="en-GB"
          minDate={dateFromSlot(slots[0])}
          maxDate={dateFromSlot(slots[slots.length - 1])}
          minDetail="month"
          maxDetail="month"
          next2Label={null}
          prev2Label={null}
          nextLabel={null}
          prevLabel={null}
          showNeighboringMonth={false}
          value={selectedSlot ? dateFromSlot(selectedSlot) : null}
          onClickDay={(date) => {
            const slot = slots.find((item) =>
              datesMatch(dateFromSlot(item), date),
            );
            if (slot && slot.placesLeft > 0) selectSlot(slot.id);
          }}
          tileClassName={({ date, view }) =>
            view === "month" &&
            slots.some(
              (slot) =>
                slot.placesLeft > 0 && datesMatch(dateFromSlot(slot), date),
            )
              ? "orientation-date-available"
              : undefined
          }
          tileContent={({ date, view }) =>
            view === "month" &&
            slots.some(
              (slot) =>
                slot.placesLeft > 0 && datesMatch(dateFromSlot(slot), date),
            ) ? (
              <span className="orientation-date-dot" aria-hidden="true" />
            ) : null
          }
          tileDisabled={({ date, view }) =>
            view === "month" &&
            !slots.some(
              (slot) =>
                slot.placesLeft > 0 && datesMatch(dateFromSlot(slot), date),
            )
          }
        />

        <div className="orientation-calendar-note">
          <span aria-hidden="true" /> Available group session
        </div>
      </div>

      <form className="orientation-booking-panel" onSubmit={handleSubmit}>
        <div className="orientation-tool-heading">
          <span className="section-label">Reserve a place</span>
          <h2>Choose your session</h2>
          <p>Each live orientation lasts 60 minutes and holds 15 learners.</p>
        </div>

        <fieldset className="orientation-slot-list">
          <legend>Select an orientation date</legend>
          {slots.map((slot) => {
            const isSelected = slot.id === selectedSlotId;
            const isUnavailable =
              slot.placesLeft === 0 ||
              Boolean(existingBooking && existingBooking.id !== slot.id);

            return (
              <label
                className={`orientation-slot-option${
                  isSelected ? " orientation-slot-option-selected" : ""
                }${isUnavailable ? " orientation-slot-option-disabled" : ""}`}
                key={slot.id}
              >
                <input
                  type="radio"
                  name="orientation-slot"
                  value={slot.id}
                  aria-label={`${slot.fullDate}, ${slot.time}, ${slot.placesLeft} places left`}
                  checked={isSelected}
                  disabled={isUnavailable}
                  onChange={() => selectSlot(slot.id)}
                />
                <span className="orientation-slot-date" aria-hidden="true">
                  <small>{slot.month}</small>
                  <strong>{slot.dayNumber}</strong>
                </span>
                <span className="orientation-slot-details">
                  <strong>{slot.day}</strong>
                  <span>
                    <Clock3 size={15} /> {slot.time}
                  </span>
                </span>
                <span className="orientation-slot-capacity">
                  <UsersRound size={15} />
                  {slot.placesLeft > 0 ? `${slot.placesLeft} left` : "Full"}
                </span>
              </label>
            );
          })}
        </fieldset>

        <div className="orientation-booking-fields">
          <label>
            <span>Name</span>
            <input type="text" value={learnerName} readOnly />
          </label>
          <label>
            <span>Email for the invitation</span>
            <input type="email" value={learnerEmail} readOnly />
          </label>
          <label>
            <span>WhatsApp number (optional)</span>
            <input
              type="tel"
              value={whatsAppNumber}
              onChange={(event) => setWhatsAppNumber(event.target.value)}
              placeholder="e.g. +234 800 000 0000"
              autoComplete="tel"
              disabled={Boolean(existingBooking)}
            />
          </label>
        </div>

        {bookingError && (
          <div className="orientation-booking-error" role="alert">
            {bookingError}
          </div>
        )}

        <button
          className={`orientation-booking-submit${
            confirmedSlot ? " orientation-booking-submit-confirmed" : ""
          }`}
          type="submit"
          disabled={!selectedSlot || Boolean(existingBooking) || isSubmitting}
        >
          {isSubmitting ? (
            <LoaderCircle className="spin" size={18} />
          ) : confirmedSlot ? (
            <CheckCircle2 size={18} />
          ) : (
            <CalendarCheck2 size={18} />
          )}
          {isSubmitting
            ? "Reserving..."
            : confirmedSlot
              ? "Place reserved"
              : "Reserve my place"}
        </button>

        {confirmedSlot && (
          <div className="orientation-booking-confirmation" role="status">
            <CheckCircle2 size={20} />
            <div>
              <strong>Your group session is booked</strong>
              <p>
                {confirmedSlot.fullDate} at {confirmedSlot.time}.
              </p>
              <span>
                <Mail size={15} />
                {invitationState === "queued"
                  ? "Google Meet invitation queued for email"
                  : invitationState === "needs-retry"
                    ? "Place saved; invitation email needs another attempt"
                    : "Invitation sent when this place was reserved"}
              </span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
