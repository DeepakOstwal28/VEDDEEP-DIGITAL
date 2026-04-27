import { motion } from 'framer-motion';
import { whyChooseUs } from '../assets/siteData';
import SectionHeading from './SectionHeading';

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Why choose us"
          title="Built like a boutique restoration studio, delivered like a modern startup."
          description="We combine speed, trust, and premium presentation so your memories feel valued from the first click."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {whyChooseUs.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="cinema-card film-edge rounded-[1.5rem] p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-200/10 bg-black/25 text-amber-100">
                  <Icon size={26} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
