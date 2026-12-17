import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the CaribbeanOPS website handles the consultation form and the in-browser demos.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-6 pt-32 pb-24">
      <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">CaribbeanOPS</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted">Last updated 16 December 2026.</p>
      <div className="mt-10 space-y-8 text-base leading-relaxed text-white/90">
        <section>
          <h2 className="text-xl font-semibold text-white">Who we are</h2>
          <p className="mt-3 text-muted">
            CaribbeanOPS (Operational Performance Systems) is based in Curaçao. This page covers caribbeanops.com. Work for a client is covered by that project&apos;s agreement.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">Consultation form</h2>
          <p className="mt-3 text-muted">
            The form asks for your name, company, email, and message. In this version of the site, the request is confirmed in your browser. It is not sent to a server, an inbox, or an analytics tool.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">Live demos</h2>
          <p className="mt-3 text-muted">
            The invoice extractor, concierge, and knowledge vault run locally. Text you type is not uploaded. The vault uses fictional records. The privacy shield only changes what this page displays.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">Client projects</h2>
          <p className="mt-3 text-muted">
            On client work, names and ID numbers can be redacted before a model reads a document. Client files are not used to train a shared model. Where data is stored, and who can open it, is set in the project agreement.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">Contact</h2>
          <p className="mt-3 text-muted">
            Questions about this page can go through the consultation form on the homepage. See also the{" "}
            <Link href="/security" className="text-accent hover:text-white">
              security standards
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
