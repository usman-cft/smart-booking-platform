import type { Request, Response } from "express";
import {
  createEventSchema,
  updateEventSchema,
  registerUserSchema,
  loginUserSchema,
} from "../schemas/events.schemas.js";

import {
  findAllEvents,
  findEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerUser,
  findUserByEmail,
  loginUser,
  joinEventWithSpot,
  leaveEvent,
  findUserById,
  findParticipant,
  findMyEvents,
} from "../services/events.service.js";

export const getAllEvents = async (req: Request, res: Response) => {
  const events = await findAllEvents();
  res.json(events);
};

export const getEventById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  const event = await findEventById(id);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  return res.json(event);
};

export const createNewEvent = async (req: Request, res: Response) => {
  const result = createEventSchema.safeParse(req.body);

  if (!result.success) {
    return res
      .status(400)
      .json({ message: "Invalid input", errors: result.error.issues });
  }
  if (!req.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const event = await createEvent(result.data, req.userId);
  res.status(201).json(event);
};

export const updateExistingEvent = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID" });
  }
  const result = updateEventSchema.safeParse(req.body);

  if (!result.success) {
    return res
      .status(400)
      .json({ message: "Invalid input", errors: result.error.issues });
  }

  const existingEvent = await findEventById(id);
  if (!existingEvent) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (existingEvent.organizerId !== req.userId) {
    return res.status(403).json({ message: "You can not update this event" });
  }
  const event = await updateEvent(id, result.data);
  return res.json(event);
};

export const deleteExistingEvent = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  const existingEvent = await findEventById(id);

  if (!existingEvent) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (existingEvent.organizerId !== req.userId) {
    return res.status(403).json({ message: "You can not delete this event" });
  }

  const result = await deleteEvent(id);
  return res.json({ message: "Event deleted successfully" });
};

export const registerNewUser = async (req: Request, res: Response) => {
  const result = registerUserSchema.safeParse(req.body);
  if (!result.success) {
    return res
      .status(400)
      .json({ message: "Invalid input", errors: result.error.issues });
  }

  const existingUser = await findUserByEmail(result.data.email);
  if (existingUser) {
    return res.status(400).json({ message: "Email already in use" });
  }
  const user = await registerUser(result.data);
  return res.status(201).json(user);
};

export const LoginExistingUser = async (req: Request, res: Response) => {
  const result = loginUserSchema.safeParse(req.body);
  if (!result.success) {
    return res
      .status(400)
      .json({ message: "Invalid input", errors: result.error.issues });
  }

  try {
    const user = await loginUser(result.data.email, result.data.password);
    return res.json(user);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(401).json({ message: error.message });
    }
    throw error;
  }
};

export const joinExistingEvent = async (req: Request, res: Response) => {
  const eventId = Number(req.params.id);
  if (isNaN(eventId)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  if (req.userId === undefined) {
    return res.status(401).json({ message: "Please log in" });
  }

  const event = await findEventById(eventId);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  const user = await findUserById(req.userId);
  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  const alreadyJoined = await findParticipant(req.userId, eventId);
  if (alreadyJoined) {
    return res.status(409).json({ message: "Already joined" });
  }

  if (event.spotsLeft < 1) {
    return res.status(409).json({ message: "Event is full" });
  }

  const result = await joinEventWithSpot(req.userId, user.name, eventId);
  if (!result) {
    return res.status(409).json({ message: "Event is full" });
  }
  return res.status(201).json({ message: "Joined successfully", ...result });
};

export const leaveExistingEvent = async (req: Request, res: Response) => {
  const eventId = Number(req.params.id);
  if (isNaN(eventId)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  if (req.userId === undefined) {
    return res.status(401).json({ message: "Please log in" });
  }

  const event = await findEventById(eventId);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  const result = await leaveEvent(req.userId, eventId);
  if (!result) {
    return res.status(404).json({ message: "You have not joined this event" });
  }

  return res.json({ message: "Left the event", ...result });
};

export const getMyEvents = async (req: Request, res: Response) => {
  if (req.userId === undefined) {
    return res.status(401).json({ message: "Please log in" });
  }
  const myEvents = await findMyEvents(req.userId);
  return res.json(myEvents);
};
