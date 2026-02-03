import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import session from "express-session";
import passport from "passport";
import mongoose from "mongoose";
import authRoutes from "./auth/google.js";

dotenv.config({path : './.env'});

const app = express();

/* 🌐 CORS - MUST BE BEFORE SESSION */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

/* 🔐 SESSION (MUST BE BEFORE PASSPORT) */
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // Set to true in production with HTTPS
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

/* 🛂 PASSPORT */
app.use(passport.initialize());
app.use(passport.session());

/* 🚀 LOAD GOOGLE STRATEGY */
app.use("/auth", authRoutes);

/* ⚠️ ERROR HANDLING */
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({ error: err.message });
});

/* 🗄 DB */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});