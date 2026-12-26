import { useCallback, useEffect, useState } from "react";
import { ApiError } from "../api/client";
import * as eventsApi from "../api/events";
import type { Event, EventStatus, MyEvents } from "../types/event";
import { useAuth } from "./useAuth";

// Loads all events and "my events", and gives join / leave actions.
// Pages only show the data; the work happens here.
export function useEventsData() {
  const { token, user, logout } = useAuth();

  const [events, setEvents] = useState<Event[]>([]);
  const [mine, setMine] = useState<MyEvents>({ created: [], joined: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  // A 401 means the login ran out: log the person out and let the guard redirect.
  const handleError = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.status === 401) {
        logout();
        return;
      }
      setError(err instanceof Error ? err.message : "Something went wrong");
    },
    [logout],
  );

  const load = useCallback(async () => {
    if (!token) return;
    try {
      const [allEvents, myEvents] = await Promise.all([
        eventsApi.getEvents(),
        eventsApi.getMyEvents(token),
      ]);
      setEvents(allEvents);
      setMine(myEvents);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  }, [token, handleError]);

  useEffect(() => {
    load();
  }, [load]);

  // Runs a join/leave request, then reloads so the cards show the new state.
  async function runAction(eventId: number, action: () => Promise<unknown>) {
    setBusyId(eventId);
    setError("");
    try {
      await action();
    } catch (err) {
      handleError(err);
    }
    await load();
    setBusyId(null);
  }

  function join(eventId: number) {
    return runAction(eventId, () => eventsApi.joinEvent(eventId, token!));
  }

  function leave(eventId: number) {
    return runAction(eventId, () => eventsApi.leaveEvent(eventId, token!));
  }

  // How an event looks for the logged-in person.
  function statusOf(event: Event): EventStatus {
    if (event.organizerId === user?.id) return "mine";
    if (mine.joined.some((joined) => joined.id === event.id)) return "joined";
    if (event.spotsLeft < 1) return "full";
    return "open";
  }

  return { events, mine, loading, error, busyId, join, leave, statusOf };
}
