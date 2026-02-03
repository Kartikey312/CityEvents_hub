import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
  title: String,
  dateTime: Date,
  venueName: String,
  city: { type: String, default: "Sydney" },
  description: String,
  imageUrl: String,
  source: String,
  sourceUrl: { type: String, unique: true },
  status: { type: String, default: "new" },
  lastScrapedAt: Date,
  importedAt: Date,
  importedBy: String
});

export default mongoose.model("Event", EventSchema);
