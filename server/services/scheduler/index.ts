import { CalendarScheduleManager } from "./calendar-schedule.manager.js";

export const calendarScheduleManager = new CalendarScheduleManager({
  productId: "-//Skillvera//Scheduler//EN",
  uidDomain: "skillvera.io",
});

export {
  CalendarScheduleManager,
  type CalendarAttachment,
  type CalendarAttachmentSchedule,
  type CalendarEventStatus,
  type CalendarMethod,
  type CalendarSchedule,
  type CalendarScheduleEntry,
  type CalendarScheduleManagerOptions,
} from "./calendar-schedule.manager.js";
