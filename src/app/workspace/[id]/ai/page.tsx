import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AIChatShell } from "@/components/ai/AIChatShell";

type Props = {
  params: { id: string };
};

export default async function WorkspaceAiPage({ params }: Props) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Verify membership in workspace
  const { data: membership } = await supabase
    .from("workspace_members")
    .select("workspace_id")
    .eq("workspace_id", params.id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!membership) {
    redirect("/dashboard");
  }

  // Verify workspace exists
  const { data: workspace } = await supabase
    .from("workspaces")
    .select("id, name")
    .eq("id", params.id)
    .single();

  if (!workspace) {
    redirect("/dashboard");
  }

  return (
    <AIChatShell
      workspaceId={workspace.id}
      workspaceName={workspace.name}
    />
  );
}
