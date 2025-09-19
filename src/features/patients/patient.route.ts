import express, { Router } from "express";
import * as patientController from "@patient/patient.controller";
import errorCatcher from "@global/helpers/error.catcher";
import methodNotAllowedHandler from "@middleware/method.not.allowed";

const patients: Router = express.Router();

patients
  .route("/")
  .get(errorCatcher(patientController.getAllPatients))
  .all(methodNotAllowedHandler);

export default patients;
