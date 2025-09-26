import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import cors from "cors";
import movieRoutes from "./routes/movieRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

// Load environment variables
dotenv.config();

// Connect to the database
connectDB();

const port = process.env.PORT || 5000;
const app = express();

// Enable CORS for all origins
app.use(
  cors({
    origin: "*",
  })
);

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parser middleware
app.use(cookieParser());

// --- API Routes ---
// Note: You have two route handlers using "/api/movies". Ensure this is intentional.
// The reviewRoutes will only handle requests that are not matched by movieRoutes first.
app.use("/api/movies", movieRoutes);
app.use("/api/movies", reviewRoutes);
app.use("/api/users", userRoutes);

// Root route for basic server status check
app.get("/", (req, res) => {
  res.send("API is running...");
});

// --- Error Handling Middleware ---
app.use(notFound);
app.use(errorHandler);

// --- Start Server ---
// CORRECTED: Added '0.0.0.0' as the host.
// This is crucial for deployment on platforms like Render,
// as it allows the server to accept connections from outside its container.
app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on port ${port}`);
});
