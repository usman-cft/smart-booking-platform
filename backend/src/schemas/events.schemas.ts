import { z } from "zod";

export const createEventSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  spotsLeft: z.number().int().positive("Must be 1 or greater"),
  description: z.string(),
});

export const updateEventSchema = createEventSchema.partial();
