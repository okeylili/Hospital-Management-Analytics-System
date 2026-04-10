import express from "express";
import {
  appointmentController,
  doctorController,
  patientController,
  treatmentController
} from "../controllers/resourceControllers.js";

const registerCrud = (router, path, controller) => {
  router.route(path).post(controller.create).get(controller.getAll);
  router
    .route(`${path}/:id`)
    .get(controller.getById)
    .put(controller.update)
    .delete(controller.remove);
};

export const resourceRouter = express.Router();

registerCrud(resourceRouter, "/patients", patientController);
registerCrud(resourceRouter, "/doctors", doctorController);
registerCrud(resourceRouter, "/appointments", appointmentController);
registerCrud(resourceRouter, "/treatments", treatmentController);
