import { GraduationCap, MapPin, ShieldCheck } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "On-Site Visit",
    text: "We meet your team in Curaçao and audit real daily tasks.",
    icon: MapPin,
  },
  {
    n: "02",
    title: "Build & Secure",
    text: "We deliver automated workflows and custom tools with data privacy controls.",
    icon: ShieldCheck,
  },
  {
    n: "03",
    title: "Train & Support",
    text: "We train your staff and monitor system performance.",
    icon: GraduationCap,
  },
];

export function ProcessSteps() {
  return (
    <section id="process" className="scroll-mt-24 border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">Process</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
          Three steps from the office floor to a working system.
        </h2>
        <div className="relative mt-14">
          <div className="absolute top-6 right-0 left-0 hidden h-px bg-white/15 md:block" aria-hidden="true" />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <li key={step.n} className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-navy text-sm font-semibold text-accent">
                    {step.n}
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-accent">
                    <Icon aria-hidden size={18} />
                    <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
