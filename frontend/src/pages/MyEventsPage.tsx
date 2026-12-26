import { Link } from "react-router";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import EventCard from "../components/EventCard";
import PageHeader from "../components/PageHeader";
import PageLayout from "../components/PageLayout";
import { useEventsData } from "../hooks/useEventsData";
import type { Event } from "../types/event";

// Two lists: events I created, and events I joined.
export default function MyEventsPage() {
  const { mine, loading, error, busyId, join, leave, statusOf } =
    useEventsData();

  function renderCards(list: Event[]) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((event) => (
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
    );
  }

  return (
    <PageLayout>
      <PageHeader title="My events" subtitle="What you organise and what you joined." />

      <ErrorMessage message={error} />

      {loading ? (
        <p className="text-white/60">Loading...</p>
      ) : (
        <div className="space-y-12">
          <section>
            <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-white/50">
              Created by me
            </h2>
            {mine.created.length === 0 ? (
              <EmptyState>
                You have not created an event.{" "}
                <Link to="/create" className="font-semibold text-white underline">
                  Create one
                </Link>
              </EmptyState>
            ) : (
              renderCards(mine.created)
            )}
          </section>

          <section>
            <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-white/50">
              I joined
            </h2>
            {mine.joined.length === 0 ? (
              <EmptyState>
                You have not joined anything yet.{" "}
                <Link to="/" className="font-semibold text-white underline">
                  Browse events
                </Link>
              </EmptyState>
            ) : (
              renderCards(mine.joined)
            )}
          </section>
        </div>
      )}
    </PageLayout>
  );
}
