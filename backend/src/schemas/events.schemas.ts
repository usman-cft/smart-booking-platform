import { z } from "zod";

export const createEventSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  spotsLeft: z.number().int().positive("Must be 1 or greater"),
  description: z.string(),
  startsAt: z.iso.datetime({ offset: true, message: "Invalid date" }).optional(),
  place: z.string().trim().min(1, "Place cannot be empty").optional(),
});

export const updateEventSchema = createEventSchema.partial();

export const registerUserSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const loginUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});
