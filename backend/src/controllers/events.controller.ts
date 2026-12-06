import type { Request, Response } from "express";
import { createEventSchema } from "../schemas/events.schemas.js";

import {
  findAllEvents,
  findEventById,
  createEvent,
} from "../services/events.service.js";

export const getAllEvents = (req: Request, res: Response) => {
  res.json(findAllEvents());
};

export const getEventById = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const event = findEventById(id);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  return res.json(event);
};

export const createNewEvent = (req: Request, res: Response) => {
  const result = createEventSchema.safeParse(req.body);

  if (!result.success) {
    return res
      .status(400)
      .json({ message: "Invalid input", errors: result.error.issues });
  }

  const event = createEvent(result.data);
  res.status(201).json(event);
};
