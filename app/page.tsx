import AvailabilityChecker from "@/components/availability-checker";
import Calendar from "@/components/calendar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EventsProvider } from "@/context/events-context";

export default function Home() {
  return (
    <EventsProvider>
      <div className="py-4">
        <Tabs
          defaultValue="calendar"
          className="flex flex-col w-full items-center"
        >
          <TabsList className="flex justify-center mb-2">
            <TabsTrigger value="calendar" className="typo-label text-[0.8rem]">Calendar</TabsTrigger>
            <TabsTrigger value="schedulingAssistant" className="typo-label text-[0.8rem]">
              Scheduling Assistant
            </TabsTrigger>
          </TabsList>
          <TabsContent value="calendar" className="w-full px-5 space-y-5">
            <div className="space-y-1">
              <h2 className="typo-display text-[2rem] leading-[1.1] md:text-[2.5rem]">
                Calendar
              </h2>
              <p className="typo-body text-xs md:text-sm text-muted-foreground leading-relaxed">
                A flexible calendar component with drag and drop capabilities
                built using FullCalendar and shadcn/ui.
              </p>
            </div>

            <Separator />
            <Calendar />
          </TabsContent>
          <TabsContent
            value="schedulingAssistant"
            className="w-full px-5 space-y-5"
          >
            <div className="space-y-1">
              <h2 className="typo-display text-[2rem] leading-[1.1] md:text-[2.5rem]">
                Scheduling Assistant
              </h2>
              <p className="typo-body text-xs md:text-sm text-muted-foreground leading-relaxed">
                A scheduling assistant built to analyze a user&apos;s schedule
                and automatically show open spots.
              </p>
            </div>
            <Separator />
            <AvailabilityChecker />
          </TabsContent>
        </Tabs>
      </div>
    </EventsProvider>
  );
}
