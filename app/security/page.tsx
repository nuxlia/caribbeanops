import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Security Standards",
  description: "How CaribbeanOPS keeps client names and ID numbers out of AI tools.",
};

const standards = [
  {
    title: "Redaction before use",
    text: "Names and ID numbers are removed from a record before an assistant is allowed to read it. The vault demo on the homepage uses the same kind of switch.",
  },
  {
    title: "Least privilege",
    text: "A tool receives the documents required for the task, not a full export of the business.",
  },
  {
    title: "No training on client files",
    text: "Client content is not used to train a shared model.",
  },
  {
    title: "On-site delivery",
    text: "Audits and workshops happen at your office in Curaçao, with your team present.",
  },
];

export default function SecurityPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-6 pt-32 pb-24">
      <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">CaribbeanOPS</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Security Standards</h1>
      <p className="mt-4 leading-relaxed text-muted">
        These are the controls we design into an engagement. They are not a certification, and they are not a substitute for your own access policy.
      </p>
      <ul className="mt-10 space-y-6">
        {standards.map((item) => (
          <li key={item.title} className="rounded-3xl border border-white/10 bg-surface p-6">
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
      <section className="mt-10">
        <h2 className="text-xl font-semibold">This website</h2>
        <p className="mt-3 leading-relaxed text-muted">
          The public site does not ask for a password. Demo data is fictional and stays in the browser. Read the{" "}
          <Link href="/privacy" className="text-accent hover:text-white">
            privacy policy
          </Link>{" "}
          for what the consultation form does today.
        </p>
      </section>
    </article>
  );
}
