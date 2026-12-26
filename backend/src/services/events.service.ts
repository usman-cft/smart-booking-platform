import { event } from "../types/event.js";
import { prisma } from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/jwt.js";

export async function findAllEvents() {
  return prisma.event.findMany({ orderBy: { id: "asc" } });
}

export async function findEventById(id: number) {
  return prisma.event.findUnique({ where: { id } });
}

export async function createEvent(event: event, organizerId: number) {
  return prisma.event.create({ data: { ...event, organizerId } });
}

export async function updateEvent(id: number, partialEvent: Partial<event>) {
  return prisma.event.update({ where: { id }, data: partialEvent });
}

export async function deleteEvent(id: number) {
  return prisma.event.delete({ where: { id } });
}

export async function registerUser(user: {
  name: string;
  email: string;
  password: string;
}) {
  const hashedPassword = await bcrypt.hash(user.password, 10);
  user.password = hashedPassword;
  return prisma.user.create({
    data: { ...user, password: hashedPassword },
    omit: { password: true },
  });
}

export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export async function loginUser(email: string, password: string) {
  const user = await findUserByEmail(email);
  if (!user) {
    throw new Error("Invalid email or password");
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "1h" });
  const { password: _hash, ...safeUser } = user;
  return { user: safeUser, token };
}

export async function joinEvent(userId: number, name: string, eventId: number) {
  return prisma.participant.create({
    data: {
      userId,
      eventId,
      name,
    },
  });
}

export async function findUserById(id: number) {
  return prisma.user.findUnique({ where: { id } });
}

export async function findParticipant(userId: number, eventId: number) {
  return prisma.participant.findUnique({
    where: { userId_eventId: { userId, eventId } },
  });
}

export async function joinEventWithSpot(
  userId: number,
  name: string,
  eventId: number,
) {
  return prisma.$transaction(async (tx) => {
    const updated = await tx.event.updateMany({
      where: { id: eventId, spotsLeft: { gt: 0 } },
      data: { spotsLeft: { decrement: 1 } },
    });

    if (updated.count === 0) {
      return null;
    }

    const participant = await tx.participant.create({
      data: { userId, name, eventId },
    });
    const event = await tx.event.findUnique({ where: { id: eventId } });
    return { participant, spotsLeft: event?.spotsLeft };
  });
}

export async function leaveEvent(userId: number, eventId: number) {
  return prisma.$transaction(async (tx) => {
    const deleted = await tx.participant.deleteMany({
      where: { userId, eventId },
    });

    if (deleted.count === 0) {
      return null;
    }

    const updated = await tx.event.updateMany({
      where: { id: eventId },
      data: { spotsLeft: { increment: 1 } },
    });

    if (updated.count === 0) {
      return null;
    }

    const event = await tx.event.findUnique({ where: { id: eventId } });
    return { spotsLeft: event?.spotsLeft };
  });
}
export async function findMyEvents(userId: number) {
  const created = await prisma.event.findMany({
    where: { organizerId: userId },
    orderBy: { id: "asc" },
  });
  const joined = await prisma.event.findMany({
    where: { participants: { some: { userId } } },
    orderBy: { id: "asc" },
  });

  return { created, joined };
}
