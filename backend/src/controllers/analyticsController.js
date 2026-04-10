import { Parser } from "json2csv";
import {
  getDashboardSummary,
  getDiseaseStats,
  getDoctorPerformance,
  getMonthlyPatientGrowth,
  getPatientRecoveryRate,
  getPatientsPerDepartment,
  getRevenueAnalytics,
  getTopDoctors
} from "../services/analyticsService.js";

const csvResponse = (res, fileName, data) => {
  const parser = new Parser();
  const csv = parser.parse(data);
  res.header("Content-Type", "text/csv");
  res.attachment(fileName);
  return res.send(csv);
};

export const analyticsController = {
  patientsPerDepartment: async (req, res, next) => {
    try {
      const data = await getPatientsPerDepartment(req.query);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },
  doctorPerformance: async (req, res, next) => {
    try {
      const data = await getDoctorPerformance();
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },
  diseaseStats: async (req, res, next) => {
    try {
      const data = await getDiseaseStats();
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },
  revenue: async (req, res, next) => {
    try {
      const data = await getRevenueAnalytics();
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },
  topDoctors: async (req, res, next) => {
    try {
      const data = await getTopDoctors(req.query.limit || 5);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },
  recoveryRate: async (req, res, next) => {
    try {
      const data = await getPatientRecoveryRate();
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },
  monthlyGrowth: async (req, res, next) => {
    try {
      const data = await getMonthlyPatientGrowth();
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },
  dashboardSummary: async (req, res, next) => {
    try {
      const data = await getDashboardSummary();
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },
  exportRevenueCsv: async (req, res, next) => {
    try {
      const data = await getRevenueAnalytics();
      return csvResponse(res, "revenue-report.csv", data.revenueByDepartment);
    } catch (error) {
      next(error);
    }
  }
};
