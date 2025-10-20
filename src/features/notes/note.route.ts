import express, { Router } from "express";
import * as noteController from "@note/note.controller";
import errorCatcher from "@global/helpers/error.catcher";
import methodNotAllowedHandler from "@middleware/method.not.allowed";

const notes: Router = express.Router();

notes
  .route("/text")
  .post(errorCatcher(noteController.createNoteFromText))
  .all(methodNotAllowedHandler);

export default notes;
