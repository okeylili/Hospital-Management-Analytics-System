import { Appointment } from "../models/Appointment.js";
import { Doctor } from "../models/Doctor.js";
import { Patient } from "../models/Patient.js";
import { Treatment } from "../models/Treatment.js";

export const getPatientsPerDepartment = async ({ startDate, endDate }) => {
  const matchDate = {};
  if (startDate || endDate) {
    if (startDate) matchDate.$gte = new Date(startDate);
    if (endDate) matchDate.$lte = new Date(endDate);
  }

  return Appointment.aggregate([
    ...(startDate || endDate ? [{ $match: { date: matchDate } }] : []),
    { $lookup: { from: "doctors", localField: "doctorId", foreignField: "_id", as: "doctor" } },
    { $unwind: "$doctor" },
    { $group: { _id: "$doctor.department", totalPatients: { $addToSet: "$patientId" } } },
    { $project: { _id: 0, department: "$_id", totalPatients: { $size: "$totalPatients" } } },
    { $sort: { totalPatients: -1 } }
  ]);
};

export const getDoctorPerformance = async () =>
  Treatment.aggregate([
    { $lookup: { from: "doctors", localField: "doctorId", foreignField: "_id", as: "doctor" } },
    { $unwind: "$doctor" },
    {
      $group: {
        _id: "$doctorId",
        doctorName: { $first: "$doctor.name" },
        department: { $first: "$doctor.department" },
        patientsHandled: { $addToSet: "$patientId" },
        totalTreatments: { $sum: 1 },
        recoveredCount: {
          $sum: { $cond: [{ $eq: ["$outcome", "Recovered"] }, 1, 0] }
        }
      }
    },
    {
      $project: {
        _id: 0,
        doctorId: "$_id",
        doctorName: 1,
        department: 1,
        patientsHandled: { $size: "$patientsHandled" },
        totalTreatments: 1,
        successRate: {
          $round: [{ $multiply: [{ $divide: ["$recoveredCount", "$totalTreatments"] }, 100] }, 2]
        }
      }
    },
    { $sort: { successRate: -1, patientsHandled: -1 } }
  ]);

export const getDiseaseStats = async () =>
  Treatment.aggregate([
    { $group: { _id: "$diagnosis", count: { $sum: 1 } } },
    { $project: { _id: 0, diagnosis: "$_id", count: 1 } },
    { $sort: { count: -1 } }
  ]);

export const getRevenueAnalytics = async () => {
  const totals = await Treatment.aggregate([
    {
      $lookup: {
        from: "doctors",
        localField: "doctorId",
        foreignField: "_id",
        as: "doctor"
      }
    },
    { $unwind: "$doctor" },
    {
      $group: {
        _id: "$doctor.department",
        revenue: { $sum: "$cost" }
      }
    },
    { $project: { _id: 0, department: "$_id", revenue: 1 } },
    { $sort: { revenue: -1 } }
  ]);

  const totalRevenue = totals.reduce((sum, item) => sum + item.revenue, 0);
  return { totalRevenue, revenueByDepartment: totals };
};

export const getPatientRecoveryRate = async () => {
  const stats = await Treatment.aggregate([
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        recovered: { $sum: { $cond: [{ $eq: ["$outcome", "Recovered"] }, 1, 0] } },
        critical: { $sum: { $cond: [{ $eq: ["$outcome", "Critical"] }, 1, 0] } }
      }
    }
  ]);
  if (!stats[0]) return { recoveryRate: 0, criticalRate: 0 };
  return {
    recoveryRate: Number(((stats[0].recovered / stats[0].total) * 100).toFixed(2)),
    criticalRate: Number(((stats[0].critical / stats[0].total) * 100).toFixed(2))
  };
};

export const getMonthlyPatientGrowth = async () =>
  Patient.aggregate([
    {
      $group: {
        _id: { year: { $year: "$registeredAt" }, month: { $month: "$registeredAt" } },
        count: { $sum: 1 }
      }
    },
    {
      $project: {
        _id: 0,
        month: { $concat: [{ $toString: "$_id.year" }, "-", { $toString: "$_id.month" }] },
        count: 1
      }
    },
    { $sort: { month: 1 } }
  ]);

export const getTopDoctors = async (limit = 5) => {
  const data = await getDoctorPerformance();
  return data.slice(0, Number(limit));
};

export const getDashboardSummary = async () => {
  const [patients, doctors, appointments, revenueData, recovery, monthlyGrowth, topDoctors] = await Promise.all([
    Patient.countDocuments(),
    Doctor.countDocuments(),
    Appointment.countDocuments(),
    getRevenueAnalytics(),
    getPatientRecoveryRate(),
    getMonthlyPatientGrowth(),
    getTopDoctors(5)
  ]);

  return {
    totals: {
      patients,
      doctors,
      appointments,
      revenue: revenueData.totalRevenue
    },
    recovery,
    monthlyGrowth,
    topDoctors
  };
};
