import express from "express";
import { analyticsController } from "../controllers/analyticsController.js";

export const analyticsRouter = express.Router();

analyticsRouter.get("/dashboard-summary", analyticsController.dashboardSummary);
analyticsRouter.get("/patients-per-department", analyticsController.patientsPerDepartment);
analyticsRouter.get("/doctor-performance", analyticsController.doctorPerformance);
analyticsRouter.get("/revenue", analyticsController.revenue);
analyticsRouter.get("/top-doctors", analyticsController.topDoctors);
analyticsRouter.get("/disease-stats", analyticsController.diseaseStats);
analyticsRouter.get("/recovery-rate", analyticsController.recoveryRate);
analyticsRouter.get("/monthly-growth", analyticsController.monthlyGrowth);
analyticsRouter.get("/export/revenue-csv", analyticsController.exportRevenueCsv);
