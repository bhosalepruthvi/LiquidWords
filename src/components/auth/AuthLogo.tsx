import Link from "next/link";

export function AuthLogo() {
  return (
    <Link href="/" className="mb-8 block text-center">
      <span className="text-3xl font-bold tracking-tight text-lw-primary">
        LiquidWords
      </span>
      <p className="mt-1 text-sm text-lw-muted">
        Document research &amp; annotation
      </p>
    </Link>
  );
}
