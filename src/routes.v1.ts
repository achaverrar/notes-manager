import express, { Router } from "express";
import patients from "@patient/patient.route";

const v1: Router = express.Router();

v1.use("/patients", patients);

export default v1;
