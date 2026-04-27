import { motion } from 'framer-motion';
import { services } from '../assets/siteData';
import SectionHeading from './SectionHeading';

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Services"
          title="A boutique restoration menu for every format you thought was lost to time."
          description="Choose a service that fits your archive. Each format is priced clearly and handled with premium care."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="cinema-card film-edge group rounded-[1.75rem] p-6 transition duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-200/10 bg-gradient-to-br from-amber-400/20 via-orange-400/10 to-cyan-400/15 text-amber-100 transition duration-300 group-hover:scale-105 group-hover:text-white">
                    <Icon size={26} />
                  </div>
                  <div className="rounded-full border border-amber-200/10 bg-black/25 px-3 py-1 text-sm font-semibold text-white">
                    {service.price}
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
                <div className="mt-6 h-px bg-gradient-to-r from-amber-300/60 via-cyan-300/30 to-transparent" />
                <p className="mt-4 text-xs uppercase tracking-[0.32em] text-amber-100/70">Carefully digitized output</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
