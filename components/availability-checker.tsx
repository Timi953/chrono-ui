"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import { DateTime, Duration, Interval } from "luxon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { ScrollArea } from "./ui/scroll-area";
import { Card } from "./ui/card";
import { useEvents } from "@/context/events-context";
import { earliestTime, latestTime } from "@/utils/data";
import { getDateFromMinutes } from "@/lib/utils";
import { AvailabilityCheckerEventAddForm } from "./availability-checker-event-add-form";
import { TimePicker } from "./ui/time-picker/time-picker";

// rerender-derived-state: Hoist constants outside component — these never change
const earliestDate = getDateFromMinutes(earliestTime);
const latestDate = getDateFromMinutes(latestTime);
const earliestHour = earliestDate.getHours();
const earliestMin = earliestDate.getMinutes();
const latestHour = latestDate.getHours();
const latestMin = latestDate.getMinutes();

export default function AvailabilityChecker() {
  const { events, setAvailabilityCheckerEventAddOpen } = useEvents();

  // rerender-lazy-state-init: Use initializer function for expensive default
  const [disabledBefore] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d;
  });

  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [availableSlots, setAvailableSlots] = useState<Date[]>([]);
  const [loading, setLoading] = useState(true);
  const [sessionLength, setSessionLength] = useState(60);

  const [selectedStartTime, setSelectedStartTime] = React.useState<
    Date | undefined
  >(() => getDateFromMinutes(earliestTime));

  const [selectedLastTime, setSelectedLastTime] = React.useState<
    Date | undefined
  >(() => getDateFromMinutes(latestTime));

  const [selectedSlotStart, setSelectedSlotStart] = useState<Date>(() => {
    const d = new Date();
    d.setHours(earliestHour, earliestMin, 0, 0);
    return d;
  });

  const [selectedSlotEnd, setSelectedSlotEnd] = useState<Date>(() => {
    const d = new Date();
    d.setHours(earliestHour, earliestMin, 0, 0);
    return new Date(d.getTime() + sessionLength * 60000);
  });

  // rerender-functional-setstate: Use useCallback for stable handler identity
  const handleSlotClick = useCallback((slot: Date) => {
    setSelectedSlotStart(slot);
    setSelectedSlotEnd(
      new Date(slot.getTime() + sessionLength * 60000)
    );
    setAvailabilityCheckerEventAddOpen(true);
  }, [sessionLength, setAvailabilityCheckerEventAddOpen]);

  const minSlotDuration = useMemo(
    () => Duration.fromObject({ minutes: sessionLength }),
    [sessionLength]
  );

  // rerender-dependencies: Use primitive deps for start/end time hours/minutes
  const startHours = selectedStartTime?.getHours() ?? earliestHour;
  const startMinutes = selectedStartTime?.getMinutes() ?? 0;
  const endHours = selectedLastTime?.getHours() ?? latestHour;
  const endMinutes = selectedLastTime?.getMinutes() ?? 0;

  // rerender-derived-state: Compute available slots with useMemo instead of useEffect+setState
  const computedSlots = useMemo(() => {
    if (!date) return [];

    const available: Date[] = [];
    const clampedStartHour = startHours < earliestHour ? earliestHour : startHours;
    const clampedEndHour = endHours > latestHour ? latestHour : endHours;

    let newStart = DateTime.fromJSDate(date).set({
      hour: clampedStartHour,
      minute: startMinutes,
      second: 0,
      millisecond: 0,
    });

    const newEnd = DateTime.fromJSDate(date).set({
      hour: clampedEndHour,
      minute: endMinutes - sessionLength,
      second: 59,
      millisecond: 59,
    });

    while (newStart < newEnd) {
      const currentSlotEnd = newStart.plus(minSlotDuration);
      const fromU = newStart.set({ millisecond: 0 });
      const toU = currentSlotEnd.set({ millisecond: 0 });

      // js-early-exit: Inline slot availability check to avoid function call overhead per slot
      let isAvailable = true;
      for (const event of events) {
        const eventStart = DateTime.fromJSDate(new Date(event.start)).set({ millisecond: 0 });
        const eventEnd = DateTime.fromJSDate(new Date(event.end)).set({ millisecond: 0 });
        if (fromU < eventEnd && toU > eventStart) {
          isAvailable = false;
          break;
        }
      }

      if (isAvailable) {
        available.push(newStart.toJSDate());
      }

      newStart = newStart.plus({ minutes: 15 });
    }

    return available;
  }, [events, date, minSlotDuration, startHours, startMinutes, endHours, endMinutes, sessionLength]);

  useEffect(() => {
    setAvailableSlots(computedSlots);
    setLoading(false);
  }, [computedSlots]);

  // bundle-defer-third-party: Replace external script with CSS spinner
  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
      </div>
    );
  }

  return (
    <div className="mx-2 md:mx-5">
      <div className="flex flex-wrap justify-center space-x-2 text-xs md:text-md lg:text-base">
        <div className="flex flex-col items-center p-1">
          <span className="typo-label text-[0.65rem] mb-1">Session Length</span>
          <Select
            onValueChange={(value) => setSessionLength(parseInt(value, 10))}
            defaultValue={String(sessionLength)}
          >
            <SelectTrigger id="sessionLength">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent position="popper">
              <SelectItem value="45">45</SelectItem>
              <SelectItem value="60">1:00</SelectItem>
              <SelectItem value="75">1:15</SelectItem>
              <SelectItem value="90">1:30</SelectItem>
              <SelectItem value="105">1:45</SelectItem>
              <SelectItem value="120">2:00</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col items-center p-1">
          <span className="typo-label text-[0.65rem] mb-1">Earliest Time</span>
          <TimePicker
            date={selectedStartTime}
            setDate={setSelectedStartTime}
            defaultPeriod="AM"
          />
        </div>
        <div className="flex flex-col items-center p-1">
          <span className="typo-label text-[0.65rem] mb-1">Latest Time</span>
          <TimePicker
            date={selectedLastTime}
            setDate={setSelectedLastTime}
            defaultPeriod="PM"
          />
        </div>
      </div>

      <Card className="mt-4">
        <div className="flex flex-wrap justify-center mx-3 sm:flex-row">
          <div className="flex flex-col w-full py-3 sm:w-1/2 justify-center items-center">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(date) => date <= disabledBefore}
              className="rounded-md border shadow-md"
            />
          </div>

          <div className="flex flex-col w-full py-3 sm:w-1/2 mt-4 mb-2 sm:mt-0">
            <ScrollArea className="flex h-96 px-4">
              {availableSlots.map((slot, index) => (
                <Card
                  key={index}
                  onClick={() => handleSlotClick(slot)}
                  className="flex py-2 px-4 my-2 mx-auto w-11/12 bg-secondary hover:bg-secondary/40 cursor-pointer hover:scale-[1.03] transition-all shadow-sm typo-mono"
                >
                  {slot.toLocaleString("en-US", {
                    hour: "numeric",
                    minute: "numeric",
                  })}
                </Card>
              ))}
            </ScrollArea>
          </div>
        </div>
      </Card>
      <AvailabilityCheckerEventAddForm
        start={selectedSlotStart}
        end={selectedSlotEnd}
      />
    </div>
  );
}
