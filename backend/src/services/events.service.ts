import { event } from "../types/event.js";
import { prisma } from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/jwt.js";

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
