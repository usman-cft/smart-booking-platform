import type { Event, EventStatus } from "../types/event";

type EventCardProps = {
  event: Event;
  status: EventStatus; // decides which button or label is shown
  busy?: boolean; // true while a join/leave request is running
  onJoin?: () => void;
  onLeave?: () => void;
};

// Turns the stored date text into something like "Wed 30 Dec, 18:00".
function formatDate(isoDate: string) {
  return new Date(isoDate).toLocaleString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// One event as a glass card: name, details, spots left, and an action.
export default function EventCard({
  event,
  status,
  busy = false,
  onJoin,
  onLeave,
}: EventCardProps) {
  return (
    <article className="flex min-w-0 flex-col break-words justify-between rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 shadow-xl shadow-black/30 backdrop-blur-xl transition hover:border-white/20">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h2 className="min-w-0 font-display text-3xl uppercase leading-tight">
            {event.name}
          </h2>
          {status === "mine" && (
            <span className="shrink-0 rounded-full bg-royal px-3 py-1 text-xs font-medium">
              Your event
            </span>
          )}
        </div>
        {(event.startsAt || event.place) && (
          <div className="mt-3 space-y-1 text-sm font-medium">
            {event.startsAt && <p>🗓 {formatDate(event.startsAt)}</p>}
            {event.place && <p>📍 {event.place}</p>}
          </div>
        )}
        <p className="mt-3 text-white/70">{event.description}</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <span className="flex items-center gap-2 whitespace-nowrap text-sm text-white/80">
          <span
            className={`h-2 w-2 rounded-full ${event.spotsLeft > 0 ? "bg-pop" : "bg-white/30"}`}
          />
          {event.spotsLeft > 0
            ? `${event.spotsLeft} ${event.spotsLeft === 1 ? "spot" : "spots"} left`
            : "No spots left"}
        </span>

        {status === "open" && (
          <button
            type="button"
            onClick={onJoin}
            disabled={busy}
            className="rounded-full bg-pop px-6 py-2 font-semibold text-white transition hover:bg-pop-dark disabled:opacity-60"
          >
            {busy ? "Joining..." : "Join"}
          </button>
        )}

        {status === "joined" && (
          <button
            type="button"
            onClick={onLeave}
            disabled={busy}
            className="whitespace-nowrap rounded-full border border-white/30 px-5 py-2 text-sm font-medium transition hover:border-pop hover:text-pop disabled:opacity-60"
          >
            {busy ? "Leaving..." : "✓ Joined · Leave"}
          </button>
        )}

        {status === "full" && (
          <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white/60">
            Full
          </span>
        )}
      </div>
    </article>
  );
}
