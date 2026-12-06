import express from "express";
import eventsRoutes from "./routes/events.routes.js";
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Plan Done");
});
app.use("/events", eventsRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
