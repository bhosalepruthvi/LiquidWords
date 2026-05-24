import { NextResponse } from "next/server";

import {
  SUPABASE_API_KEYS_URL,
  SUPABASE_REST_URL,
  SUPABASE_URL,
} from "@/lib/supabase/config";
import { getSupabaseSetupStatus } from "@/lib/supabase/env";

export async function GET() {
  const status = getSupabaseSetupStatus();

  return NextResponse.json({
    projectConfigured: status.urlConfigured,
    supabaseUrl: SUPABASE_URL,
    restApiUrl: SUPABASE_REST_URL,
    anonKeyReady: status.keyConfigured,
    ready: status.ready,
    hint: status.ready
      ? "Supabase env is configured."
      : status.keyLooksLikeUrl
        ? "You pasted the REST URL as the key. Use the anon JWT from the dashboard instead."
        : `Add NEXT_PUBLIC_SUPABASE_ANON_KEY (eyJ...) from ${SUPABASE_API_KEYS_URL}`,
    dashboard: SUPABASE_API_KEYS_URL,
  });
}
