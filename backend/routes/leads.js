import express from "express";
import Lead from "../models/Lead.js";

const router = express.Router();

router.post("/", async (req, res) => {
  await Lead.create(req.body);
  res.json({ success: true });
});

export default router;
