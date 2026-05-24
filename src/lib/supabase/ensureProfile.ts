import type { User } from "@supabase/supabase-js";

import { supabase } from "./client";

/**
 * Ensures public.profiles has a row for this auth user.
 * Required when workspaces.owner_id references profiles, and for users
 * who signed up before the on_auth_user_created trigger existed.
 */
export async function ensureProfile(user: User): Promise<string | null> {
  const email = user.email?.trim();
  if (!email) {
    return "Your account has no email address; cannot create a profile.";
  }

  const { error } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      email,
      name:
        (user.user_metadata?.name as string | undefined) ??
        (user.user_metadata?.full_name as string | undefined) ??
        null,
    },
    { onConflict: "id" },
  );

  if (error) {
    return error.message;
  }

  return null;
}
