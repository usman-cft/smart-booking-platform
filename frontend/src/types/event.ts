export type Event = {
  id: number;
  name: string;
  spotsLeft: number;
  description: string;
  startsAt: string | null; // ISO date text; old events have none
  place: string | null;
  organizerId: number;
};

// What GET /events/mine returns.
export type MyEvents = {
  created: Event[];
  joined: Event[];
};

// What the create-event form sends.
export type NewEventInput = {
  name: string;
  spotsLeft: number;
  description: string;
  startsAt: string;
  place: string;
};

// How an event looks for the person who is logged in.
export type EventStatus = "open" | "joined" | "full" | "mine";
