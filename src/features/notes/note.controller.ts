import { Request, Response } from "express";
import * as noteService from "@note/note.service";
import { CreateNoteFromText, CreateNoteResponse } from "@note/note.types";
import { noteFromTextSchema } from "@note/note.schema";
import logger from "@config/logger";

export const createNoteFromText = async (
  req: Request<unknown, unknown, CreateNoteFromText, unknown>,
  res: Response<CreateNoteResponse>
) => {
  logger.info(
    `[note:controller] Starting POST /notes/text for patientId=${req.body.patientId} with summarize=${req.body.summarize}`
  );

  await noteFromTextSchema.parseAsync(req.body);
  const noteMetadata = await noteService.createFromText(req.body);

  return res.status(200).json({
    status: "success",
    data: noteMetadata,
  });
};
