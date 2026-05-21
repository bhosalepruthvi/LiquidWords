import { cn } from "@/lib/utils";

type AppShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div className={cn("min-h-screen bg-zinc-50 text-zinc-900", className)}>
      {children}
    </div>
  );
}
