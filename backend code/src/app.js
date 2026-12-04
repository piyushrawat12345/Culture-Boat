import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import contactRoutes from "./routes/contactRoutes.js";


const app = express();


app.use(helmet());
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: "Content-Type, authorization",
    credentials: true,
  }),
);

app.use("/api/contact", contactRoutes);

export default app;