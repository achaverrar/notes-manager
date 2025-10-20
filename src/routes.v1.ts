import express, { Router } from "express";
import patients from "@patient/patient.route";
import notes from "@note/note.route";

const v1: Router = express.Router();

v1.use("/patients", patients);
v1.use("/notes", notes);

export default v1;
