"use client";

import { useEvents } from "@/context/events-context";
import "@/styles/calendar.css";
import {
  DateSelectArg,
  DayCellContentArg,
  DayHeaderContentArg,
  EventChangeArg,
  EventClickArg,
  EventContentArg,
} from "@fullcalendar/core/index.js";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import multiMonthPlugin from "@fullcalendar/multimonth";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";

import { memo, useCallback, useRef, useState } from "react";
import CalendarNav from "./calendar-nav";
import { CalendarEvent, earliestTime, latestTime } from "@/utils/data";
import { getDateFromMinutes } from "@/lib/utils";
import { Card } from "./ui/card";
import { EventEditForm } from "./event-edit-form";
import { EventView } from "./event-view";

type EventItemProps = {
  info: EventContentArg;
};

type DayHeaderProps = {
  info: DayHeaderContentArg;
};

type DayRenderProps = {
  info: DayCellContentArg;
};

// rerender-memo: Extract sub-components outside parent and wrap with React.memo
const EventItem = memo(function EventItem({ info }: EventItemProps) {
  const { event } = info;
  const [left, right] = info.timeText.split(" - ");

  return (
    <div className="overflow-hidden w-full">
      {info.view.type === "dayGridMonth" ? (
        <div
          style={{ backgroundColor: info.backgroundColor }}
          className="flex flex-col rounded-md w-full px-2 py-1 line-clamp-1 text-[0.5rem] sm:text-[0.6rem] md:text-xs"
        >
          <p className="typo-body font-medium text-gray-950 line-clamp-1 w-11/12">
            {event.title}
          </p>
          <p className="typo-mono text-gray-800">{left}</p>
          <p className="typo-mono text-gray-800">{right}</p>
        </div>
      ) : (
        <div className="flex flex-col space-y-0 text-[0.5rem] sm:text-[0.6rem] md:text-xs">
          <p className="typo-body font-medium w-full text-gray-950 line-clamp-1">
            {event.title}
          </p>
          <p className="typo-mono text-gray-800 line-clamp-1">{`${left} - ${right}`}</p>
        </div>
      )}
    </div>
  );
});

const DayHeader = memo(function DayHeader({ info }: DayHeaderProps) {
  const [weekday] = info.text.split(" ");

  return (
    <div className="flex items-center h-full overflow-hidden">
      {info.view.type === "timeGridDay" ? (
        <div className="flex flex-col rounded-sm">
          <p>
            {info.date.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
      ) : info.view.type === "timeGridWeek" ? (
        <div className="flex flex-col space-y-0.5 rounded-sm items-center w-full text-xs sm:text-sm md:text-md">
          <p className="flex typo-label">{weekday}</p>
          {info.isToday ? (
            <div className="flex bg-primary h-6 w-6 rounded-full items-center justify-center text-xs sm:text-sm md:text-md">
              <p className="typo-mono font-light text-primary-foreground">
                {info.date.getDate()}
              </p>
            </div>
          ) : (
            <div className="h-6 w-6 rounded-full items-center justify-center">
              <p className="typo-mono font-light">{info.date.getDate()}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col rounded-sm">
          <p>{weekday}</p>
        </div>
      )}
    </div>
  );
});

const DayRender = memo(function DayRender({ info }: DayRenderProps) {
  const showTodayHighlight = info.view.type === "dayGridMonth" && info.isToday;
  return (
    <div className="flex">
      <div className={`flex h-7 w-7 rounded-full items-center justify-center text-sm typo-mono ${showTodayHighlight ? "bg-primary text-primary-foreground" : ""}`}>
        {info.dayNumberText}
      </div>
    </div>
  );
});

// rerender-derived-state: Hoist time strings outside component — they never change
const calendarEarliestTime = `${getDateFromMinutes(earliestTime).getHours().toString().padStart(2, "0")}:${getDateFromMinutes(earliestTime).getMinutes().toString().padStart(2, "0")}`;
const calendarLatestTime = `${getDateFromMinutes(latestTime).getHours().toString().padStart(2, "0")}:${getDateFromMinutes(latestTime).getMinutes().toString().padStart(2, "0")}`;

export default function Calendar() {
  const { events, setEventAddOpen, setEventEditOpen, setEventViewOpen } =
    useEvents();

  const calendarRef = useRef<FullCalendar | null>(null);
  const [viewedDate, setViewedDate] = useState(new Date());
  const [selectedStart, setSelectedStart] = useState(new Date());
  const [selectedEnd, setSelectedEnd] = useState(new Date());
  const [selectedOldEvent, setSelectedOldEvent] = useState<
    CalendarEvent | undefined
  >();
  const [selectedEvent, setSelectedEvent] = useState<
    CalendarEvent | undefined
  >();
  const [isDrag, setIsDrag] = useState(false);

  const handleEventClick = useCallback((info: EventClickArg) => {
    const event: CalendarEvent = {
      id: info.event.id,
      title: info.event.title,
      description: info.event.extendedProps.description,
      backgroundColor: info.event.backgroundColor,
      start: info.event.start!,
      end: info.event.end!,
    };

    setIsDrag(false);
    setSelectedOldEvent(event);
    setSelectedEvent(event);
    setEventViewOpen(true);
  }, [setEventViewOpen]);

  const handleEventChange = useCallback((info: EventChangeArg) => {
    const event: CalendarEvent = {
      id: info.event.id,
      title: info.event.title,
      description: info.event.extendedProps.description,
      backgroundColor: info.event.backgroundColor,
      start: info.event.start!,
      end: info.event.end!,
    };

    const oldEvent: CalendarEvent = {
      id: info.oldEvent.id,
      title: info.oldEvent.title,
      description: info.oldEvent.extendedProps.description,
      backgroundColor: info.oldEvent.backgroundColor,
      start: info.oldEvent.start!,
      end: info.oldEvent.end!,
    };

    setIsDrag(true);
    setSelectedOldEvent(oldEvent);
    setSelectedEvent(event);
    setEventEditOpen(true);
  }, [setEventEditOpen]);

  const handleDateSelect = useCallback((info: DateSelectArg) => {
    setSelectedStart(info.start);
    setSelectedEnd(info.end);
  }, []);

  const handleDateClick = useCallback(() => setEventAddOpen(true), [setEventAddOpen]);
  const handleDatesSet = useCallback((dates: { view: { currentStart: Date } }) => setViewedDate(dates.view.currentStart), []);

  return (
    <div className="space-y-5">
      <CalendarNav
        calendarRef={calendarRef}
        start={selectedStart}
        end={selectedEnd}
        viewedDate={viewedDate}
      />

      <Card className="p-3">
        <FullCalendar
          ref={calendarRef}
          timeZone="local"
          plugins={[
            dayGridPlugin,
            timeGridPlugin,
            multiMonthPlugin,
            interactionPlugin,
            listPlugin,
          ]}
          initialView="timeGridWeek"
          headerToolbar={false}
          slotMinTime={calendarEarliestTime}
          slotMaxTime={calendarLatestTime}
          allDaySlot={false}
          firstDay={1}
          height={"32vh"}
          displayEventEnd={true}
          windowResizeDelay={0}
          events={events}
          slotLabelFormat={{
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }}
          eventTimeFormat={{
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }}
          eventBorderColor={"black"}
          contentHeight={"auto"}
          expandRows={true}
          dayCellContent={(dayInfo) => <DayRender info={dayInfo} />}
          eventContent={(eventInfo) => <EventItem info={eventInfo} />}
          dayHeaderContent={(headerInfo) => <DayHeader info={headerInfo} />}
          eventClick={handleEventClick}
          eventChange={handleEventChange}
          select={handleDateSelect}
          datesSet={handleDatesSet}
          dateClick={handleDateClick}
          nowIndicator
          editable
          selectable
        />
      </Card>
      <EventEditForm
        oldEvent={selectedOldEvent}
        event={selectedEvent}
        isDrag={isDrag}
        displayButton={false}
      />
      <EventView event={selectedEvent} />
    </div>
  );
}
