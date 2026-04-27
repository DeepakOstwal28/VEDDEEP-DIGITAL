import { ChevronRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { heroStats } from '../assets/siteData';

const localVideo = '/videos/hero.mp4';
const videoSrc = 'https://www.pexels.com/download/video/6742732/';
const fallbackImage = 'https://images.pexels.com/photos/6269860/pexels-photo-6269860.jpeg?auto=compress&cs=tinysrgb&w=1600';

export default function HeroSection() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-20">
      <div className="absolute inset-0">
        <img
          src={fallbackImage}
          alt="Vintage record player fallback background"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <video
          className="absolute inset-0 h-full w-full hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={fallbackImage}
        >
          <source src={localVideo} type="video/mp4" />
          <source src={videoSrc} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(245,158,11,0.16),transparent_22%),radial-gradient(circle_at_85%_18%,rgba(45,212,191,0.12),transparent_24%),linear-gradient(to_bottom,rgba(4,6,10,0.06),rgba(4,6,10,0.7)_58%,rgba(4,6,10,0.9))]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/14 to-black/6" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#05060a]/90 to-transparent" />
      </div>

      <div className="relative section-shell flex min-h-screen items-center py-24">
        <div className="grid w-full gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200/15 bg-white/6 px-4 py-2 text-xs font-semibold uppercase tracking-[0.34em] text-amber-100 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.8)]" />
              Analog memory atelier
            </div>
            <h1 className="title-lift text-balance text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl leading-tight">
              Relive Your Old Memories in Digital Form
            </h1>
            <p className="mt-8 max-w-2xl text-balance text-lg leading-relaxed text-slate-200 sm:text-xl">
              We convert your old CDs, DVDs, and cassettes into modern digital formats safely and affordably.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-400 px-6 py-4 text-sm font-semibold text-slate-950 shadow-[0_20px_80px_rgba(245,158,11,0.24)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_90px_rgba(45,212,191,0.2)]"
              >
                Get Started <ChevronRight size={18} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-200/15 bg-white/5 px-6 py-4 text-sm font-semibold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-amber-100"
              >
                View Pricing <Play size={18} />
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {heroStats.map((item) => (
                <div key={item.label} className="glass-card rounded-3xl px-5 py-4">
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-300">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.12, ease: 'easeOut' }}
            className="relative"
          >
            <div className="absolute -left-8 top-12 h-40 w-40 rounded-full bg-amber-400/14 blur-3xl" />
            <div className="absolute -bottom-8 right-6 h-44 w-44 rounded-full bg-cyan-400/14 blur-3xl" />
            <div className="cinema-card film-edge relative overflow-hidden rounded-[2rem] p-6">
              <div className="rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.34em] text-amber-100/80">
                  <span>Now spinning</span>
                  <span className="rounded-full border border-amber-300/20 bg-amber-400/10 px-3 py-1 text-amber-200">
                    Vintage media
                  </span>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-amber-200/10 bg-black/30 p-4">
                    <p className="text-sm text-slate-300">Archive mood</p>
                    <p className="mt-2 text-2xl font-bold text-white">Warm analog glow</p>
                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      A soft, cinematic tone built around turntables, reels, and memory room energy.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-cyan-200/10 bg-black/30 p-4">
                    <p className="text-sm text-slate-300">Output formats</p>
                    <p className="mt-2 text-2xl font-bold text-white">MP4 / MP3 / WAV</p>
                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      High-quality digital files prepared for viewing, sharing, and long-term storage.
                    </p>
                  </div>
                </div>
                <div className="mt-4 rounded-3xl border border-white/10 bg-black/30 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>Restoration pace</span>
                    <span>95%</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[95%] rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-cyan-400" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
