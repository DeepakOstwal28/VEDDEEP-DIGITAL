import {
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Film,
  Disc3,
  Video,
  CassetteTape,
  Upload,
  Settings2,
  Download,
  LockKeyhole,
  BadgePercent,
} from 'lucide-react';

export const brand = {
  name: 'vedDeep Digitals',
  tagline: 'Preserve memories, digitize history.',
  logo: 'public/new logo1.png',
};

export const heroStats = [
  { value: '10k+', label: 'Memories preserved' },
  { value: '24-48h', label: 'Typical turnaround' },
  { value: '100%', label: 'Private handling' },
];

export const services = [
  {
    title: 'CD to Digital',
    price: '₹100',
    description: 'Music albums, backups, and personal discs digitized into easy-to-share formats.',
    icon: Disc3,
  },
  {
    title: 'DVD to Digital',
    price: '₹150',
    description: 'Family videos and film collections converted into crisp digital playback files.',
    icon: Video,
  },
  {
    title: 'Cassette to Digital',
    price: '₹300',
    description: 'Audio tapes restored and transferred with clean output and careful handling.',
    icon: CassetteTape,
  },
  {
    title: 'VHS to Digital',
    price: '₹400',
    description: 'Classic home footage converted so you can relive the moments on modern screens.',
    icon: Film,
  },
];

export const steps = [
  {
    title: 'Submit Request',
    description: 'Tell us what you want digitized and choose a preferred delivery format.',
    icon: Upload,
  },
  {
    title: 'We Convert Your Media',
    description: 'We handle the transfer with care, quality checks, and private processing.',
    icon: Settings2,
  },
  {
    title: 'Receive Digital Files',
    description: 'Your files are delivered securely via drive link or cloud transfer.',
    icon: Download,
  },
];

export const whyChooseUs = [
  {
    title: 'Fast Delivery',
    description: 'A lean, startup-style workflow keeps turnaround times short and predictable.',
    icon: Clock3,
  },
  {
    title: 'Affordable Pricing',
    description: 'Transparent pricing for every format, with no surprise add-ons.',
    icon: BadgePercent,
  },
  {
    title: 'Secure & Private',
    description: 'Media is handled with care and confidentiality from pickup to delivery.',
    icon: LockKeyhole,
  },
  {
    title: 'Preview Before Payment',
    description: 'Review sample outputs so you can confirm the quality before completion.',
    icon: CheckCircle2,
  },
];

export const testimonials = [
  {
    name: 'Aarav Mehta',
    role: 'Family archive customer',
    quote:
      'They turned a box of old VHS tapes into a beautiful digital library. The quality and care felt premium from start to finish.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Music collector',
    quote:
      'My cassette collection finally lives on my phone and laptop. The process was simple, fast, and surprisingly affordable.',
    rating: 5,
  },
  {
    name: 'Rohan Kapoor',
    role: 'Wedding memories',
    quote:
      'I was nervous about sending my old DVDs, but the preview and private handling gave me total confidence.',
    rating: 5,
  },
  {
    name: 'Neha Iyer',
    role: 'Nostalgia project',
    quote:
      'vedDeep Digitals made the experience feel like a luxury service for my memories. The delivery presentation was excellent.',
    rating: 5,
  },
];

export const contactDetails = [
  { label: 'WhatsApp', value: '+91 99999 99999' },
  { label: 'Email', value: 'veddeep94@gmail.com' },
  { label: 'Location', value: 'Government College of Engineering, Sambhajinagar (Aurangabad)' },
];
