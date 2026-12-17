import Link from "next/link";
import { ContactCta } from "@/components/ContactCta";
import { HeroScrollShowcase } from "@/components/HeroScrollShowcase";
import { InteractiveDemos } from "@/components/InteractiveDemos";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ServicesBento } from "@/components/ServicesBento";

const safeguards = [
  {
    title: "Redact first",
    text: "Client names and ID numbers are removed from a record before an assistant is allowed to read it.",
  },
  {
    title: "Scoped access",
    text: "A tool receives the documents the task needs. It does not receive a full export of the business.",
  },
  {
    title: "On-site control",
    text: "Audits and workshops happen at your office in Curaçao, with your team in the room.",
  },
];

export default function HomePage() {
  return (
    <main>
      <HeroScrollShowcase />
      <ServicesBento />
      <InteractiveDemos />
      <ProcessSteps />
      <section id="security" className="scroll-mt-24 border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">Security</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            Client records stay out of the model.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Zero-leak means sensitive fields are redacted before a model sees the file. The vault demo uses the same kind of switch.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {safeguards.map((item) => (
              <li key={item.title} className="rounded-3xl border border-white/10 bg-surface p-6">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
          <Link href="/security" className="mt-8 inline-flex text-sm font-semibold text-accent hover:text-white">
            Security standards
          </Link>
        </div>
      </section>
      <ContactCta />
    </main>
  );
}
