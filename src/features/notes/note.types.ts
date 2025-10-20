import z from "zod";
import { noteFromTextSchema } from "./note.schema";
import { SuccessResBody } from "@type/response.body.types";
import { NoteStatus, NoteSourceType } from "@prisma/client";

export type CreateNoteFromText = z.infer<typeof noteFromTextSchema>;

export interface NoteResponse {
  id: number;
  patientId: number;
  status: NoteStatus;
  sourceType: NoteSourceType;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateNoteResponse = SuccessResBody<NoteResponse>;
