import { useRef, useState, useEffect } from 'react'
import type { ReactNode, CSSProperties } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'

const EASE = [0.2, 0, 0, 1] as const

// ── Reveal: fades, lifts and un-blurs once it enters the viewport ───────────
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = '',
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'section'
}) {
  const reduce = useReducedMotion()
  const Tag = as === 'section' ? motion.section : motion.div
  if (reduce) return <Tag className={className}>{children}</Tag>
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

// Children pop in one after another when the group scrolls into view.
export function Stagger({ children, className = '', gap = 0.05 }: { children: ReactNode; className?: string; gap?: number }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.85, filter: 'blur(6px)' },
        show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.6, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  )
}

// ── Spotlight: a soft stage light that follows the pointer ───────────────────
export function Spotlight({ size = 520, strength = 0.2 }: { size?: number; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(-1000)
  const my = useMotionValue(-1000)
  const x = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.6 })
  const y = useSpring(my, { stiffness: 120, damping: 20, mass: 0.6 })
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, rgba(255,255,255,${strength}), transparent 65%)`

  useEffect(() => {
    const el = ref.current?.parentElement
    if (!el) return
    const rect = () => el.getBoundingClientRect()
    // Start the light somewhere sensible for touch screens.
    const r = rect()
    mx.set(r.width * 0.7)
    my.set(r.height * 0.3)
    const onMove = (e: PointerEvent) => {
      const b = rect()
      mx.set(e.clientX - b.left)
      my.set(e.clientY - b.top)
    }
    el.addEventListener('pointermove', onMove)
    return () => el.removeEventListener('pointermove', onMove)
  }, [mx, my])

  return (
    <>
      <motion.div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={{ background: bg }} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.38) 100%)' }}
      />
    </>
  )
}

// ── Suits drifting in the background at different speeds ────────────────────
const SUITS: { s: string; left: string; top: string; size: string; speed: number }[] = [
  { s: '♠', left: '6%',  top: '18%', size: '7rem',  speed: 1.4 },
  { s: '♥', left: '82%', top: '12%', size: '5rem',  speed: 0.8 },
  { s: '♦', left: '64%', top: '70%', size: '9rem',  speed: 1.8 },
  { s: '♣', left: '22%', top: '74%', size: '4rem',  speed: 0.6 },
  { s: '♥', left: '44%', top: '8%',  size: '3rem',  speed: 1.1 },
  { s: '♠', left: '90%', top: '58%', size: '3.5rem', speed: 2.2 },
]

function Suit({ progress, s, left, top, size, speed, i }: (typeof SUITS)[number] & { progress: MotionValue<number>; i: number }) {
  const y = useTransform(progress, [0, 1], [0, -260 * speed])
  const rotate = useTransform(progress, [0, 1], [0, (i % 2 ? 1 : -1) * 40 * speed])
  return (
    <motion.span
      className="absolute font-serif select-none suit-float"
      style={{ left, top, fontSize: size, y, rotate, color: '#fff', opacity: 0.09, animationDelay: `${i * -1.3}s` }}
    >
      {s}
    </motion.span>
  )
}

export function FloatingSuits({ progress }: { progress: MotionValue<number> }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {SUITS.map((suit, i) => <Suit key={i} {...suit} i={i} progress={progress} />)}
    </div>
  )
}

// ── Letters rise into place one at a time on load ────────────────────────────
export function LetterRise({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduce = useReducedMotion()
  if (reduce) return <span className="block">{text}</span>
  return (
    <span className="block overflow-hidden pb-[0.08em]" aria-label={text}>
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: '110%', rotate: 8, opacity: 0 }}
          animate={{ y: '0%', rotate: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: delay + i * 0.045, ease: EASE }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

// ── Word-by-word reveal tied to scroll position ──────────────────────────────
function Word({ progress, range, children, accent }: { progress: MotionValue<number>; range: [number, number]; children: string; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const y = useTransform(progress, range, [6, 0])
  return (
    <>
      <motion.span className="inline-block" style={{ opacity, y, color: accent ? 'var(--accent)' : undefined }}>{children}</motion.span>{' '}
    </>
  )
}

export function WordReveal({ text, accent = [], className = '', style }: { text: string; accent?: string[]; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  if (reduce) return <p className={className} style={style}>{text}</p>
  return (
    <p ref={ref} className={className} style={style}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={accent.includes(w.replace(/[.,]/g, ''))}>
          {w}
        </Word>
      ))}
    </p>
  )
}

// ── "Now you see…" — one pinned line, the second half swaps as you scroll ────
export function RoleSwap({ lead, items }: { lead: string; items: string[] }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [idx, setIdx] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(items.length - 1, Math.max(0, Math.floor(v * items.length)))
    setIdx((cur) => (cur === next ? cur : next))
  })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const headline = { fontSize: 'clamp(2.75rem, 9vw, 6.5rem)', lineHeight: 0.95, letterSpacing: '-0.04em', fontWeight: 500 }

  if (reduce) {
    return (
      <section className="space-y-2">
        <p className="font-serif" style={headline}>{lead}</p>
        <p className="font-serif text-[var(--accent)]" style={{ ...headline, fontSize: 'clamp(2rem, 6vw, 4rem)' }}>{items.join(' ')}</p>
      </section>
    )
  }

  const last = idx === items.length - 1
  return (
    <section ref={ref} className="relative" style={{ height: `${items.length * 70}vh` }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center gap-10">
        <p className="text-xs" style={{ fontFamily: 'ui-monospace, Consolas, monospace', color: 'var(--muted)' }}>
          <span style={{ color: 'var(--accent)' }}>//</span> watch closely
        </p>
        <h2 className="font-serif" style={headline}>
          <span className="block">{lead}</span>
          <span className="block relative h-[1.1em] overflow-hidden" style={{ perspective: 800 }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={idx}
                className="absolute left-0 top-0 whitespace-nowrap"
                style={{ color: last ? 'var(--accent)' : 'var(--text-pri)', transformOrigin: '50% 100%' }}
                initial={{ y: '90%', rotateX: -70, opacity: 0, filter: 'blur(12px)' }}
                animate={{ y: '0%', rotateX: 0, opacity: 1, filter: 'blur(0px)' }}
                exit={{ y: '-90%', rotateX: 70, opacity: 0, filter: 'blur(12px)' }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                {items[idx]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h2>
        <div className="flex items-center gap-4 max-w-sm">
          <div className="relative h-px flex-1 bg-[var(--border)] overflow-hidden">
            <motion.div className="absolute inset-y-0 left-0" style={{ width: bar, background: 'var(--accent)' }} />
          </div>
          <span className="text-xs tabular-nums" style={{ fontFamily: 'ui-monospace, Consolas, monospace', color: 'var(--muted)' }}>
            {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  )
}

// ── Parallax: moves an element against the scroll ────────────────────────────
export function Parallax({ children, speed = 1, className = '' }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60 * speed, -60 * speed])
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  )
}

// ── Pick a card: face-down cards that flip to reveal a link ──────────────────
export function FlipCard({
  label,
  front,
  back,
  rotate = 0,
}: {
  label: string
  front: ReactNode
  back: ReactNode
  rotate?: number
}) {
  const [open, setOpen] = useState(false)
  const face: CSSProperties = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }
  return (
    <motion.div
      className="relative aspect-[5/7] w-full"
      style={{ perspective: 1200, rotate }}
      whileHover={{ y: -12, rotate: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: open ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.3, 1.4, 0.5, 1] }}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={label}
          tabIndex={open ? -1 : 0}
          className="absolute inset-0 cursor-pointer rounded-2xl"
          style={{ ...face, pointerEvents: open ? 'none' : 'auto' }}
        >
          {back}
        </button>
        <div className="absolute inset-0" style={{ ...face, transform: 'rotateY(180deg)' }}>
          {open && front}
        </div>
      </motion.div>
    </motion.div>
  )
}
