"use client";

import { ChangeEvent, Dispatch, SetStateAction } from "react";
import { calendarRef } from "./data";

export function generateDaysInMonth(daysInMonth: number) {
  const daysArray = [];

  for (let day = 1; day <= daysInMonth; day++) {
    daysArray.push({
      value: String(day),
      label: String(day),
    });
  }

  return daysArray;
}

// js-early-exit: Guard against null calendarRef before accessing API
export function goPrev(calendarRef: calendarRef) {
  if (!calendarRef.current) return;
  calendarRef.current.getApi().prev();
}

export function goNext(calendarRef: calendarRef) {
  if (!calendarRef.current) return;
  calendarRef.current.getApi().next();
}

export function goToday(calendarRef: calendarRef) {
  if (!calendarRef.current) return;
  calendarRef.current.getApi().today();
}

export function handleDayChange(
  calendarRef: calendarRef,
  currentDate: Date,
  day: string
) {
  if (!calendarRef.current) return;
  const newDate = currentDate.setDate(Number(day));
  calendarRef.current.getApi().gotoDate(newDate);
}

export function handleMonthChange(
  calendarRef: calendarRef,
  currentDate: Date,
  month: string
) {
  if (!calendarRef.current) return;
  const newDate = new Date(currentDate);
  newDate.setMonth(Number(month) - 1);
  calendarRef.current.getApi().gotoDate(newDate);
}

export function handleYearChange(
  calendarRef: calendarRef,
  currentDate: Date,
  e: ChangeEvent<HTMLInputElement>
) {
  if (!calendarRef.current) return;
  const year = Number(e.target.value);
  if (isNaN(year)) return;
  const newDate = currentDate.setFullYear(year);
  calendarRef.current.getApi().gotoDate(newDate);
}

export function setView(
  calendarRef: calendarRef,
  viewName: string,
  setCurrentView: Dispatch<SetStateAction<string>>
) {
  const calendarApi = calendarRef.current!.getApi();
  setCurrentView(viewName);
  calendarApi.changeView(viewName);
}
