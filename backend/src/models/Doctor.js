import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    specialization: { type: String, required: true },
    experience: { type: Number, required: true, min: 0 },
    department: { type: String, required: true },
    availability: { type: [String], default: [] }
  },
  { timestamps: true }
);

export const Doctor = mongoose.model("Doctor", doctorSchema);
