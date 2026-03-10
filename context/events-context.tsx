"use client";
import { CalendarEvent, initialEvents } from "@/utils/data";
import React, { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react";

interface Event {
  id: string;
  title: string;
  description: string;
  start: Date;
  end: Date;
  color: string;
}

interface EventsContextType {
  events: CalendarEvent[];
  addEvent: (event: Event) => void;
  deleteEvent: (id: string) => void;
  eventViewOpen: boolean;
  setEventViewOpen: (value: boolean) => void;
  eventAddOpen: boolean;
  setEventAddOpen: (value: boolean) => void;
  eventEditOpen: boolean;
  setEventEditOpen: (value: boolean) => void;
  eventDeleteOpen: boolean;
  setEventDeleteOpen: (value: boolean) => void;
  availabilityCheckerEventAddOpen: boolean;
  setAvailabilityCheckerEventAddOpen: (value: boolean) => void;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export const useEvents = () => {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error("useEvents must be used within an EventsProvider");
  }
  return context;
};

export const EventsProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [events, setEvents] = useState<CalendarEvent[]>(
    initialEvents.map((event) => ({
      ...event,
      id: String(event.id),
      color: event.backgroundColor,
    }))
  );
  const [eventViewOpen, setEventViewOpen] = useState(false);
  const [eventAddOpen, setEventAddOpen] = useState(false);
  const [eventEditOpen, setEventEditOpen] = useState(false);
  const [eventDeleteOpen, setEventDeleteOpen] = useState(false);
  const [availabilityCheckerEventAddOpen, setAvailabilityCheckerEventAddOpen] =
    useState(false);

  // rerender-functional-setstate: Stable callbacks via useCallback
  const addEvent = useCallback((event: CalendarEvent) => {
    setEvents((prevEvents) => [...prevEvents, event]);
  }, []);

  // js-set-map-lookups: Use string comparison consistently (no Number() conversion)
  const deleteEvent = useCallback((id: string) => {
    setEvents((prevEvents) =>
      prevEvents.filter((event) => String(event.id) !== String(id))
    );
  }, []);

  // rerender-memo-with-default-value: Stabilize context value
  const value = useMemo(() => ({
    events,
    addEvent,
    deleteEvent,
    eventViewOpen,
    setEventViewOpen,
    eventAddOpen,
    setEventAddOpen,
    eventEditOpen,
    setEventEditOpen,
    eventDeleteOpen,
    setEventDeleteOpen,
    availabilityCheckerEventAddOpen,
    setAvailabilityCheckerEventAddOpen,
  }), [events, addEvent, deleteEvent, eventViewOpen, eventAddOpen, eventEditOpen, eventDeleteOpen, availabilityCheckerEventAddOpen]);

  return (
    <EventsContext.Provider value={value}>
      {children}
    </EventsContext.Provider>
  );
};
