import { Router } from "express";
import {
  getAllEvents,
  getEventById,
  createNewEvent,
  updateExistingEvent,
  deleteExistingEvent,
  registerNewUser,
  LoginExistingUser,
} from "../controllers/events.controller.js";

const router = Router();

router.get("/", getAllEvents);
router.get("/:id", getEventById);
router.post("/", createNewEvent);
router.patch("/:id", updateExistingEvent);
router.delete("/:id", deleteExistingEvent);
router.post("/register", registerNewUser);
router.post("/login", LoginExistingUser);
export default router;
