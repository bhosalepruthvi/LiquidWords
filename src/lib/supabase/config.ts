/** Supabase project reference (dashboard slug / subdomain). */
export const SUPABASE_PROJECT_ID = "ozziddctoirkxhknsknm";

/** Base project URL — used by the Supabase JS client. */
export const SUPABASE_URL = `https://${SUPABASE_PROJECT_ID}.supabase.co`;

/**
 * REST API base (PostgREST). The client builds this from SUPABASE_URL automatically;
 * you do not put this in .env as a "key".
 */
export const SUPABASE_REST_URL = `${SUPABASE_URL}/rest/v1/`;

export const SUPABASE_DASHBOARD_URL = `https://supabase.com/dashboard/project/${SUPABASE_PROJECT_ID}`;
export const SUPABASE_API_KEYS_URL = `${SUPABASE_DASHBOARD_URL}/settings/api`;
