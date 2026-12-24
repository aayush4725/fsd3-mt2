import "dotenv/config";
import cors from "cors";
import express from "express";
import { connectDB } from "./config/db.js";
import { errorHandler, notFound, requireDatabase } from "./middleware/error.middleware.js";
import complaintRoutes from "./routes/complaint.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Browsers send origins without a trailing slash, so strip it from the config.
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "100kb" }));

app.get("/", (req, res) => {
  res.json({ success: true, message: "Campus Complaint API is running" });
});
app.use("/api/complaints", requireDatabase, complaintRoutes);
app.use("/api/dashboard", requireDatabase, dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

try {
  await connectDB();
  app.listen(PORT, (error) => {
    if (error) {
      console.error(`Could not start server: ${error.message}`);
      process.exit(1);
    }
    console.log(`Server running on port ${PORT}`);
  });
} catch (error) {
  console.error(`MongoDB connection failed: ${error.message}`);
  process.exit(1);
}
