// The long-form bio, folded away under a single toggle.
export default function FullStory() {
  return (
  <details className="group border-y border-[var(--border)]">
    <summary className="flex items-center justify-between py-4 cursor-pointer list-none text-sm text-[var(--text-pri)] hover:text-[var(--accent)] transition-colors duration-150">
      <span>Read the full story</span>
      <span className="text-[var(--muted)] group-open:hidden" aria-hidden="true">+</span>
      <span className="text-[var(--muted)] hidden group-open:inline" aria-hidden="true">−</span>
    </summary>
    <div className="pb-8 grid md:grid-cols-2 gap-x-10 gap-y-5 text-sm text-[var(--text-sec)] leading-relaxed">
      <p>I'm a CS graduate from UiTM Tapah — First Class Honours in my diploma, <span className="text-[var(--text-pri)]">3.76 CGPA</span> on
    the degree — who spent 2026 as a Software Engineer on the Workforce AI team at{' '}
    <span className="text-[var(--text-pri)]">The Access Group APAC</span> and now works at{' '}
    <span className="text-[var(--text-pri)]">ExxonMobil</span> in Kuala Lumpur as a
    Cybersecurity Technologist - Advanced, since 14 December 2026. I didn't start at Access as an engineer, though:
    I came in as an Associate Project Coordinator, and got handed real engineering work
    once it was clear I could do it.</p>
      <p>Day to day that means <span className="text-[var(--text-pri)]">React and TypeScript</span> on the frontend, <span className="text-[var(--text-pri)]">C#/.NET and Node.js</span> on
    the backend, deployed through Docker and Azure. My final-year project paired a React
    Native iOS app with a MySQL-backed web dashboard for QR attendance tracking — mobile
    and web, same as most of what I still build. Lately I'm pulling AI further into the
    actual workflow, not just the autocomplete — prompt engineering and LLM integration
    as part of how things actually ship.</p>
      <p>The current chapter is <span className="text-[var(--text-pri)]">cybersecurity</span>. Working on PolicyIQ, a
    governance, risk and compliance platform, got me thinking about the defending side, so I'm
    learning it properly: networking basics, reading logs, and a home{' '}
    <span className="text-[var(--text-pri)]">SOC detection lab</span> where I write Sigma and Splunk
    rules, map them to MITRE ATT&CK, and automate checks in Python. Still early, still learning in public.</p>
      <p>Before any of this was a job title, I was cutting video. I interned at <span className="text-[var(--text-pri)]">Rev Media
    Group & Media Prima</span>, directing and editing OBTV — a nightly TV9 show — and working
    videographer and gaffer for OhBulan!'s YouTube podcast. I also shot events for VOCKET,
    including Hausboom Music 2023 and Aina Abdul's concert press conference.</p>
      <p>On the side, I run <span className="text-[var(--text-pri)]">Blugrafix</span> — my own graphic design and jersey sublimation
    business — and I've shot weddings, corporate events, and product launches as a
    freelance photographer since 2018. I also spent four years volunteering as a designer
    for Youths.My.</p>
      <p>What keeps me interested in engineering is the layer underneath the interface —
      how an API is actually structured, how an auth model holds up under real load, how
      a build gets from a laptop to production without anyone babysitting it. Stack
      details are below; AI tooling is folding into that same layer now, not sitting
      beside it as a novelty.</p>
      <p><span className="text-[var(--text-pri)]">Photography</span> is the constant — finding the right frame still feels the same as it
      did before any of it paid. <span className="text-[var(--text-pri)]">Design</span> lives right next to it, from brand identities to
      print-ready jersey art. Truth is I mess around in VS Code more than After Effects —
      side projects are as much a hobby as anything creative on this page.</p>
      <p>Culturally: I follow <span className="text-[var(--text-pri)]">Arsenal</span> religiously — the kind of fan that watches every match,
      checks the lineup 30 minutes before kickoff, and feels physical pain during injury time.
      I also follow <span className="text-[var(--text-pri)]">Formula 1</span> closely, specifically Mercedes AMG Petronas. The overlap between
      race strategy, engineering, and split-second decision-making genuinely fascinates me.</p>
      <p>Other things I enjoy: good playlists, discovering new music, and <span className="text-[var(--text-pri)]">videography</span> — especially
      the editing side. I find the narrative structure of a well-cut video as satisfying as shipping
      clean code.</p>
    </div>
  </details>
  )
}
