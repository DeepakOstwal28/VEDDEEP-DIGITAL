import { motion } from 'framer-motion';
import { steps } from '../assets/siteData';
import SectionHeading from './SectionHeading';

export default function HowItWorksSection() {
  return (
    <section id="process" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="How it works"
          title="A quiet three-step ritual that feels more like a studio transfer than a service form."
          description="Three clear steps, with tracking and communication designed to feel calm and trustworthy."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="relative"
              >
                {index < steps.length - 1 ? (
                  <div className="absolute left-[3.7rem] top-16 hidden h-px w-[calc(100%-3.7rem)] bg-gradient-to-r from-amber-300/50 via-cyan-300/35 to-transparent lg:block" />
                ) : null}
                <div className="cinema-card film-edge relative rounded-[1.75rem] p-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-200/10 bg-gradient-to-br from-amber-400/20 via-orange-400/15 to-cyan-400/15 text-white shadow-[0_20px_60px_rgba(245,158,11,0.1)]">
                      <Icon size={28} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.34em] text-amber-100/70">Step {index + 1}</p>
                      <h3 className="mt-1 text-2xl font-semibold text-white">{step.title}</h3>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-slate-300">{step.description}</p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-amber-100">
                    <span className="h-2 w-2 rounded-full bg-amber-300" />
                    Smooth communication throughout
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
