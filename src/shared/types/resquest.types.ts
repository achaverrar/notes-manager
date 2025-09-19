import z from "zod";
import { paginationSchema } from "../schemas/pagination.schema";

export type PaginationQuery = z.infer<typeof paginationSchema>;
