const events = [
  {
    id: 1,
    name: "Badminton",
    spotsLeft: 5,
    description: "This is a badminton event",
  },
  {
    id: 2,
    name: "Football",
    spotsLeft: 11,
    description: "This is a football event",
  },
];

export function findAllEvents() {
  return events;
}

export function findEventById(id: number) {
  return events.find((e) => e.id === id);
}

export function createEvent(event: {
  name: string;
  spotsLeft: number;
  description: string;
}) {
  const newEvent = {
    id: events.length + 1,
    ...event,
  };

  events.push(newEvent);
  return newEvent;
}
