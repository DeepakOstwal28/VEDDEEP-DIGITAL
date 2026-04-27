import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials } from '../assets/siteData';
import SectionHeading from './SectionHeading';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="Customers trust the process because it feels intimate, polished, and archival."
          description="Real-feeling feedback from people who wanted their old media handled with care."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="cinema-card film-edge rounded-[1.6rem] p-6"
            >
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                  <Star key={starIndex} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-200">“{testimonial.quote}”</p>
              <div className="mt-6 h-px bg-gradient-to-r from-amber-300/45 via-cyan-300/20 to-transparent" />
              <div className="mt-4">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-sm text-slate-400">{testimonial.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
