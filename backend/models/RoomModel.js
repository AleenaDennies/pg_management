import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  type: { type: String, enum: ["Single", "Two Sharing", "Three Sharing"], required: true },
  bathType: { type: String, enum: ["Attached", "Common"], required: true },
  rate: { type: Number, required: true },
  facilities: [{ type: String }], // e.g., Wi-Fi, AC, Laundry
  availability: { type: String, enum: ["Available", "Occupied"], default: "Available" },
  image: { type: String } // optional URL or path
}, { timestamps: true });

export default mongoose.model("Room", roomSchema);
