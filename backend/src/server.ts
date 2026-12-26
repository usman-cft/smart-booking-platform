import express from "express";
import cors from "cors";
import eventsRoutes from "./routes/events.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";
const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Plan Done");
});
app.use("/events", eventsRoutes);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
