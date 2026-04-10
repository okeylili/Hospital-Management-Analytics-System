import { AppError } from "../utils/AppError.js";

export const createCrudController = (Model, populate = "") => ({
  create: async (req, res, next) => {
    try {
      const doc = await Model.create(req.body);
      res.status(201).json({ success: true, data: doc });
    } catch (error) {
      next(error);
    }
  },
  getAll: async (req, res, next) => {
    try {
      const docs = await Model.find().populate(populate).sort({ createdAt: -1 });
      res.json({ success: true, count: docs.length, data: docs });
    } catch (error) {
      next(error);
    }
  },
  getById: async (req, res, next) => {
    try {
      const doc = await Model.findById(req.params.id).populate(populate);
      if (!doc) return next(new AppError("Resource not found", 404));
      res.json({ success: true, data: doc });
    } catch (error) {
      next(error);
    }
  },
  update: async (req, res, next) => {
    try {
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
      }).populate(populate);
      if (!doc) return next(new AppError("Resource not found", 404));
      res.json({ success: true, data: doc });
    } catch (error) {
      next(error);
    }
  },
  remove: async (req, res, next) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return next(new AppError("Resource not found", 404));
      res.json({ success: true, message: "Deleted successfully" });
    } catch (error) {
      next(error);
    }
  }
});
