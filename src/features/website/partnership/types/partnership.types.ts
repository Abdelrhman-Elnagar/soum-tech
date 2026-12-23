import type { z } from "zod";
import type { partnershipSchema } from "../schemas/partnership.schema";

export type PartnershipFormValues = z.infer<typeof partnershipSchema>;