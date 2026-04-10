import { Appointment } from "../models/Appointment.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { Treatment } from "../models/Treatment.js";
import { createCrudController } from "./crudFactory.js";

export const patientController = createCrudController(Patient);
export const doctorController = createCrudController(Doctor);
export const appointmentController = createCrudController(Appointment, [
  { path: "patientId", select: "name age gender" },
  { path: "doctorId", select: "name department specialization" }
]);
export const treatmentController = createCrudController(Treatment, [
  { path: "patientId", select: "name age gender" },
  { path: "doctorId", select: "name department specialization" }
]);
