import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import { createEvent } from "../api/events";
import ErrorMessage from "../components/ErrorMessage";
import PageHeader from "../components/PageHeader";
import PageLayout from "../components/PageLayout";
import PrimaryButton from "../components/PrimaryButton";
import TextAreaField from "../components/TextAreaField";
import TextField from "../components/TextField";
import { useAuth } from "../hooks/useAuth";

// Form to create a new event. The logged-in person becomes the organiser.
export default function CreateEventPage() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [spots, setSpots] = useState("");
  const [description, setDescription] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [place, setPlace] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createEvent(
        {
          name,
          spotsLeft: Number(spots),
          description,
          // the input gives local time; the backend wants the full ISO form
          startsAt: new Date(startsAt).toISOString(),
          place,
        },
        token!,
      );
      navigate("/mine"); // show it in "My events"
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageLayout>
      <PageHeader
        title="Create an event"
        subtitle="Tell people what you are playing and how many more you need."
      />

      <div className="max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <form onSubmit={handleSubmit} className="space-y-7">
          <TextField
            id="name"
            label="Event name"
            placeholder="Padel on Saturday"
            value={name}
            onChange={setName}
          />
          <TextField
            id="spots"
            label="How many more people?"
            type="number"
            min={1}
            placeholder="2"
            value={spots}
            onChange={setSpots}
          />
          <TextField
            id="startsAt"
            label="When?"
            type="datetime-local"
            value={startsAt}
            onChange={setStartsAt}
          />
          <TextField
            id="place"
            label="Where?"
            placeholder="Södertälje Padel Center"
            value={place}
            onChange={setPlace}
          />
          <TextAreaField
            id="description"
            label="Details"
            placeholder="What level, what to bring..."
            value={description}
            onChange={setDescription}
          />

          <ErrorMessage message={error} />

          <PrimaryButton loading={loading} loadingText="Creating...">
            Create event
          </PrimaryButton>
        </form>
      </div>
    </PageLayout>
  );
}
