import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  getAllEvents,
  getEventById,
  createNewEvent,
  updateExistingEvent,
  deleteExistingEvent,
  registerNewUser,
  LoginExistingUser,
  joinExistingEvent,
  leaveExistingEvent,
  getMyEvents,
} from "../controllers/events.controller.js";

const router = Router();

router.get("/", getAllEvents);
router.get("/mine", requireAuth, getMyEvents);
router.get("/:id", getEventById);
router.post("/", requireAuth, createNewEvent);
router.patch("/:id", requireAuth, updateExistingEvent);
router.delete("/:id", requireAuth, deleteExistingEvent);
router.post("/register", registerNewUser);
router.post("/login", LoginExistingUser);
router.post("/:id/join", requireAuth, joinExistingEvent);
router.delete("/:id/join", requireAuth, leaveExistingEvent);
export default router;
