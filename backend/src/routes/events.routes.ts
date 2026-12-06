import { Router } from "express";
import {
  getAllEvents,
  getEventById,
  createNewEvent,
} from "../controllers/events.controller.js";

const router = Router();

router.get("/", getAllEvents);
router.get("/:id", getEventById);
router.post("/", createNewEvent);

export default router;
