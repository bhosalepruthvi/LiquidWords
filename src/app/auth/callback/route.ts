import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { getSupabaseAnonKey, getSupabaseUrl } from "@/lib/supabase/env";
import type { Database } from "@/types/database";

export const dynamic = "force-dynamic";

function redirectToLogin(requestUrl: URL, message: string) {
  const loginUrl = new URL("/login", requestUrl.origin);
  loginUrl.searchParams.set("error", message);
  return NextResponse.redirect(loginUrl);
}

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const oauthError =
    requestUrl.searchParams.get("error_description") ??
    requestUrl.searchParams.get("error");
  const next = requestUrl.searchParams.get("next") ?? "/dashboard";

  if (oauthError) {
    return redirectToLogin(
      requestUrl,
      decodeURIComponent(oauthError.replace(/\+/g, " ")),
    );
  }

  if (!code) {
    return redirectToLogin(
      requestUrl,
      "No authorization code. Sign in with Google or email from the login page — do not open this URL directly.",
    );
  }

  try {
    const cookieStore = cookies();
    const supabase = createServerClient<Database>(
      getSupabaseUrl(),
      getSupabaseAnonKey(),
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          },
        },
      },
    );

    const { error: sessionError } =
      await supabase.auth.exchangeCodeForSession(code);

    if (sessionError) {
      return redirectToLogin(
        requestUrl,
        sessionError.message ||
          "Could not complete sign in. Check Supabase redirect URLs match http://localhost:3000/auth/callback",
      );
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user?.email) {
      const { error: profileError } = await supabase.from("profiles").upsert({
        id: user.id,
        email: user.email,
        name:
          (user.user_metadata?.name as string | undefined) ??
          (user.user_metadata?.full_name as string | undefined) ??
          null,
      });

      if (profileError) {
        console.warn(
          "[auth/callback] profiles upsert failed (run supabase/migrations/001_profiles.sql):",
          profileError.message,
        );
      }
    }

    return NextResponse.redirect(new URL(next, requestUrl.origin));
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected auth callback error";
    console.error("[auth/callback]", err);
    return redirectToLogin(requestUrl, message);
  }
}
