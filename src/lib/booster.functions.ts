import { createServerFn } from "@tanstack/react-start";
import { boosterRequestSchema } from "./booster-schema";
import { boosterFormCopy } from "./site-data";

export const submitBoosterRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => boosterRequestSchema.parse(input))
  .handler(async ({ data }) => {
    // Public intake is write-only: validate all fields before privileged insertion.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: existing, error: lookupError } = await supabaseAdmin
      .from("booster_session_requests").select("id").eq("id", data.id).maybeSingle();
    if (lookupError) return { ok: false, error: boosterFormCopy.error };
    if (existing) return { ok: true };
    const { count, error: countError } = await supabaseAdmin
      .from("booster_session_requests").select("id", { count: "exact", head: true })
      .eq("contact", data.contact).gte("created_at", new Date(Date.now() - 3600000).toISOString());
    if (countError) return { ok: false, error: boosterFormCopy.error };
    if ((count ?? 0) >= 5) return { ok: false, error: boosterFormCopy.limit };
    const { website: _website, ...row } = data;
    const { error } = await supabaseAdmin.from("booster_session_requests")
      .upsert(row, { onConflict: "id", ignoreDuplicates: true });
    return error ? { ok: false, error: boosterFormCopy.error } : { ok: true };
  });