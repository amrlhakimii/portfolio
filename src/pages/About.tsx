import { useState, useEffect, useRef, useLayoutEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { PlayingCard, JokerCard, CardBack, type Suit } from '../components/PlayingCard'
import SectionLabel from '../components/SectionLabel'
import FullStory from '../components/FullStory'
import { SOCIALS } from '../components/socials'
import {
  FlipCard,
  FloatingSuits,
  LetterRise,
  Parallax,
  Reveal,
  RoleSwap,
  Spotlight,
  Stagger,
  StaggerItem,
  WordReveal,
} from '../components/magic'
import { useMediaQuery } from '../hooks/useMediaQuery'

const MONO = 'ui-monospace, Consolas, monospace'
const EASE = [0.2, 0, 0, 1] as const

const STATS = [
  { value: '7+',   label: 'yrs freelancing' },
  { value: '2',    label: 'businesses' },
  { value: '3',    label: 'active projects' },
  { value: '3.76', label: 'cgpa' },
]

// Stat: label, figure. The figure counts up once when it scrolls into view.
function AnimatedStat({ value, label }: { value: string; label: string }) {
  const [display, setDisplay] = useState('0')
  const ref = useRef<HTMLDivElement>(null)
  const animated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true
        if (reduce) { setDisplay(value); return }
        const numeric = parseFloat(value.replace(/[^0-9.]/g, ''))
        const suffix = value.replace(/[0-9.]/g, '')
        const isDecimal = value.includes('.')
        const duration = 1400
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          const current = numeric * eased
          setDisplay((isDecimal ? current.toFixed(2) : Math.round(current).toString()) + suffix)
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="space-y-1">
      <p className="font-serif tabular-nums" style={{ color: 'var(--gold)', fontSize: 'clamp(2.5rem, 6vw, 4rem)', lineHeight: 1, letterSpacing: '-0.03em' }}>{display}</p>
      <p className="text-xs text-[var(--muted)]" style={{ fontFamily: MONO }}>{label}</p>
    </div>
  )
}

const terminal = [
  { prompt: '$ whoami',      out: 'amirul hakimi — cs graduate · full-stack dev · designer · photographer' },
  { prompt: '$ cat role.txt', out: 'Cybersecurity Technologist - Advanced @ ExxonMobil since 14 Dec 2026 · previously Software Engineer @ Workforce AI, The Access Group' },
  { prompt: '$ cat building.txt', out: 'SOC Detection Lab · Dewasa 101 (AWS infra) · QR Attendance FYP · VoltaList · PapVision (freelance) · Blugrafix · more side projects' },
  { prompt: '$ cat open_to.txt', out: 'cybersecurity · AI engineering · full-stack freelance · freelance design · photography gigs' },
]

// Logo-only stack — [file in /public/skills, label for alt/title]
const STACK_NAME: Record<string, string> = {
  react: 'React / React Native', typescript: 'TypeScript', javascript: 'JavaScript', nodejs: 'Node.js',
  csharp: 'C#', dotnetcore: '.NET / ASP.NET Core / EF Core', python: 'Python', java: 'Java',
  cplusplus: 'C++', php: 'PHP', mysql: 'MySQL', sqlserver: 'SQL Server', firebase: 'Firebase',
  supabase: 'Supabase', expo: 'Expo', databricks: 'Databricks', linux: 'Linux',
  tailwindcss: 'TailwindCSS', vite: 'Vite', git: 'Git', github: 'GitHub', githubactions: 'GitHub Actions',
  githubcopilot: 'GitHub Copilot', docker: 'Docker', azure: 'Microsoft Azure', azuredevops: 'Azure DevOps',
  aws: 'AWS', terraform: 'Terraform', reactrouter: 'React Router', framermotion: 'Framer Motion', gsap: 'GSAP',
  jwt: 'JWT', splunk: 'Splunk', wireshark: 'Wireshark', powershell: 'PowerShell',
  photoshop: 'Photoshop', illustrator: 'Illustrator', affinity: 'Affinity Designer', premiere: 'Premiere Pro',
  davinci: 'DaVinci Resolve', lightroom: 'Lightroom', figma: 'Figma', canva: 'Canva', aftereffects: 'After Effects',
}

const STACK_GROUPS: { label: string; files: string[] }[] = [
  { label: 'Frontend', files: ['react', 'typescript', 'javascript', 'tailwindcss', 'vite', 'reactrouter', 'framermotion', 'gsap', 'expo'] },
  { label: 'Backend and data', files: ['nodejs', 'csharp', 'dotnetcore', 'python', 'java', 'cplusplus', 'php', 'mysql', 'sqlserver', 'firebase', 'supabase', 'databricks', 'jwt'] },
  { label: 'Cloud and DevOps', files: ['git', 'github', 'githubactions', 'githubcopilot', 'docker', 'azure', 'azuredevops', 'aws', 'terraform', 'linux'] },
  { label: 'Security', files: ['splunk', 'wireshark', 'powershell'] },
  { label: 'Creative', files: ['photoshop', 'illustrator', 'affinity', 'premiere', 'davinci', 'lightroom', 'figma', 'canva', 'aftereffects'] },
]

const ROLES = ['Cybersecurity', 'Full-stack dev', 'Photographer', 'Videographer', 'Editor', 'Graphic designer', 'AI engineering']

const SWAP = ['an engineer.', 'a defender.', 'a photographer.', 'a designer.', 'all of it.']

const HAND: { rank: string; suit: Suit; title: string; desc: string }[] = [
  { rank: 'Q', suit: '♥', title: 'Photography', desc: 'Weddings, events, products, corporate shoots' },
  { rank: 'J', suit: '♦', title: 'Graphic design', desc: 'Branding, social media, print, jersey artwork' },
  { rank: 'K', suit: '♣', title: 'Full-stack dev', desc: 'React, TypeScript, Node.js, Supabase, Firebase. Web or mobile, end to end' },
  { rank: '10', suit: '♠', title: 'AI engineering', desc: 'Prompt engineering, LLM integration, AI-powered workflows' },
  { rank: 'A', suit: '♠', title: 'Cybersecurity', desc: 'Detection rules, log analysis, security-minded builds' },
]

const HAND_ROTATE = [-15, -9, -3, 3, 9, 15]

const TEASER_PROJECTS = [
  { title: 'Dewasa 101', note: 'Personal finance tracker, AWS infra from scratch', image: '/projects/dewasa.png' },
  { title: 'Hootang', note: 'Expense and IOU tracker, installable PWA', image: '/projects/hootang.png' },
  { title: 'myRoda', note: 'Vehicle maintenance and fuel tracker', image: '/projects/myroda.png' },
]

const TEASER_PHOTOS = [
  { src: '/1.png', speed: 1.2 },
  { src: '/3.png', speed: -0.6 },
  { src: '/5.png', speed: 1.6 },
  { src: '/6.png', speed: -1 },
]

const ACTS = [
  { n: '01', title: 'Engineering', body: 'React, TypeScript, C# and .NET, shipped through Docker and Azure. I joined Access as an Associate Project Coordinator and moved into real engineering work.' },
  { n: '02', title: 'Security', body: 'Cybersecurity Technologist at ExxonMobil since December 2026. A home SOC lab with Sigma and Splunk rules, mapped to MITRE ATT&CK and checked in Python.' },
  { n: '03', title: 'Creative', body: 'Photographer since 2018, video editor, and founder of Blugrafix, my graphic design and jersey printing business.' },
]

// ── Hero: a full-screen red stage that pins, then shrinks away as you scroll ──
function Hero() {
  const ref = useRef<HTMLElement>(null)
  const desktop = useMediaQuery('(min-width: 768px)')
  const reduce = useReducedMotion()
  const pinned = desktop && !reduce
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86])
  const radius = useTransform(scrollYProgress, [0, 1], [0, 48])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -140])
  const contentOpacity = useTransform(scrollYProgress, [0.35, 1], [1, 0])
  const leftX = useTransform(scrollYProgress, [0, 1], [-70, -520])
  const rightX = useTransform(scrollYProgress, [0, 1], [70, 520])
  const leftRot = useTransform(scrollYProgress, [0, 1], [-12, -70])
  const rightRot = useTransform(scrollYProgress, [0, 1], [12, 70])

  const enter = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } }

  return (
    <section ref={ref} className="full-bleed -mt-8 sm:-mt-12 relative md:h-[180vh]">
      <div className="md:sticky md:top-0 md:h-screen md:overflow-hidden">
        <motion.div
          className="on-red relative md:h-full overflow-hidden flex items-center"
          style={pinned ? { scale, borderRadius: radius } : undefined}
        >
          <Spotlight />
          <FloatingSuits progress={scrollYProgress} />

          <motion.div
            className="relative z-10 w-full max-w-[960px] mx-auto px-4 py-14 sm:py-20 md:pt-6 md:pb-32 flex flex-col md:flex-row md:items-center gap-8 sm:gap-12"
            style={pinned ? { y: contentY, opacity: contentOpacity } : undefined}
          >
            <div className="relative z-20 flex-1 space-y-5 sm:space-y-6 min-w-0">
              <motion.p className="text-xs" style={{ fontFamily: MONO, color: 'var(--muted)' }} {...enter(0.1)}>
                <span style={{ color: 'var(--accent)' }}>//</span> portfolio 2026 · nothing up my sleeve
              </motion.p>

              <div className="space-y-4">
                <h1 className="font-serif" style={{ fontSize: 'clamp(3rem, 13vw, 8rem)', fontWeight: 500, lineHeight: 0.92, letterSpacing: '-0.04em', color: 'var(--text-pri)' }}>
                  <LetterRise text="Amirul" delay={0.15} />
                  <span className="flex items-baseline">
                    <LetterRise text="Hakimi" delay={0.4} />
                    <motion.span
                      style={{ color: 'var(--gold-on-red)' }}
                      initial={reduce ? false : { opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.95, ease: [0.3, 1.6, 0.5, 1] }}
                    >
                      .
                    </motion.span>
                  </span>
                </h1>
                <motion.p className="text-base sm:text-lg text-[var(--text-sec)] max-w-prose" {...enter(0.7)}>
                  Software engineer turned cybersecurity technologist in Malaysia. I also design, shoot and edit.
                </motion.p>
              </div>

              <motion.p className="text-sm text-[var(--text-sec)]" {...enter(0.8)}>{ROLES.join(' · ')}</motion.p>

              <motion.div {...enter(0.9)}>
                <Link
                  to="/career"
                  className="inline-flex items-center gap-3 max-w-full rounded-xl border border-[var(--border)] hover:border-[var(--border-hover)] bg-[rgba(var(--border-rgb),0.12)] p-2.5 pr-4 transition-colors duration-150"
                >
                  <span className="w-11 h-11 rounded-lg bg-white flex items-center justify-center shrink-0 overflow-hidden" aria-hidden="true">
                    <img src="/logos/exxonmobil.svg" alt="" className="w-full h-full object-contain p-1" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base font-medium leading-snug text-[var(--text-pri)]">Now at ExxonMobil</span>
                    <span className="block text-sm leading-snug text-[var(--text-sec)]">
                      Cybersecurity Technologist - Advanced, since 14 Dec 2026
                    </span>
                  </span>
                </Link>
              </motion.div>

              <motion.div className="flex items-center gap-3 flex-wrap" {...enter(1)}>
                <a
                  href="mailto:amirulxhakimi@gmail.com"
                  className="px-5 py-2.5 rounded-lg text-sm font-medium transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
                  style={{ background: 'var(--accent-fill)', color: 'var(--on-accent)' }}
                >
                  Email me
                </a>
                <a
                  href="/AmirulHakimiCV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg text-sm text-[var(--text-pri)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors duration-150"
                >
                  Open CV
                </a>
                <div className="flex items-center gap-1">
                  {SOCIALS.map(({ label, href, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-sec)] hover:text-[var(--text-pri)] hover:bg-[rgba(var(--border-rgb),0.15)] transition-colors duration-150"
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="shrink-0 w-full md:w-64 space-y-3">
              <div className="relative">
                {/* Two face-down cards peek out from behind the photo, then fly off as you scroll. */}
                {pinned && (
                  <>
                    <motion.div className="absolute inset-y-6 inset-x-4" style={{ x: leftX, rotate: leftRot }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.6 }}>
                      <CardBack className="w-full h-full !rounded-2xl" />
                    </motion.div>
                    <motion.div className="absolute inset-y-6 inset-x-4" style={{ x: rightX, rotate: rightRot }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }}>
                      <CardBack className="w-full h-full !rounded-2xl" />
                    </motion.div>
                  </>
                )}
                <motion.div
                  className="relative rounded-2xl overflow-hidden border border-[var(--border)] h-64 sm:h-80 md:h-[24rem]"
                  initial={reduce ? false : { opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
                  style={{ transformPerspective: 1000 }}
                >
                  <img src="/avatar.jpg" alt="Amirul Hakimi" className="w-full h-full object-cover object-top" />
                </motion.div>
              </div>
              <motion.div className="space-y-2" {...enter(1.2)}>
                {[
                  { src: '/arsenal.png', alt: 'Arsenal', title: 'Arsenal FC', sub: 'Die-hard gooner' },
                  { src: '/merccedes.png', alt: 'Mercedes', title: 'Mercedes AMG F1', sub: 'Silver arrows' },
                ].map(({ src, alt, title, sub }) => (
                  <div key={title} className="flex items-center gap-3">
                    <span className="w-9 h-7 rounded bg-white flex items-center justify-center shrink-0">
                      <img src={src} alt={alt} className="w-6 h-4 object-contain" />
                    </span>
                    <p className="text-xs text-[var(--text-pri)]">{title}<span className="text-[var(--muted)]"> · {sub}</span></p>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}

// ── Selected work: pins, then slides sideways while you scroll down ──────────
function WorkTrack() {
  const ref = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const ro = new ResizeObserver(() => setDistance(Math.max(0, track.scrollWidth - window.innerWidth)))
    ro.observe(track)
    return () => ro.disconnect()
  }, [])

  const header = (
    <div className="flex items-baseline justify-between gap-4">
      <SectionLabel>Selected work</SectionLabel>
      <Link to="/projects" className="text-xs text-[var(--text-sec)] hover:text-[var(--accent)] transition-colors duration-150">All projects →</Link>
    </div>
  )

  if (reduce) {
    return (
      <section className="space-y-6">
        {header}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {TEASER_PROJECTS.map((p) => <ProjectCard key={p.title} {...p} />)}
        </div>
      </section>
    )
  }

  return (
    <section ref={ref} className="full-bleed relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center gap-8 pb-24">
        <div className="max-w-[960px] w-full mx-auto px-4 space-y-4">
          {header}
          <h2 className="font-serif" style={{ fontSize: 'clamp(2.25rem, 6vw, 4rem)', lineHeight: 1, letterSpacing: '-0.03em', fontWeight: 500 }}>
            Things I pulled out of the hat<span style={{ color: 'var(--accent)' }}>.</span>
          </h2>
        </div>
        <motion.div ref={trackRef} style={{ x }} className="flex gap-6 w-max px-[max(1rem,calc(50vw-464px))]">
          {TEASER_PROJECTS.map((p, i) => (
            <div key={p.title} className="shrink-0" style={{ width: 'min(78vw, 520px, calc((100svh - 400px) * 4 / 3))' }}>
              <ProjectCard {...p} index={i + 1} total={TEASER_PROJECTS.length} />
            </div>
          ))}
          <Link
            to="/projects"
            className="w-[60vw] sm:w-[320px] shrink-0 aspect-[4/3] rounded-2xl border border-dashed border-[var(--border-hover)] flex flex-col items-center justify-center gap-3 text-[var(--text-sec)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors duration-200"
          >
            <span className="font-serif text-5xl">♠</span>
            <span className="text-sm">See every project →</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function ProjectCard({ title, note, image, index, total }: { title: string; note: string; image: string; index?: number; total?: number }) {
  return (
    <Link to="/projects" className="group block space-y-4">
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] group-hover:border-[var(--border-hover)] transition-colors duration-200">
        <img src={image} alt={`${title} screenshot`} loading="lazy" className="w-full aspect-[4/3] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(to top, rgba(10,26,51,0.6), transparent 50%)' }} />
      </div>
      <div className="flex items-start justify-between gap-4">
        <span>
          <span className="block font-serif text-2xl text-[var(--text-pri)] group-hover:text-[var(--accent)] transition-colors duration-150">{title}</span>
          <span className="block text-sm text-[var(--text-sec)] mt-1">{note}</span>
        </span>
        {index && (
          <span className="text-xs tabular-nums shrink-0 pt-2" style={{ fontFamily: MONO, color: 'var(--muted)' }}>
            {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        )}
      </div>
    </Link>
  )
}

// ── Work with me: the cards start as one deck and get dealt into a fan ───────
function DealtCard({ progress, i, total, children }: { progress: MotionValue<number>; i: number; total: number; children: ReactNode }) {
  const c = i - (total - 1) / 2
  const start = i * 0.06
  const x = useTransform(progress, [start, start + 0.55], [0, c * 150])
  const y = useTransform(progress, [start, start + 0.55], [40, Math.abs(c) * 12])
  const rotate = useTransform(progress, [start, start + 0.55], [0, HAND_ROTATE[i]])
  const rotateY = useTransform(progress, [start + 0.2, start + 0.6], [180, 0])
  const face = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' } as const
  return (
    <motion.div
      className="absolute left-1/2 top-0 -ml-[88px] w-44 hover:!z-20"
      style={{ x, y, rotate, rotateY, zIndex: i, transformStyle: 'preserve-3d', transformPerspective: 1200 }}
    >
      <div style={face}>{children}</div>
      <div className="absolute inset-0" style={{ ...face, transform: 'rotateY(180deg)' }}>
        <CardBack className="w-full h-full !rounded-2xl" />
      </div>
    </motion.div>
  )
}

function DealtHand() {
  const ref = useRef<HTMLDivElement>(null)
  const wide = useMediaQuery('(min-width: 768px)')
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.25'] })

  const cards = [
    ...HAND.map((card) => <PlayingCard key={card.title} {...card} rotate={0} />),
    <JokerCard key="joker" rotate={0} caption="wildcard" />,
  ]

  if (!wide || reduce) {
    return (
      <Stagger className="grid grid-cols-2 gap-4" gap={0.08}>
        {cards.map((card, i) => <StaggerItem key={i}>{card}</StaggerItem>)}
      </Stagger>
    )
  }

  return (
    <div ref={ref} className="relative h-[300px]" style={{ perspective: 1400 }}>
      {cards.map((card, i) => (
        <DealtCard key={i} progress={scrollYProgress} i={i} total={cards.length}>{card}</DealtCard>
      ))}
    </div>
  )
}

// ── Pick a card: three face-down cards hide the ways to reach me ─────────────
const PICKS = [
  { rank: 'A', suit: '♥' as Suit, label: 'Email', value: 'amirulxhakimi\u200b@gmail.com', href: 'mailto:amirulxhakimi@gmail.com', rotate: -6 },
  { rank: 'K', suit: '♠' as Suit, label: 'Résumé', value: 'Open my CV', href: '/AmirulHakimiCV.pdf', rotate: 0 },
  { rank: 'Q', suit: '♦' as Suit, label: 'LinkedIn', value: 'Connect with me', href: 'https://www.linkedin.com/in/amrlhakimii/', rotate: 6 },
]

function PickACard() {
  return (
    <section className="space-y-10 text-center">
      <Reveal className="space-y-3">
        <p className="text-xs" style={{ fontFamily: MONO, color: 'var(--muted)' }}><span style={{ color: 'var(--accent)' }}>//</span> the finale</p>
        <h2 className="font-serif" style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.035em', fontWeight: 500 }}>
          Pick a card<span style={{ color: 'var(--accent)' }}>.</span>
        </h2>
        <p className="text-sm text-[var(--text-sec)]">Any card. Each one hides a way to reach me.</p>
      </Reveal>
      <Stagger className="grid grid-cols-3 gap-3 sm:gap-8 max-w-xl mx-auto" gap={0.12}>
        {PICKS.map(({ rank, suit, label, value, href, rotate }) => {
          const red = suit === '♥' || suit === '♦'
          return (
            <StaggerItem key={label}>
              <FlipCard
                label={`Flip the card to reveal my ${label}`}
                rotate={rotate}
                back={<CardBack className="w-full h-full !rounded-2xl" />}
                front={
                  <a
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center gap-2 p-3 text-center"
                    style={{ background: '#f6f3ec', border: '1px solid #0a1a33', color: red ? '#c8102e' : '#0a1a33' }}
                  >
                    <span className="absolute top-2 left-3 font-serif text-base leading-none">{rank}<br />{suit}</span>
                    <span className="font-serif text-4xl sm:text-5xl">{suit}</span>
                    <span className="text-[11px] uppercase tracking-widest" style={{ color: '#3d3a33', fontFamily: MONO }}>{label}</span>
                    <span className="text-[11px] sm:text-sm font-medium break-words" style={{ color: '#0a1a33' }}>{value}</span>
                  </a>
                }
              />
            </StaggerItem>
          )
        })}
      </Stagger>
    </section>
  )
}

export default function About() {
  return (
    <div className="space-y-20 sm:space-y-32">

      <Hero />

      <Reveal as="section">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 border-t border-[var(--border)]">
          {STATS.map(({ value, label }) => (
            <AnimatedStat key={label} value={value} label={label} />
          ))}
        </div>
      </Reveal>

      <RoleSwap lead="Now you see" items={SWAP} />

      <section>
        <WordReveal
          className="font-serif max-w-[22ch]"
          style={{ fontSize: 'clamp(2.25rem, 6vw, 4.25rem)', lineHeight: 1.05, letterSpacing: '-0.03em', fontWeight: 500 }}
          text="Software engineer turned cybersecurity technologist. I design, shoot and edit on the side."
          accent={['cybersecurity']}
        />
      </section>

      <WorkTrack />

      <section className="space-y-8">
        <div className="grid md:grid-cols-3 gap-10 border-t border-[var(--border)] pt-12">
          {ACTS.map(({ n, title, body }, i) => (
            <Reveal key={n} delay={i * 0.12} className="space-y-3">
              <p className="font-serif" style={{ fontSize: '4.5rem', lineHeight: 1, letterSpacing: '-0.04em', color: 'transparent', WebkitTextStroke: '1px var(--accent)' }}>{n}</p>
              <p className="text-lg text-[var(--text-pri)]">{title}</p>
              <p className="text-sm text-[var(--text-sec)] leading-relaxed">{body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal><FullStory /></Reveal>
      </section>

      <Reveal as="section">
        <div className="rounded-xl overflow-hidden border border-[var(--border)]" style={{ background: 'rgba(10,15,28,0.8)' }}>
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-xs text-[#98a1b6]" style={{ fontFamily: MONO }}>zsh — amrlhakimii</span>
          </div>
          <Stagger className="px-4 py-4 space-y-3" gap={0.25}>
            {terminal.map(({ prompt, out }) => (
              <StaggerItem key={prompt}>
                <p className="text-xs" style={{ fontFamily: MONO, color: '#f0f0db' }}>{prompt}</p>
                <p className="text-xs mt-1 pl-2" style={{ fontFamily: MONO, color: '#acbac4' }}>→ {out}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Reveal>

      <section className="space-y-8">
        <Reveal className="flex items-baseline justify-between gap-4">
          <SectionLabel>Behind the lens</SectionLabel>
          <Link to="/photography" className="text-xs text-[var(--text-sec)] hover:text-[var(--accent)] transition-colors duration-150">All photography →</Link>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-10">
          {TEASER_PHOTOS.map(({ src, speed }, i) => (
            <Parallax key={src} speed={speed}>
              <Link to="/photography" className="group block overflow-hidden rounded-xl border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors duration-150">
                <img src={src} alt="" loading="lazy" className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${i % 2 === 0 ? 'aspect-[3/4]' : 'aspect-[4/5]'}`} />
              </Link>
            </Parallax>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-[10rem_1fr] gap-4 md:gap-10">
        <div className="md:sticky md:top-6 self-start"><SectionLabel>Stack</SectionLabel></div>
        <div className="space-y-5 min-w-0">
          {STACK_GROUPS.map(({ label, files }) => (
            <div key={label} className="space-y-2">
              <p className="text-xs text-[var(--muted)]">{label}</p>
              <Stagger className="flex flex-wrap gap-2" gap={0.03}>
                {files.map((file) => (
                  <StaggerItem key={file}>
                    <div className="w-10 h-10 rounded-lg border border-[var(--border)] bg-white flex items-center justify-center transition-transform duration-150 hover:-translate-y-1 hover:scale-110">
                      <img src={`/skills/${file}.svg`} alt={STACK_NAME[file] ?? file} title={STACK_NAME[file] ?? file} loading="lazy" className="w-6 h-6 object-contain" />
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-12">
        <Reveal className="space-y-3">
          <SectionLabel>Work with me</SectionLabel>
          <h2 className="font-serif" style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.035em', fontWeight: 500 }}>
            <span style={{ color: 'var(--accent)' }}>Jack</span> of all trades.
          </h2>
          <p className="text-sm text-[var(--text-sec)] max-w-prose">
            Five suits and a wildcard. I'd rather know how the whole thing fits together than only one corner of it.
          </p>
        </Reveal>
        <DealtHand />
      </section>

      <PickACard />

    </div>
  )
}
