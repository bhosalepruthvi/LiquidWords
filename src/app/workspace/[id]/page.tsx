import { redirect } from "next/navigation";

import { WorkspaceShell } from "@/components/workspace/WorkspaceShell";
import { createClient } from "@/lib/supabase/server";

type Props = {
  params: { id: string };
};

export default async function WorkspaceDetailPage({ params }: Props) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: membership } = await supabase
    .from("workspace_members")
    .select("workspace_id")
    .eq("workspace_id", params.id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!membership) {
    redirect("/dashboard");
  }

  const { data: workspace } = await supabase
    .from("workspaces")
    .select("id, name")
    .eq("id", params.id)
    .single();

  if (!workspace) {
    redirect("/dashboard");
  }

  return (
    <WorkspaceShell workspaceId={workspace.id} workspaceName={workspace.name} />
  );
}
