import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { Admin } from "../models/Admin.js";
import { Appointment } from "../models/Appointment.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { Treatment } from "../models/Treatment.js";

dotenv.config();

const run = async () => {
  await connectDB();

  await Promise.all([
    Admin.deleteMany(),
    Appointment.deleteMany(),
    Treatment.deleteMany(),
    Doctor.deleteMany(),
    Patient.deleteMany()
  ]);

  await Admin.create({ username: "admin", password: "admin123" });

  const doctors = await Doctor.insertMany([
    { name: "Dr. Sarah Khan", specialization: "Cardiology", experience: 12, department: "Cardiology", availability: ["Mon", "Wed"] },
    { name: "Dr. Ali Raza", specialization: "Neurology", experience: 8, department: "Neurology", availability: ["Tue", "Thu"] },
    { name: "Dr. Emma Roy", specialization: "Orthopedics", experience: 15, department: "Orthopedics", availability: ["Mon", "Fri"] },
    { name: "Dr. John Peter", specialization: "General Medicine", experience: 10, department: "General Medicine", availability: ["Daily"] }
  ]);

  const patients = await Patient.insertMany([
    { name: "Ayesha Malik", age: 32, gender: "Female", contact: "0300000001", medicalHistory: ["Asthma"] },
    { name: "Hassan Ahmed", age: 45, gender: "Male", contact: "0300000002", medicalHistory: ["Diabetes"] },
    { name: "Mina Joseph", age: 29, gender: "Female", contact: "0300000003", medicalHistory: ["Migraine"] },
    { name: "Bilal Khan", age: 57, gender: "Male", contact: "0300000004", medicalHistory: ["Hypertension"] }
  ]);

  await Appointment.insertMany([
    { patientId: patients[0]._id, doctorId: doctors[0]._id, date: new Date(), status: "completed" },
    { patientId: patients[1]._id, doctorId: doctors[0]._id, date: new Date(), status: "pending" },
    { patientId: patients[2]._id, doctorId: doctors[1]._id, date: new Date(), status: "completed" },
    { patientId: patients[3]._id, doctorId: doctors[2]._id, date: new Date(), status: "cancelled" }
  ]);

  await Treatment.insertMany([
    { patientId: patients[0]._id, doctorId: doctors[0]._id, diagnosis: "Arrhythmia", cost: 2100, outcome: "Recovered", date: new Date() },
    { patientId: patients[1]._id, doctorId: doctors[0]._id, diagnosis: "Hypertension", cost: 1500, outcome: "Ongoing", date: new Date() },
    { patientId: patients[2]._id, doctorId: doctors[1]._id, diagnosis: "Migraine", cost: 900, outcome: "Recovered", date: new Date() },
    { patientId: patients[3]._id, doctorId: doctors[2]._id, diagnosis: "Fracture", cost: 3200, outcome: "Critical", date: new Date() }
  ]);

  console.log("Seed complete. Admin login: admin / admin123");
  await mongoose.disconnect();
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
