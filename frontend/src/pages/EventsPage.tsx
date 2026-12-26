import { Link } from "react-router";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import EventCard from "../components/EventCard";
import PageHeader from "../components/PageHeader";
import PageLayout from "../components/PageLayout";
import { useEventsData } from "../hooks/useEventsData";

// Home page: every event, with Join / Leave on each card.
export default function EventsPage() {
  const { events, loading, error, busyId, join, leave, statusOf } =
    useEventsData();

  return (
    <PageLayout>
      <PageHeader
        title="Find your one more"
        subtitle="Pick an event and join in one click, or create your own."
      />

      <ErrorMessage message={error} />

      {loading ? (
        <p className="text-white/60">Loading events...</p>
      ) : events.length === 0 ? (
        <EmptyState>
          No events yet.{" "}
          <Link to="/create" className="font-semibold text-white underline">
            Be the first to create one
          </Link>
        </EmptyState>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              status={statusOf(event)}
              busy={busyId === event.id}
              onJoin={() => join(event.id)}
              onLeave={() => leave(event.id)}
            />
          ))}
        </div>
      )}
    </PageLayout>
  );
}
