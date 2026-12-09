import { Router } from "express";
import {
  getAllEvents,
  getEventById,
  createNewEvent,
  updateExistingEvent,
  deleteExistingEvent,
} from "../controllers/events.controller.js";

const router = Router();

router.get("/", getAllEvents);
router.get("/:id", getEventById);
router.post("/", createNewEvent);
router.patch("/:id", updateExistingEvent);
router.delete("/:id", deleteExistingEvent);

export default router;
