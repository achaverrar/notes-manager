import prismaClient from "@prisma/client";
import { SuccessResBody } from "@type/response.body.types";

export type Patient = prismaClient.Patient;

export interface PatientListItem {
  id: number;
  fullName: string;
}

export interface GetPatientsResponse extends SuccessResBody<PatientListItem[]> {
  meta?: {
    page: number;
    size: number;
    total?: number;
  };
}
