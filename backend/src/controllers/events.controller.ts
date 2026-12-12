import type { Request, Response } from "express";
import {
  createEventSchema,
  updateEventSchema,
} from "../schemas/events.schemas.js";

import {
  findAllEvents,
  findEventById,
  createEvent,
  updateEvent,
  deleteEvent,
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

  const event = await createEvent(result.data);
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

  const result = await deleteEvent(id);
  return res.json({ message: "Event deleted successfully" });
};
