import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" }
}, { timestamps: true });

export default mongoose.model("Student", studentSchema);
