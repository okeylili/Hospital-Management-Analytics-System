import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    contact: { type: String, required: true },
    medicalHistory: [{ type: String }],
    registeredAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const Patient = mongoose.model("Patient", patientSchema);
