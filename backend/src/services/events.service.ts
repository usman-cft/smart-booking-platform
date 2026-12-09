import { event } from "../types/event.js";
import { prisma } from "../config/prisma.js";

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

export async function findAllEvents() {
  return prisma.event.findMany();
}

export async function findEventById(id: number) {
  return prisma.event.findUnique({ where: { id } });
}

export async function createEvent(event: event) {
  return prisma.event.create({ data: event });
}

export async function updateEvent(id: number, partialEvent: Partial<event>) {
  return prisma.event.update({ where: { id }, data: partialEvent });
}

export async function deleteEvent(id: number) {
  return prisma.event.delete({ where: { id } });
}
