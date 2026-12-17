import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { HashLink } from "@/components/HashLink";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <Link href="/" aria-label="CaribbeanOPS home">
          <BrandLogo variant="lockup" />
        </Link>
        <p className="text-sm text-muted">
          © 2026 CaribbeanOPS — Operational Performance Systems. Curaçao.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link href="/privacy" className="text-muted transition-colors hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/security" className="text-muted transition-colors hover:text-white">
            Security Standards
          </Link>
          <HashLink href="/#contact" className="text-muted transition-colors hover:text-white">
            Contact
          </HashLink>
        </nav>
      </div>
    </footer>
  );
}
