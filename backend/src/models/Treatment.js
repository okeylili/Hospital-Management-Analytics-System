import mongoose from "mongoose";

const treatmentSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    diagnosis: { type: String, required: true },
    cost: { type: Number, required: true, min: 0 },
    outcome: {
      type: String,
      enum: ["Recovered", "Ongoing", "Critical"],
      required: true
    },
    date: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const Treatment = mongoose.model("Treatment", treatmentSchema);
