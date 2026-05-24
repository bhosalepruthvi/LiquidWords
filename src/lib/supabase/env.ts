import { SUPABASE_API_KEYS_URL } from "./config";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing ${name}. Copy .env.local.example to .env.local and add your Supabase project credentials.`,
    );
  }
  return value;
}

function validateAnonKey(key: string): string {
  if (key.startsWith("http://") || key.startsWith("https://")) {
    throw new Error(
      `NEXT_PUBLIC_SUPABASE_ANON_KEY looks like a URL, not a JWT key. ` +
        `The REST endpoint (/rest/v1/) is not the API key. ` +
        `Copy the "anon public" key from ${SUPABASE_API_KEYS_URL}`,
    );
  }
  if (key === "your-anon-key-here" || key.length < 20) {
    throw new Error(
      `NEXT_PUBLIC_SUPABASE_ANON_KEY is still a placeholder. ` +
        `Copy the "anon public" key (starts with eyJ) from ${SUPABASE_API_KEYS_URL}`,
    );
  }
  return key;
}

export function getSupabaseUrl(): string {
  return requireEnv("NEXT_PUBLIC_SUPABASE_URL");
}

export function getSupabaseAnonKey(): string {
  return validateAnonKey(requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"));
}

/** Safe check for setup UI — does not throw. */
export function getSupabaseSetupStatus() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const keyLooksLikeUrl = Boolean(key?.startsWith("http"));
  const keyIsPlaceholder =
    !key || key === "your-anon-key-here" || (key.length < 20 && !keyLooksLikeUrl);
  const keyLooksValid = Boolean(key && key.startsWith("eyJ") && !keyLooksLikeUrl);

  return {
    urlConfigured: Boolean(url),
    url,
    restUrl: url ? `${url}/rest/v1/` : null,
    keyConfigured: keyLooksValid,
    keyIsPlaceholder,
    keyLooksLikeUrl,
    ready: Boolean(url && keyLooksValid),
  };
}
