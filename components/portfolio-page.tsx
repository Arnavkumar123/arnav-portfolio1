'use client';

import clsx from 'clsx';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  Briefcase,
  ChevronUp,
  Cloud,
  Code2,
  Download,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MoonStar,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  SunMedium,
  TabletSmartphone,
  Trophy,
  X,
  Zap
} from 'lucide-react';
import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' }
];

const heroStats = [
  { value: 3, label: 'Professional roles', suffix: '+' },
  { value: 6, label: 'Skill domains', suffix: '+' },
  { value: 3, label: 'Certifications', suffix: '' },
  { value: 1, label: 'Flagship healthcare app', suffix: '' }
];

const skillGroups = [
  {
    title: 'Programming',
    icon: Code2,
    skills: [
      { name: 'JavaScript', level: 88 },
      { name: 'Python', level: 82 }
    ]
  },
  {
    title: 'Frontend',
    icon: TabletSmartphone,
    skills: [
      { name: 'HTML', level: 96 },
      { name: 'CSS', level: 95 },
      { name: 'Next.js', level: 87 }
    ]
  },
  {
    title: 'Backend',
    icon: ShieldCheck,
    skills: [
      { name: 'Node.js', level: 84 },
      { name: 'MySQL', level: 81 }
    ]
  },
  {
    title: 'Mobile',
    icon: Rocket,
    skills: [{ name: 'Flutter', level: 96 }]
  },
  {
    title: 'Cloud',
    icon: Cloud,
    skills: [
      { name: 'Firebase', level: 85 },
      { name: 'Google Cloud Platform', level: 76 }
    ]
  },
  {
    title: 'Tools',
    icon: Layers3,
    skills: [
      { name: 'GitHub', level: 92 },
      { name: 'VS Code', level: 98 },
      { name: 'Android Studio', level: 90 }
    ]
  }
];

const education = [
  {
    institution: 'KIIT Deemed-to-be University',
    degree: 'Master of Computer Applications (MCA)',
    period: '2024 - Present'
  },
  {
    institution: 'Symbiosis International University',
    degree: 'Bachelor of Computer Applications (BCA)',
    period: '2020 - 2023'
  },
  {
    institution: 'Oriental College',
    degree: 'Science (12th)',
    period: '2018 - 2020'
  }
];

const experience = [
  {
    company: 'SMARTNEX Technologies, Bhubaneswar',
    role: 'Mobile Application Developer',
    period: 'June 2025 - Present',
    bullets: [
      'Developed healthcare mobile application UI using Flutter.',
      'Created doctor listings, appointment booking, patient dashboard, and healthcare support modules.',
      'Built responsive and user-friendly interfaces.'
    ]
  },
  {
    company: 'Amiure International Pvt. Ltd.',
    role: 'Mobile Application Developer',
    period: '2023 - 2024',
    bullets: [
      'Converted project requirements into technical solutions.',
      'Conducted code reviews.',
      'Developed unit tests and system testing processes.'
    ]
  },
  {
    company: 'Salahkaar Consultants',
    role: 'Software Development',
    period: '2022 - 2023',
    bullets: [
      'Worked on software development lifecycle activities.',
      'Participated in coding, debugging, testing, and feature implementation.'
    ]
  }
];

const certifications = [
  'Fundamentals of Digital Marketing (Google)',
  'UiPath RPA',
  'Red Hat System Administration I'
];

const achievements = [
  'Mobile Application Development Experience',
  'Healthcare App Development',
  'Flutter UI/UX Development',
  'Software Development Experience'
];

const projectFeatures = [
  'AI-powered medicine reminders',
  'Voice assistance',
  'Smart notifications',
  'Medication tracking',
  'Cross-platform Flutter development'
];

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kumar-arnav', icon: Linkedin },
  { label: 'Email', href: 'mailto:kumararnav2004@gmail.com', icon: Mail },
  { label: 'Phone', href: 'tel:+919661281988', icon: Phone }
];

function useCounter(target: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 1200;

    const tick = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return value;
}

function escapePdfText(value: string) {
  return value.replace(/[\\()]/g, '\\$&');
}

function buildResumePdf() {
  const lines = [
    'Arnav Kumar',
    'Software Developer | Flutter Developer | Mobile Application Developer',
    'Email: kumararnav2004@gmail.com',
    'Phone: +91 9661281988',
    'Location: Patna, Bihar',
    '',
    'Summary',
    'Software Developer and Mobile Application Developer focused on modern mobile and web experiences.',
    'Education',
    'MCA - KIIT Deemed-to-be University (2024 - Present)',
    'BCA - Symbiosis International University (2020 - 2023)',
    'Science (12th) - Oriental College (2018 - 2020)',
    'Experience',
    'SMARTNEX Technologies - Mobile Application Developer',
    'Amiure International Pvt. Ltd. - Mobile Application Developer',
    'Salahkaar Consultants - Software Development',
    'Skills',
    'Flutter, Next.js, Node.js, JavaScript, Python, Firebase, MySQL, GitHub, Android Studio'
  ];

  const content = `BT
/F1 18 Tf
20 TL
72 740 Td
${lines
  .map((line, index) => `${index === 0 ? '' : 'T* '}${line ? `(${escapePdfText(line)}) Tj` : ''}`)
  .join('\n')}
ET`;

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${content.length} >>\nstream\n${content}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = ['0000000000 65535 f '];

  objects.forEach((object) => {
    offsets.push(`${String(pdf.length).padStart(10, '0')} 00000 n `);
    pdf += object;
  });

  const xrefOffset = pdf.length;
  pdf += `xref
0 ${objects.length + 1}
${offsets.join('\n')}
trailer
<< /Size ${objects.length + 1} /Root 1 0 R >>
startxref
${xrefOffset}
%%EOF`;

  return pdf;
}

function sectionClasses(isVisible: boolean) {
  return clsx(
    'scroll-mt-28 transition-all duration-700 ease-out',
    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
  );
}

function SectionHeading({
  kicker,
  title,
  description
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="section-kicker text-xs font-semibold text-brand-600">{kicker}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base">{description}</p>
    </div>
  );
}

function StatCard({
  label,
  value,
  suffix,
  active
}: {
  label: string;
  value: number;
  suffix: string;
  active: boolean;
}) {
  const count = useCounter(value, active);

  return (
    <div className="glass-card rounded-3xl p-5 text-left transition-transform duration-300 hover:-translate-y-1">
      <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-[var(--foreground)] sm:text-4xl">
        {count}
        {suffix}
      </p>
    </div>
  );
}

function SkillCard({
  title,
  icon: Icon,
  skills,
  visible
}: {
  title: string;
  icon: typeof Code2;
  skills: Array<{ name: string; level: number }>;
  visible: boolean;
}) {
  return (
    <div className="glass-card rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-violet-500 text-white shadow-soft">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-[var(--foreground)]">{title}</h3>
          <p className="text-sm text-[var(--muted)]">{skills.length} technologies</p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {skills.map((skill, index) => (
          <div key={skill.name}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-[var(--foreground)]">{skill.name}</span>
              <span className="text-[var(--muted)]">{skill.level}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200/80">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-500 via-secondary to-accent transition-all duration-1000 ease-out"
                style={{
                  width: visible ? `${skill.level}%` : '0%',
                  transitionDelay: `${index * 120}ms`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PortfolioPage() {
  const [theme, setTheme] = useState<Theme>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [visibleSections, setVisibleSections] = useState<Set<string>>(() => new Set(['home']));

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('arnav-portfolio-theme') as Theme | null;
    const initialTheme: Theme = storedTheme === 'dark' ? 'dark' : 'light';

    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('arnav-portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const updateScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(progress);
      setShowBackToTop(window.scrollY > 420);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const observed = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const id = entry.target.getAttribute('id');
          if (!id) return;

          setVisibleSections((current) => {
            const next = new Set(current);
            next.add(id);
            return next;
          });

          if (entry.intersectionRatio >= 0.45) {
            setActiveSection(id);
          }
        });
      },
      { threshold: [0.2, 0.35, 0.45, 0.6, 0.8] }
    );

    observed.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const resumeActive = visibleSections.has('home');
  const aboutVisible = visibleSections.has('about');
  const educationVisible = visibleSections.has('education');
  const experienceVisible = visibleSections.has('experience');
  const skillsVisible = visibleSections.has('skills');
  const projectsVisible = visibleSections.has('projects');
  const certificationsVisible = visibleSections.has('certifications');
  const achievementsVisible = visibleSections.has('achievements');
  const contactVisible = visibleSections.has('contact');

  const handleDownloadResume = () => {
    const pdf = buildResumePdf();
    const blob = new Blob([pdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Arnav-Kumar-Resume.pdf';
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleThemeToggle = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="relative overflow-x-hidden">
      <div
        className="fixed left-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-brand-500 via-secondary to-accent transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="group flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-secondary to-accent text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
              <span className="text-sm font-bold">AK</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-[var(--foreground)]">Arnav Kumar</p>
              <p className="text-xs text-[var(--muted)]">Software Developer</p>
            </div>
          </a>

          <nav className="ml-auto hidden items-center gap-1 rounded-full border border-white/70 bg-white/70 p-1 shadow-[0_10px_30px_rgba(15,23,42,0.05)] lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={clsx(
                  'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
                  activeSection === item.id
                    ? 'bg-brand-600 text-white shadow-soft'
                    : 'text-[var(--muted)] hover:bg-slate-100 hover:text-[var(--foreground)]'
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button
              type="button"
              onClick={handleThemeToggle}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/80 text-[var(--foreground)] shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition-transform duration-300 hover:-translate-y-0.5"
              aria-label="Toggle theme"
              aria-pressed={theme === 'dark'}
            >
              {theme === 'light' ? <MoonStar className="h-5 w-5" /> : <SunMedium className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={handleDownloadResume}
              className="hidden items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-600 via-secondary to-accent px-5 py-3 text-sm font-semibold text-white shadow-soft transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/80 text-[var(--foreground)] shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition-transform duration-300 hover:-translate-y-0.5 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-white/60 bg-white/85 px-4 py-4 backdrop-blur-2xl lg:hidden">
            <div className="mx-auto grid max-w-7xl gap-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={clsx(
                    'rounded-2xl px-4 py-3 text-sm font-medium transition-colors',
                    activeSection === item.id ? 'bg-brand-600 text-white' : 'bg-slate-50 text-[var(--foreground)] hover:bg-slate-100'
                  )}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  handleDownloadResume();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-600 via-secondary to-accent px-4 py-3 text-sm font-semibold text-white shadow-soft"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>
            </div>
          </div>
        ) : null}
      </header>

      <main className="relative mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <section
          id="home"
          data-reveal
          className={clsx(
            'scroll-mt-28 rounded-[2rem] border border-white/60 bg-white/40 px-5 py-10 shadow-[0_30px_100px_rgba(15,23,42,0.08)] backdrop-blur-2xl sm:px-8 sm:py-14 lg:px-12 lg:py-16',
            sectionClasses(resumeActive)
          )}
        >
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Person',
                name: 'Arnav Kumar',
                jobTitle: 'Software Developer and Mobile Application Developer',
                url: 'https://example.com',
                email: 'kumararnav2004@gmail.com',
                telephone: '+91 9661281988',
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Patna',
                  addressRegion: 'Bihar',
                  addressCountry: 'IN'
                }
              })
            }}
          />

          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 text-sm font-medium text-[var(--foreground)] shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
                <Sparkles className="h-4 w-4 text-brand-600" />
                Available for product teams, startups, and MNCs
              </div>

              <div className="space-y-5">
                <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-7xl">
                  Arnav Kumar
                </h1>
                <p className="max-w-3xl text-lg font-medium text-brand-700 sm:text-xl lg:text-2xl">
                  Software Developer | Flutter Developer | Mobile Application Developer
                </p>
                <p className="max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                  Building modern mobile and web applications with a focus on performance, usability, and innovation.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-600 via-secondary to-accent px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </button>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-6 py-3.5 text-sm font-semibold text-[var(--foreground)] shadow-[0_12px_30px_rgba(15,23,42,0.05)] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Contact Me
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {heroStats.map((stat) => (
                  <StatCard
                    key={stat.label}
                    label={stat.label}
                    value={stat.value}
                    suffix={stat.suffix}
                    active={resumeActive}
                  />
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="absolute -left-4 top-8 h-24 w-24 rounded-full bg-brand-500/20 blur-3xl" />
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />

              <div className="glass-card-strong relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.9),transparent_46%)]" />
                <div className="relative mx-auto flex max-w-[340px] flex-col items-center gap-6">
                  <div className="relative">
                    <div className="absolute -inset-3 animate-[glowPulse_3.5s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-brand-500/30 via-secondary/30 to-accent/30 blur-xl" />
                    <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.88),rgba(255,255,255,0.58))] shadow-[0_20px_60px_rgba(79,70,229,0.14)]">
                      <div className="absolute inset-5 rounded-full bg-[linear-gradient(135deg,rgba(79,70,229,0.18),rgba(139,92,246,0.14),rgba(255,255,255,0.95))]" />
                      <div className="absolute left-6 top-10 h-10 w-10 rounded-full bg-brand-500/20 blur-[2px]" />
                      <div className="absolute right-8 top-16 h-14 w-14 rounded-full bg-accent/20 blur-[2px]" />
                      <div className="absolute bottom-10 left-12 h-12 w-12 rounded-full bg-secondary/15 blur-[2px]" />

                      <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/80 bg-white/80 shadow-soft">
                        <div className="absolute inset-0 animate-[float_6s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(79,70,229,0.18),transparent_42%),radial-gradient(circle_at_70%_70%,rgba(139,92,246,0.2),transparent_35%)]" />
                        <div className="absolute inset-5 rounded-full border border-brand-100/80 bg-white/75" />
                        <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(79,70,229,0.95),rgba(99,102,241,0.92),rgba(139,92,246,0.92))] text-white shadow-soft">
                          <span className="text-4xl font-bold tracking-tight">AK</span>
                          <span className="mt-1 text-[11px] uppercase tracking-[0.36em] text-white/80">Profile</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid w-full gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/70 bg-white/75 p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
                      <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">Focus</p>
                      <p className="mt-2 font-semibold text-[var(--foreground)]">Flutter, Next.js, Firebase</p>
                    </div>
                    <div className="rounded-2xl border border-white/70 bg-white/75 p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
                      <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">Current stack</p>
                      <p className="mt-2 font-semibold text-[var(--foreground)]">Mobile + Web Product Builder</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 left-4 rounded-2xl border border-white/70 bg-white/85 px-4 py-3 shadow-soft">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Star className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">Recruiter ready</p>
                    <p className="text-xs text-[var(--muted)]">Premium, responsive, and SEO-friendly</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          data-reveal
          className={clsx('mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]', sectionClasses(aboutVisible))}
        >
          <div className="glass-card rounded-[2rem] p-6 sm:p-8">
            <SectionHeading
              kicker="About Me"
              title="Developer with a product mindset."
              description="I create user-friendly digital solutions for mobile and web, focusing on clean interfaces, dependable interactions, and experiences that feel fast from the first tap."
            />
            <div className="mt-6 space-y-4">
              <p className="text-sm leading-7 text-[var(--muted)] sm:text-base">
                I am a Software Developer and Mobile Application Developer passionate about building user-friendly digital solutions. I enjoy creating mobile and web applications that improve user experiences and solve real-world problems. My goal is to continuously learn new technologies and contribute to impactful projects.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  'Focused on Flutter UI and responsive design',
                  'Experienced in healthcare-oriented product work',
                  'Comfortable with frontend, backend, and cloud workflows',
                  'Enjoys learning modern technologies and improving usability'
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3 rounded-2xl bg-white/70 p-4">
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    <p className="text-sm leading-6 text-[var(--foreground)]">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card rounded-[2rem] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--foreground)]">Based in Patna, Bihar</p>
                <p className="text-sm text-[var(--muted)]">Open to opportunities across India and remote-friendly teams.</p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Product focus',
                  body: 'Clean, thoughtful interfaces that help users complete tasks quickly and confidently.'
                },
                {
                  title: 'Engineering style',
                  body: 'Modern component-driven development with attention to responsiveness, speed, and maintainability.'
                },
                {
                  title: 'Collaboration',
                  body: 'Comfortable working with requirements, reviews, testing, and feature delivery.'
                },
                {
                  title: 'Mindset',
                  body: 'Always learning, improving, and turning feedback into stronger product outcomes.'
                }
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/70 bg-white/70 p-5">
                  <p className="text-sm font-semibold text-[var(--foreground)]">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" data-reveal className={clsx('mt-8', sectionClasses(educationVisible))}>
          <div className="glass-card rounded-[2rem] p-6 sm:p-8">
            <SectionHeading
              kicker="Education"
              title="Academic foundation shaped around software and systems."
              description="A structured educational path that complements practical experience in software development and mobile application work."
            />

            <div className="mt-8 grid gap-4">
              {education.map((item, index) => (
                <div
                  key={item.institution}
                  className="group rounded-3xl border border-white/70 bg-white/70 p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent text-white shadow-soft">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-semibold text-[var(--foreground)]">{item.institution}</h3>
                          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                            {index + 1}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[var(--muted)]">{item.degree}</p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-brand-700">{item.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" data-reveal className={clsx('mt-8', sectionClasses(experienceVisible))}>
          <div className="glass-card rounded-[2rem] p-6 sm:p-8">
            <SectionHeading
              kicker="Experience"
              title="Hands-on product work across mobile and software development."
              description="Experience across healthcare, consulting, and software delivery with a strong emphasis on build quality and polished interfaces."
            />

            <div className="mt-8 space-y-4">
              {experience.map((item, index) => (
                <div
                  key={item.company}
                  className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/75 p-5 shadow-[0_12px_30px_rgba(15,23,42,0.05)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-brand-500 via-secondary to-accent" />
                  <div className="pl-4">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                          <Briefcase className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-semibold text-[var(--foreground)]">{item.company}</h3>
                            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                              Role {index + 1}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-medium text-brand-700">{item.role}</p>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-[var(--muted)]">{item.period}</p>
                    </div>

                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 rounded-2xl bg-white/70 p-4 text-sm leading-6 text-[var(--foreground)]">
                          <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                            <Zap className="h-3.5 w-3.5" />
                          </div>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" data-reveal className={clsx('mt-8', sectionClasses(skillsVisible))}>
          <div className="glass-card rounded-[2rem] p-6 sm:p-8">
            <SectionHeading
              kicker="Skills"
              title="Practical stack across mobile, frontend, backend, cloud, and tools."
              description="Skill bars provide a fast visual scan for recruiters while still keeping the portfolio elegant and lightweight."
            />

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {skillGroups.map((group) => (
                <SkillCard key={group.title} title={group.title} icon={group.icon} skills={group.skills} visible={skillsVisible} />
              ))}
            </div>
          </div>
        </section>

        <section id="projects" data-reveal className={clsx('mt-8', sectionClasses(projectsVisible))}>
          <div className="glass-card rounded-[2rem] p-6 sm:p-8">
            <SectionHeading
              kicker="Projects"
              title="Featured project built for real-world healthcare interactions."
              description="A product-style case study card keeps the focus on the problem solved, the design quality, and the technical stack used to build it."
            />

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[linear-gradient(135deg,rgba(79,70,229,0.12),rgba(255,255,255,0.86),rgba(139,92,246,0.12))] p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.85),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.12),transparent_30%)]" />
                <div className="relative flex h-64 items-center justify-center rounded-[1.5rem] border border-white/70 bg-white/70">
                  <div className="absolute left-5 top-5 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white shadow-soft">
                    Featured Project
                  </div>
                  <div className="absolute bottom-5 left-5 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-soft">
                    <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">RxTick</p>
                    <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">AI Pill Reminder Assistant</p>
                  </div>
                  <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/85 text-brand-600 shadow-soft">
                    <TabletSmartphone className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 via-secondary to-accent text-white shadow-soft">
                      <span className="text-3xl font-bold">Rx</span>
                    </div>
                    <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--muted)]">
                      Cross-platform healthcare app concept focused on reminders, voice support, and medication tracking.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                      <BrainCircuit className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-[var(--foreground)]">RxTick - AI Pill Reminder Assistant</h3>
                      <p className="text-sm text-[var(--muted)]">Healthcare mobile application built in Flutter</p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                    Developed a cross-platform healthcare mobile application that helps users manage medications using AI-powered reminders, voice commands, smart scheduling, and medication tracking.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {projectFeatures.map((feature) => (
                      <div key={feature} className="flex items-center gap-3 rounded-2xl bg-white/75 p-4 text-sm text-[var(--foreground)]">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                          <BadgeCheck className="h-3.5 w-3.5" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-600 via-secondary to-accent px-5 py-3 text-sm font-semibold text-white shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="certifications" data-reveal className={clsx('mt-8', sectionClasses(certificationsVisible))}>
          <div className="glass-card rounded-[2rem] p-6 sm:p-8">
            <SectionHeading
              kicker="Certifications"
              title="Validation across digital marketing, automation, and systems."
              description="A concise set of certifications that adds breadth to the development profile."
            />

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {certifications.map((cert) => (
                <div key={cert} className="rounded-3xl border border-white/70 bg-white/75 p-5 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent text-white shadow-soft">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold leading-6 text-[var(--foreground)]">{cert}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="achievements" data-reveal className={clsx('mt-8', sectionClasses(achievementsVisible))}>
          <div className="glass-card rounded-[2rem] p-6 sm:p-8">
            <SectionHeading
              kicker="Achievements"
              title="Experience markers that make the profile easy to scan."
              description="These highlights make the portfolio recruiter-friendly by surfacing the strongest value signals first."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {achievements.map((item) => (
                <div key={item} className="rounded-3xl border border-white/70 bg-white/75 p-5 text-sm font-medium text-[var(--foreground)] shadow-[0_12px_30px_rgba(15,23,42,0.05)] transition-transform duration-300 hover:-translate-y-1">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" data-reveal className={clsx('mt-8', sectionClasses(contactVisible))}>
          <div className="glass-card rounded-[2rem] p-6 sm:p-8">
            <SectionHeading
              kicker="Contact"
              title="Let’s build something polished and useful."
              description="Open to opportunities where modern mobile and web development can make a real impact."
            />

            <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-[2rem] border border-white/70 bg-white/75 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Get in touch</p>
                    <p className="mt-1 text-2xl font-semibold text-[var(--foreground)]">Arnav Kumar</p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    { label: 'Email', value: 'kumararnav2004@gmail.com', href: 'mailto:kumararnav2004@gmail.com' },
                    { label: 'Phone', value: '+91 9661281988', href: 'tel:+919661281988' },
                    { label: 'Location', value: 'Patna, Bihar', href: 'https://www.google.com/maps/search/Patna,+Bihar' },
                    { label: 'LinkedIn', value: 'linkedin.com/in/kumar-arnav', href: 'https://www.linkedin.com/in/kumar-arnav' }
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.label === 'Location' ? '_blank' : undefined}
                      rel={item.label === 'Location' ? 'noreferrer' : undefined}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{item.label}</p>
                        <p className="mt-1 font-medium text-[var(--foreground)]">{item.value}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-brand-600" />
                    </a>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-600 via-secondary to-accent px-5 py-3 text-sm font-semibold text-white shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </button>
                  <a
                    href="#home"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Back to Top
                    <ChevronUp className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/70 bg-[linear-gradient(135deg,rgba(79,70,229,0.12),rgba(255,255,255,0.88),rgba(139,92,246,0.1))] p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.label === 'LinkedIn' ? '_blank' : undefined}
                        rel={item.label === 'LinkedIn' ? 'noreferrer' : undefined}
                        className="group rounded-3xl border border-white/80 bg-white/80 p-5 shadow-[0_12px_30px_rgba(15,23,42,0.05)] transition-transform duration-300 hover:-translate-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-transform duration-300 group-hover:scale-105">
                            <Icon className="h-5 w-5" />
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </div>
                        <p className="mt-4 text-sm uppercase tracking-[0.24em] text-[var(--muted)]">{item.label}</p>
                        <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">{item.label}</p>
                      </a>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-[1.5rem] border border-white/70 bg-white/75 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">What recruiters get</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {[
                      'Responsive, premium visual presentation',
                      'Strong mobile development signal',
                      'Clear experience and education hierarchy',
                      'Fast-loading one-page structure'
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl bg-white/85 p-4 text-sm text-[var(--foreground)]">
                        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                          <Star className="h-3.5 w-3.5" />
                        </div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-8 flex flex-col gap-4 border-t border-white/60 pt-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Arnav Kumar. Built for recruiters, startups, and product teams.</p>
          <p>Designed with smooth glassmorphism, responsive layouts, and modern motion.</p>
        </footer>
      </main>

      <div className="fixed bottom-5 left-5 z-40 hidden flex-col gap-3 md:flex">
        {socialLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.label === 'LinkedIn' ? '_blank' : undefined}
              rel={item.label === 'LinkedIn' ? 'noreferrer' : undefined}
              className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-white/80 bg-white/85 text-[var(--foreground)] shadow-soft transition-transform duration-300 hover:-translate-y-1"
              aria-label={item.label}
            >
              <Icon className="h-4 w-4 text-brand-600 transition-transform duration-300 group-hover:scale-110" />
            </a>
          );
        })}
      </div>

      {showBackToTop ? (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-brand-600 via-secondary to-accent text-white shadow-soft transition-transform duration-300 hover:-translate-y-1"
          aria-label="Back to top"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      ) : null}
    </div>
  );
}
