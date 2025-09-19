import prisma from "@config/prisma.connection";
import { PaginationQuery } from "@type/resquest.types";
import { PatientListItem } from "@type/patient.types";
import logger from "@config/logger";

export const getAll = async (
  opts: PaginationQuery
): Promise<PatientListItem[]> => {
  logger.info(
    `[patient:service] Fetching patients from database with page=${opts?.page} limit=${opts?.limit}`
  );

  const patients = await prisma.patient.findMany({
    select: {
      id: true,
      firstName: true,
      lastName: true,
    },
    take: opts.limit,
    skip: (opts.page - 1) * opts.limit,
    orderBy: {
      firstName: "asc",
    },
  });

  return patients.map(({ id, firstName, lastName }) => ({
    id: id,
    fullName: `${firstName} ${lastName}`,
  }));
};
