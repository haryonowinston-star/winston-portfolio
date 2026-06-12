'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  MapPin, Mail, Phone, ExternalLink, ChevronRight,
  BarChart2, Globe, Briefcase, GraduationCap, Zap,
  Users, TrendingUp, Code2, Megaphone, PenTool, Award, Wrench,
} from 'lucide-react';
import { LampContainer } from '@/components/ui/lamp';
import { HeroSection } from '@/components/ui/hero-section-with-smooth-bg-shader';
import { GlowCard } from '@/components/ui/spotlight-card';

// ─── Data ─────────────────────────────────────────────────

const experience = [
  {
    title: 'Marketing & Administration Assistant',
    company: 'CHN Group',
    type: 'Remote',
    period: 'Nov 2024 – Present',
    location: 'Melbourne, Australia',
    current: true,
    color: 'blue',
    icon: Briefcase,
    bullets: [
      'Prepared Comparative Market Analysis (CMA) reports and listing presentations to support pricing strategy.',
      'Created and managed online property listings across multiple platforms with accurate, professional presentation.',
      'Designed social media marketing content (brochures, auction boards, inspection announcements) to increase buyer enquiries.',
      'Monitored campaign engagement and delivered data-driven insights to improve enquiry conversion rates.',
    ],
  },
  {
    title: 'Freelance Website Designer',
    company: 'Self-Employed',
    type: 'Freelance',
    period: 'Dec 2024 – Present',
    location: 'Melbourne, Australia',
    current: true,
    color: 'indigo',
    icon: Code2,
    bullets: [
      'Designed and developed responsive website interfaces tailoring UI/UX solutions to each brand identity.',
      'Integrated SEO best practices including keyword research, meta tag optimisation, and on-page elements.',
      'Created wireframes, mockups, and interactive prototypes using Figma and Adobe XD.',
      'Delivered ongoing support and updates based on user behaviour analytics and client feedback.',
    ],
  },
  {
    title: 'Rostering & Compliance Supervisor',
    company: 'Nexar Group',
    type: 'Full-time',
    period: 'Mar 2024 – Oct 2025',
    location: 'Melbourne, Australia',
    current: false,
    color: 'slate',
    icon: Users,
    bullets: [
      'Managed rosters for security personnel across 4 states (VIC, SA, QLD, NSW), ensuring optimal coverage.',
      'Primary liaison for major clients including Wilson Security, Certis, MSS Security, and Securitas.',
      'Oversaw operational compliance across all field personnel per Australian security industry regulations.',
      'Managed onboarding for new hires via Guardhouse and HRIS platforms, covering setup and induction.',
    ],
  },
  {
    title: 'Sales & Marketing Coordinator',
    company: 'The Langham Melbourne',
    type: 'Full-time',
    period: 'Jan 2023 – Dec 2023',
    location: 'Melbourne, Australia',
    current: false,
    color: 'blue',
    icon: TrendingUp,
    bullets: [
      'Collaborated with the sales team to generate leads through email marketing, cold calls, and networking events.',
      'Planned and promoted themed marketing campaigns (Barbie High Tea, Paddington High Tea) significantly increasing ticket sales.',
      'Managed EDM campaigns via HubSpot and Mailchimp, and created Instagram content to engage younger audiences.',
      'Utilised Salesforce and Opera to generate sales forecasts and analyse revenue trends.',
    ],
  },
  {
    title: 'Head of Marketing (Contract)',
    company: 'Soundsekerta',
    type: 'Contract',
    period: 'Jan 2022 – Feb 2023',
    location: 'Melbourne, Australia',
    current: false,
    color: 'indigo',
    icon: Megaphone,
    bullets: [
      'Led a team of 8 marketing officers across campaign planning, content scheduling, and event collaboration.',
      'Achieved a 500-ticket sales target within 3 months through Instagram Ads, Facebook Ads, and SEO campaigns.',
      'Developed and monitored key marketing KPIs, ensuring brand consistency across all digital and print materials.',
    ],
  },
  {
    title: 'Marketing Coordinator',
    company: 'Indonation – PPIA RMIT',
    type: 'Volunteer',
    period: 'Mar 2022 – Feb 2023',
    location: 'Melbourne, Australia',
    current: false,
    color: 'slate',
    icon: PenTool,
    bullets: [
      'Led the full marketing strategy for Indonation charity concert, successfully selling out the Old Melbourne Gaol venue.',
      'Created visual content and social media assets using Canva and Adobe Photoshop.',
      'Edited promotional videos using DaVinci Resolve, exceeding donation targets.',
    ],
  },
];

const skillGroups = [
  {
    label: 'Digital Marketing',
    icon: Megaphone,
    color: 'blue',
    skills: ['Google Analytics', 'Instagram Ads', 'TikTok Ads', 'Facebook Ads', 'SEO / SEM', 'Email Marketing', 'Copywriting', 'Video Editing'],
  },
  {
    label: 'Website Design',
    icon: Code2,
    color: 'indigo',
    skills: ['Figma', 'Adobe XD', 'WordPress', 'UI/UX Design', 'Wireframing', 'Prototyping', 'SEO On-Page'],
  },
  {
    label: 'Tools & Platforms',
    icon: BarChart2,
    color: 'slate',
    skills: ['Salesforce', 'HubSpot', 'SEM Rush', 'Microsoft Office', 'Adobe Photoshop', 'Canva', 'Guardhouse', 'Opera'],
  },
];

const stats = [
  { value: '3+',  label: 'Years Experience',    icon: Briefcase },
  { value: '8',   label: 'Team Members Led',    icon: Users },
  { value: '5★',  label: 'Luxury Hotel Exp.',   icon: Award },
  { value: '10+', label: 'Digital Tools Expert', icon: Wrench },
];

// ─── Sub-components ───────────────────────────────────────

// ─── Hero ─────────────────────────────────────────────────


// ─── Sub-components ───────────────────────────────────────

function FadeUp({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-8%' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="h-px w-8 bg-blue-600" />
      <span className="text-blue-600 text-xs font-semibold tracking-[0.25em] uppercase font-body">{text}</span>
    </div>
  );
}

function ExperienceCard({ job, index }: { job: typeof experience[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-5%' });
  const Icon = job.icon;

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    slate: 'bg-slate-50 text-slate-700 border-slate-200',
  };
  const dotMap: Record<string, string> = {
    blue: 'bg-blue-600 border-blue-200',
    indigo: 'bg-indigo-600 border-indigo-200',
    slate: 'bg-slate-500 border-slate-200',
  };
  const iconBgMap: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-600',
    indigo: 'bg-indigo-100 text-indigo-600',
    slate: 'bg-slate-100 text-slate-600',
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Timeline spine */}
      {index < experience.length - 1 && (
        <div className="absolute left-[11px] top-7 bottom-0 w-px bg-gradient-to-b from-slate-200 to-transparent" />
      )}
      {/* Timeline dot */}
      <div className={`absolute left-0 top-[22px] w-[22px] h-[22px] rounded-full border-4 border-white shadow-md ${dotMap[job.color]} ${job.current ? 'timeline-dot-active' : ''}`} />

      <GlowCard
        glowColor={job.color === 'indigo' ? 'purple' : 'blue'}
        customSize
        className="w-full p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBgMap[job.color]}`}>
              <Icon size={18} strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-slate-900 leading-snug">{job.title}</h3>
              <p className="text-slate-500 text-sm font-body font-medium mt-0.5">{job.company}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end sm:gap-1.5">
            {job.current && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full border border-green-200 font-body">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Current
              </span>
            )}
            <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border font-body ${colorMap[job.color]}`}>
              {job.type}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-4 text-xs text-slate-400 font-body">
          <span className="flex items-center gap-1.5">
            <MapPin size={12} />
            {job.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Zap size={12} />
            {job.period}
          </span>
        </div>

        <ul className="space-y-2">
          {job.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5 text-slate-600 text-sm font-body leading-relaxed">
              <ChevronRight size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />
              {b}
            </li>
          ))}
        </ul>
      </GlowCard>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="overflow-x-hidden bg-white/50 backdrop-blur-sm">

      {/* ── Floating Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 lg:px-12 py-4">
        <div className="absolute inset-0 bg-white/60 backdrop-blur-md border-b border-white/70" />
        <div className="relative flex items-center gap-2">
          <span className="font-heading text-xl font-bold tracking-tight text-slate-900">WKH</span>
          <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
        </div>
        <div className="relative hidden md:flex items-center gap-8">
          {['About', 'Experience', 'Skills', 'Contact'].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-body text-sm text-slate-500 hover:text-blue-600 transition-colors duration-200 font-medium cursor-pointer"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="relative hidden md:flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-sm font-semibold font-body rounded-xl hover:bg-blue-600 transition-colors duration-300 cursor-pointer"
        >
          Hire Me
          <ExternalLink size={13} />
        </a>
      </nav>

      {/* ── Hero ── */}
      <HeroSection />

      {/* ── About ── */}
      <section id="about" className="bg-white/40 backdrop-blur-md pt-28 pb-0 px-6 lg:px-16">
        <div className="max-w-3xl">
          {/* Heading — always visible, no FadeUp delay */}
          <SectionLabel text="About Me" />
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-8">
            Digital marketer with an{' '}
            <span className="blue-gradient-text">international edge.</span>
          </h2>
          {/* Bio — fades in */}
          <FadeUp delay={0.05}>
            <p className="text-slate-600 text-lg font-body leading-relaxed mb-5">
              I&apos;m Winston — a Digital Marketing &amp; Website Specialist with 3+ years of hands-on experience across property, 5-star hospitality, and website design, including full working experience in Melbourne, Australia.
            </p>
            <p className="text-slate-500 font-body leading-relaxed mb-8">
              Graduated from Monash University with a Bachelor of Business in Marketing &amp; Finance, I combine analytical thinking with creative execution — leading teams, running multi-platform campaigns, and consistently improving performance through data-driven insights.
            </p>
            <div className="flex flex-wrap gap-3 mb-16">
              {['Indonesian (Native)', 'English (Professional)'].map(lang => (
                <span key={lang} className="px-4 py-2 bg-white/60 text-slate-700 text-sm font-semibold font-body rounded-xl border border-slate-200">
                  {lang}
                </span>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Stats — full-width horizontal GlowCards ── */}
      <section className="bg-white/40 backdrop-blur-md pb-20 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const glowColors: ('blue' | 'purple' | 'blue' | 'purple')[] = ['blue', 'purple', 'blue', 'purple'];
            return (
              <FadeUp key={stat.label} delay={i * 0.1}>
                <GlowCard
                  glowColor={glowColors[i]}
                  customSize
                  className="w-full p-8 flex flex-col justify-between min-h-[200px] lg:min-h-[220px]"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-50/80 text-blue-600 flex items-center justify-center">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="font-heading text-5xl lg:text-6xl font-bold text-slate-900 mb-2 leading-none">{stat.value}</div>
                    <div className="text-slate-500 text-sm font-body tracking-wide">{stat.label}</div>
                  </div>
                </GlowCard>
              </FadeUp>
            );
          })}
        </div>
      </section>


      {/* ── Experience ── */}
      <section id="experience" className="bg-white/35 backdrop-blur-md py-24 px-6 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <FadeUp className="mb-16 text-center">
            <SectionLabel text="Work Experience" />
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Career journey
            </h2>
            <p className="text-slate-500 mt-4 text-lg font-body max-w-xl mx-auto">
              From 5-star hospitality to property marketing — a track record built across industries and continents.
            </p>
          </FadeUp>

          <div className="relative">
            {experience.map((job, i) => (
              <ExperienceCard key={i} job={job} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills: Lamp section ── */}
      <section id="skills">
        <LampContainer>
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: 'easeInOut' }}
            className="text-center px-4"
          >
            <p className="text-cyan-400/80 text-xs font-semibold tracking-[0.3em] uppercase font-body mb-4">My Expertise</p>
            <h2 className="font-heading text-5xl md:text-7xl font-bold bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
              Skills &amp; Tools
            </h2>
            <p className="text-slate-400 mt-4 text-base font-body max-w-md mx-auto leading-relaxed">
              A full-stack marketing toolkit — from paid media to pixel-perfect design.
            </p>
          </motion.div>
        </LampContainer>

        {/* Skill cards below lamp */}
        <div className="bg-slate-950 pb-24 px-6 lg:px-16">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillGroups.map((group, i) => {
              const Icon = group.icon;
              const headerMap: Record<string, string> = {
                blue: 'from-blue-600 to-blue-700',
                indigo: 'from-indigo-600 to-indigo-700',
                slate: 'from-slate-600 to-slate-700',
              };
              return (
                <FadeUp key={group.label} delay={i * 0.12}>
                  <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-colors duration-300">
                    <div className={`bg-gradient-to-br ${headerMap[group.color]} p-5 flex items-center gap-3`}>
                      <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                        <Icon size={17} className="text-white" strokeWidth={1.75} />
                      </div>
                      <h3 className="text-white font-semibold font-body text-base">{group.label}</h3>
                    </div>
                    <div className="p-5 flex flex-wrap gap-2">
                      {group.skills.map(skill => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 bg-white/5 text-slate-300 text-xs font-medium font-body rounded-lg border border-white/10 hover:bg-white/10 hover:text-white transition-colors duration-200 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Education ── */}
      <section className="bg-white/40 backdrop-blur-md py-24 px-6 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <FadeUp className="mb-12 text-center">
            <SectionLabel text="Education" />
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Academic background</h2>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="bg-white border border-slate-100 rounded-3xl p-8 md:p-12 shadow-[0_4px_40px_-8px_rgba(37,99,235,0.1)] flex flex-col md:flex-row items-start gap-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center flex-shrink-0 shadow-lg">
                <GraduationCap size={28} className="text-white" strokeWidth={1.75} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-slate-900">Monash University</h3>
                    <p className="text-blue-600 font-semibold font-body mt-1">Bachelor of Business — Marketing & Finance</p>
                  </div>
                  <span className="px-4 py-2 bg-green-50 text-green-700 text-sm font-semibold font-body rounded-xl border border-green-200 whitespace-nowrap self-start">
                    Graduated Sep 2023
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm font-body">
                  <MapPin size={14} />
                  Melbourne, Australia
                </div>
                <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 md:grid-cols-3 gap-4">
                  {['Marketing Strategy', 'Financial Analysis', 'Consumer Behaviour', 'Brand Management', 'Digital Marketing', 'Business Analytics'].map(s => (
                    <div key={s} className="flex items-center gap-2 text-slate-600 text-sm font-body">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="navy-gradient py-24 px-6 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <FadeUp>
            <p className="text-blue-300/80 text-xs font-semibold tracking-[0.3em] uppercase font-body mb-4">Get In Touch</p>
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Ready to grow<br />your business?
            </h2>
            <p className="text-slate-400 text-lg font-body leading-relaxed mb-12 max-w-xl mx-auto">
              Whether it&apos;s a marketing campaign, website redesign, or strategy consultation — let&apos;s talk about how I can help you reach your goals.
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <a
                href="mailto:Haryonowinston@gmail.com"
                className="flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold font-body text-base rounded-2xl transition-colors duration-300 cursor-pointer group"
              >
                <Mail size={18} />
                Haryonowinston@gmail.com
                <ExternalLink size={14} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="tel:+6285178118378"
                className="flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold font-body text-base rounded-2xl border border-white/20 transition-colors duration-300 cursor-pointer"
              >
                <Phone size={18} />
                0851 7811 8378
              </a>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              {[
                { icon: Megaphone, title: 'Digital Marketing', desc: 'SEO/SEM, paid social, email campaigns, and analytics-driven strategy.' },
                { icon: Globe, title: 'Website Design', desc: 'Responsive UI/UX design, wireframing, prototyping, and SEO on-page.' },
                { icon: BarChart2, title: 'Campaign Analytics', desc: 'Data analysis, KPI tracking, reporting, and ROI optimisation.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-white/20 transition-colors duration-300">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-4">
                    <Icon size={18} strokeWidth={1.75} />
                  </div>
                  <h4 className="text-white font-semibold font-body mb-2">{title}</h4>
                  <p className="text-slate-400 text-sm font-body leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-slate-950 py-8 px-6 lg:px-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-heading text-lg font-bold text-white">Winston Kresna Haryono</span>
            <div className="w-1 h-1 rounded-full bg-blue-500" />
          </div>
          <p className="text-slate-600 text-xs font-body tracking-wide">
            Digital Marketing & Website Specialist · Jakarta, Indonesia
          </p>
          <p className="text-slate-700 text-xs font-body">© 2026 All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
