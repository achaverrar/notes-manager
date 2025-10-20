import prisma from "@config/prisma.connection";
import { CreateNoteFromText, NoteResponse } from "./note.types";
import { summarizeNoteContent } from "@job/services";
import logger from "@config/logger";
import CustomError from "@global/CustomError";

export const createFromText = async (
  opts: CreateNoteFromText
): Promise<NoteResponse> => {
  const patientExists = await prisma.note.findUnique({
    where: {
      id: opts.patientId,
    },
    select: {
      id: true,
    },
  });

  if (patientExists === null) {
    logger.error(`[note:service] Patient with ID ${opts.patientId} not found`);
    throw CustomError.notFound("Patient not found");
  }

  const noteMetaData = await prisma.note.create({
    data: {
      patientId: opts.patientId,
      sourceType: "TEXT",
      status: opts.summarize ? "PENDING" : "PROCESSED",
      content: opts.content,
    },
    select: {
      id: true,
      patientId: true,
      status: true,
      sourceType: true,
      createdAt: true,
      updatedAt: true,
    },
  });
  logger.info(
    `[note:service] Created note ${noteMetaData.id} for patient ${noteMetaData.patientId}`
  );

  if (opts.summarize) {
    await summarizeNoteContent.enqueue({ noteId: noteMetaData.id });
    logger.info(
      `[note:service] Enqueued note ${noteMetaData.id} for summary generation`
    );
  }

  return noteMetaData;
};
