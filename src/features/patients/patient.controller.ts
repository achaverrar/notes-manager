import { Request, Response } from "express";
import { paginationSchema } from "@root/shared/schemas/pagination.schema";
import * as patientService from "@patient/patient.service";
import { GetPatientsResponse } from "@patient/patient.types";
import { PaginationQuery } from "@type/resquest.types";
import logger from "@config/logger";

export const getAllPatients = async (
  req: Request<unknown, unknown, unknown, PaginationQuery>,
  res: Response<GetPatientsResponse>
) => {
  logger.info(
    `[patient:controller] Starting GET /patients with page=${req.query?.page} limit=${req.query?.limit}`
  );

  const parsed = await paginationSchema.parseAsync(req.query);
  const patients = await patientService.getAll(parsed);

  return res.status(200).json({
    status: "success",
    data: patients,
  });
};
