import type { Event, MyEvents, NewEventInput } from "../types/event";
import { apiDelete, apiGet, apiPost } from "./client";

export function getEvents() {
  return apiGet<Event[]>("/events");
}

export function getMyEvents(token: string) {
  return apiGet<MyEvents>("/events/mine", token);
}

export function createEvent(input: NewEventInput, token: string) {
  return apiPost<Event>("/events", input, token);
}

export function joinEvent(eventId: number, token: string) {
  return apiPost<{ message: string }>(`/events/${eventId}/join`, undefined, token);
}

export function leaveEvent(eventId: number, token: string) {
  return apiDelete<{ message: string }>(`/events/${eventId}/join`, token);
}
