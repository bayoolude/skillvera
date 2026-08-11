import {
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  Mail,
  UsersRound,
} from "lucide-react";
import { FormEvent, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { orientationSlots } from "../orientationSlots";

interface OrientationSchedulerProps {
  learnerName: string;
  learnerEmail: string;
}

function datesMatch(first: Date, second: Date) {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

export function OrientationScheduler({
  learnerName,
  learnerEmail,
}: OrientationSchedulerProps) {
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [whatsAppNumber, setWhatsAppNumber] = useState("");
  const [confirmedSlotId, setConfirmedSlotId] = useState<string | null>(null);
  const selectedSlot = orientationSlots.find(
    (slot) => slot.id === selectedSlotId,
  );
  const confirmedSlot = orientationSlots.find(
    (slot) => slot.id === confirmedSlotId,
  );

  function selectSlot(slotId: string) {
    setSelectedSlotId(slotId);
    setConfirmedSlotId(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedSlot) return;

    setConfirmedSlotId(selectedSlot.id);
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
          defaultActiveStartDate={new Date(2026, 8, 1)}
          locale="en-GB"
          minDate={orientationSlots[0].date}
          maxDate={orientationSlots[orientationSlots.length - 1].date}
          minDetail="month"
          maxDetail="month"
          next2Label={null}
          prev2Label={null}
          nextLabel={null}
          prevLabel={null}
          showNeighboringMonth={false}
          value={selectedSlot?.date ?? null}
          onClickDay={(date) => {
            const slot = orientationSlots.find((item) =>
              datesMatch(item.date, date),
            );
            if (slot) selectSlot(slot.id);
          }}
          tileClassName={({ date, view }) =>
            view === "month" &&
            orientationSlots.some((slot) => datesMatch(slot.date, date))
              ? "orientation-date-available"
              : undefined
          }
          tileContent={({ date, view }) =>
            view === "month" &&
            orientationSlots.some((slot) => datesMatch(slot.date, date)) ? (
              <span className="orientation-date-dot" aria-hidden="true" />
            ) : null
          }
          tileDisabled={({ date, view }) =>
            view === "month" &&
            !orientationSlots.some((slot) => datesMatch(slot.date, date))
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
          {orientationSlots.map((slot) => {
            const placesLeft = slot.capacity - slot.reserved;
            const isSelected = slot.id === selectedSlotId;

            return (
              <label
                className={`orientation-slot-option${
                  isSelected ? " orientation-slot-option-selected" : ""
                }`}
                key={slot.id}
              >
                <input
                  type="radio"
                  name="orientation-slot"
                  value={slot.id}
                  aria-label={`${slot.fullDate}, ${slot.time}, ${placesLeft} places left`}
                  checked={isSelected}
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
                  <UsersRound size={15} /> {placesLeft} left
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
            />
          </label>
        </div>

        <button
          className="orientation-booking-submit"
          type="submit"
          disabled={!selectedSlot}
        >
          <CalendarCheck2 size={18} /> Reserve my place
        </button>

        {confirmedSlot && (
          <div className="orientation-booking-confirmation" role="status">
            <CheckCircle2 size={20} />
            <div>
              <strong>Session selected</strong>
              <p>
                {confirmedSlot.fullDate} at {confirmedSlot.time}. This preview
                does not send an invitation yet.
              </p>
              <span>
                <Mail size={15} /> Invitation email comes in the next step
              </span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
