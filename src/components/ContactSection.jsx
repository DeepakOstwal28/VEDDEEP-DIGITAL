import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { contactDetails } from '../assets/siteData';
import SectionHeading from './SectionHeading';

const whatsappUrl = 'https://wa.me/919999999999?text=Hi%20RetroRevive,%20I%20want%20to%20digitize%20my%20old%20media.';
const collegeMapEmbedUrl =
  'https://www.google.com/maps?q=Government+College+of+Engineering+Sambhajinagar+Aurangabad&output=embed';
export default function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Start preserving the moments you do not want to lose."
              description="Reach out on WhatsApp or use the details below to get started."
            />
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4 }}
                className="navbar-glass inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-white/10"
              >
                <MessageCircle size={18} /> WhatsApp Us
              </motion.a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="cinema-card film-edge rounded-[1.75rem] p-7"
          >
            <div className="grid gap-4">
              {contactDetails.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-xs uppercase tracking-[0.32em] text-amber-100/70">{item.label}</p>
                  <p className="mt-2 text-base font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-amber-300/15 bg-gradient-to-r from-amber-400/10 via-orange-400/8 to-cyan-400/10 p-5">
              <p className="text-sm font-medium text-amber-100">Need guidance?</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                We can help you choose the right conversion format, delivery method, and pricing plan.
              </p>
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/15 bg-black/25">
              <iframe
                title="Government College of Engineering Sambhajinagar map"
                src={collegeMapEmbedUrl}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
