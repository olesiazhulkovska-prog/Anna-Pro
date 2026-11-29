import { z } from "zod";
import { boosterFormCopy as copy } from "./site-data";

export const boosterRequestSchema = z.object({
  id: z.string().uuid(),
  name: z.string().trim().min(1, copy.invalidName).max(100, copy.invalidName),
  contact: z.string().trim().max(255, copy.invalidContact).refine(
    (value) => z.string().email().safeParse(value).success || /^@[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(value),
    copy.invalidContact,
  ),
  task: z.string().trim().min(10, copy.invalidTask).max(2000, copy.invalidTask),
  program: z.enum(["create", "ceiling"]),
  consent: z.literal(true, { errorMap: () => ({ message: copy.invalidConsent }) }),
  website: z.string().max(0).optional(),
}).strict();