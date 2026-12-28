import { useState, useEffect, type ReactNode } from 'react'
import {
  Linkedin, Github, Download, Mail, MapPin, ExternalLink,
  ChevronDown, ArrowRight, ArrowUpRight, Trophy, Code, Activity, Gamepad,
} from 'lucide-react'
import WorldMap from '../components/WorldMap'
import GradientMesh from '../components/GradientMesh'

interface Experience {
  year: string
  title: string
  company: string
  location?: string
  team?: string
  description: string[]
  website?: string
}

const experiences: Experience[] = [
  {
    year: 'Nov 2025 – Present',
    title: 'Software Engineer',
    company: 'Shopify',
    team: 'Financial Services team',
    website: 'https://www.shopify.com',
    description: [
      'Software Engineer on the Financial Services team at Shopify.',
    ],
  },
  {
    year: 'Jun 2025 – Aug 2025',
    title: 'Full Stack Engineer I',
    location: 'San Francisco, California',
    company: 'Pivotal Life Sciences',
    website: 'https://pivotallifesciences.com',
    description: [
      'Developed a biotech AI investment platform (React, Next.js, TypeScript, Python, AWS) enabling onboarding of 35+ users.',
      'Co-led development of an AI-powered natural language search feature trained using private warehouse data, significantly improving search relevance and reducing investor research time; used in 75% of company workflows.',
      'Architected low-latency RESTful APIs, optimizing payload chunking and reducing average response time by 35%.',
      'Designed warehouse schemas and engineered Airflow ETL pipelines to move structured research data to the app DB.',
    ],
  },
  {
    year: 'Sept 2024 – Jun 2025',
    title: 'Junior Full Stack Engineer',
    location: 'San Francisco, California',
    company: 'Pivotal Life Sciences',
    website: 'https://pivotallifesciences.com',
    description: [
      'Owned platform reliability as one of two full-stack engineers. Implemented monitoring and alert systems (Datadog) to maintain 99.9% uptime. On call for 14-day periods.',
      'Worked with cross-functional teams (biologists, statisticians) to scope, & ship data-rich features used in >80% of workflows.',
    ],
  },
  {
    year: 'May 2023 – Aug 2023',
    title: 'Full Stack Engineer - Internship',
    location: 'San Francisco, California',
    company: 'Pivotal Life Sciences',
    website: 'https://pivotallifesciences.com',
    description: [
      'Selected by senior leadership as the sole intern to continue post-internship with a new contract with an 80%+ pay increase to continue work throughout my final year of university.',
      "Personally led & executed the development of Pivotal's first AI-enabled investment platform used daily by a team of 35+ people to make investment decisions.",
      'Optimized application layer efficiency with a comprehensive architecture comparison & analysis. Deployed architecture that minimized cost and maintained max performance (response latency of < 100ms).',
      'Built a robust application layer with a Python backend (AWS CDK, Lambda, RDS, DynamoDB, Cognito) and a React frontend using REST APIs and Material UI.',
    ],
  },
  {
    year: 'Jun 2022 – Aug 2022',
    title: 'Artificial Intelligence Engineer',
    location: 'Kuala Lumpur, Malaysia',
    company: 'MoneyLion',
    website: 'https://moneylion.com',
    description: [
      "Developed an ETL pipeline for the automation of sanity testing and profiling on MoneyLion's core AI models.",
      'Developed a Python program for automatic data extraction and profiling from S3, enabling data-driven testing conditions. The data was then integrated with Snowflake, backing marketing funnel KPIs to boost campaign performance.',
    ],
  },
  {
    year: 'Jan 2022 – Aug 2022',
    title: 'Fellow',
    location: 'San Francisco, California',
    company: 'The Cansbridge Fellowship',
    website: 'https://cansbridgefellowship.com',
    description: [
      'Selected as one of 27 students out of 1000+ applicants (~3% acceptance rate) awarded a $10,000 grant and invited to become a Fellow. Used the grant to pursue an engineering internship in Asia.',
    ],
  },
]

const education = [
  {
    year: '2020 - 2024',
    degree: 'Bachelor of Applied Science in Computer Engineering',
    school: "Queen's University",
    location: 'Kingston, ON',
    description: "Graduated with Dean's List Honors, specialized in Software Engineering",
  },
]

const technologies: { label: string; items: string[] }[] = [
  { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'MaterialUI', 'Auth0', 'Datadog', 'Heroku', 'Dependabot'] },
  { label: 'Backend', items: ['Python', 'SQL', 'Node.js', 'AWS CDK', 'AWS Lambda', 'API Gateway', 'RDS', 'CodePipeline'] },
  { label: 'Data Layer', items: ['Apache Airflow', 'AWS Athena', 'Warehouse'] },
]

const coreSkills = ['React', 'TypeScript', 'Python', 'AWS', 'Node.js', 'Databases', 'Apache Airflow', 'Material UI', 'Heroku']

interface Project {
  title: string
  description: string
  image: string
  url: string
  technologies: string[]
}

const projects: Project[] = [
  {
    title: 'Trackaroo',
    description: 'A one stop shop for your job application journey built with React in TypeScript, Supabase, and Netlify.',
    image: './assets/trackaroo_logo.jpeg',
    url: 'https://trackaroo.netlify.app/',
    technologies: ['React', 'TypeScript', 'Supabase', 'Netlify'],
  },
  {
    title: 'SalarySignal',
    description: 'A negotiation platform that simulates recruiter conversations, analyzes job offers, and generates personalized counteroffers through an interactive interface',
    image: '/assets/salary_signal.jpeg',
    url: 'https://salarysignal.netlify.app/',
    technologies: ['React', 'TypeScript', 'OpenAI', 'Netlify'],
  },
]

interface Game {
  title: string
  line: string
  tag: string
}

const games: Game[] = [
  { title: 'Melt Antarctica', line: 'First-person incremental. Melt the ice, sell meltwater, uncover what sleeps below.', tag: 'First-person · Incremental' },
  { title: 'Rainworks', line: 'Calm rainwater collection factory on a terraced Pacific Northwest hillside.', tag: 'Factory · Calm' },
]

interface ActivityItem {
  id: string
  title: string
  category: 'sports' | 'hobbies' | 'technical'
  icon: ReactNode
  year: string
  description: string
  achievements: string[]
  skills: string[]
}

const extracurriculars: ActivityItem[] = [
  {
    id: '1', title: 'District All-Star & Team Captain', category: 'sports', icon: <Trophy size={16} />,
    year: '2016 - 2020',
    description: 'Led my basketball team to multiple provincial championships while maintaining academic excellence.',
    achievements: ['Team Captain for 4 consecutive years', 'Led team to 2 provincial championships', '4 time District All-Star selection', '4 time Team Captain'],
    skills: ['Leadership', 'Team Management', 'Communication', 'Time Management'],
  },
  {
    id: '2', title: 'All-Star & Team Captain', category: 'sports', icon: <Trophy size={16} />,
    year: '2021 - 2024',
    description: 'Led my volleyball team to multiple district and provincial championships while maintaining academic excellence.',
    achievements: ['Placed 3rd in the province', 'District All-Star selection', 'Team Captain for 2 consecutive years'],
    skills: ['Leadership', 'Team Management', 'Communication', 'Time Management'],
  },
  {
    id: '3', title: 'Brazilian Jiu-Jitsu Club', category: 'sports', icon: <Activity size={16} />,
    year: '2022 - 2024',
    description: 'Participated in Brazilian Jiu-Jitsu club for 2 years, achieving a white belt.',
    achievements: ['Achieved a white belt', 'Competed in 2 tournaments'],
    skills: ['Skill Adoption', 'Eagerness to Learn'],
  },
  {
    id: '4', title: 'Advanced Open Water Scuba Diver', category: 'hobbies', icon: <Gamepad size={16} />,
    year: '2021 - 2024',
    description: 'Completed the Advanced Open Water Scuba Diver course, achieving a certification to dive up to 100 feet.',
    achievements: ['Completed the Advanced Open Water Scuba Diver course', 'Achieved a maximum dive depth of 100 feet'],
    skills: ['Skill Adoption', 'Adventure'],
  },
  {
    id: '5', title: "Queen's Technology and Media Club President", category: 'technical', icon: <Code size={16} />,
    year: '2023 - 2024',
    description: 'Directly manage 50 students and a $20,000 budget, directing 4 cross-functional product teams building and launching software products.',
    achievements: ['Managed 40+ students and a $20,000 budget', 'Directed 4 cross-functional product teams', 'Successfully launched 2 software products', 'Partnered with local businesses to build software products for the university community'],
    skills: ['Project Management', 'Technical Mentoring', 'Event Planning', 'Networking'],
  },
]

// Keep in sync with the duplicate list in About.tsx.
// 33 countries (incl. AR Argentina and CL Chile), 17% of 195, 6/7 continents.
const visitedCountries = [
  'MY', 'CA', 'US', 'ID', 'KE', 'TZ', 'SG', 'TH', 'AT', 'HR', 'CZ', 'DE', 'GR', 'HU', 'IE', 'IT', 'NL', 'BQ', 'PL', 'PT', 'SK', 'ES', 'GB', 'BS', 'BZ', 'CR', 'DO', 'MX', 'PA', 'PE', 'AR', 'CL', 'PF',
]

const socials = [
  { href: 'https://github.com/mattmac02', label: 'GitHub', icon: <Github size={18} /> },
  { href: 'https://www.linkedin.com/in/matthew-maceachern/', label: 'LinkedIn', icon: <Linkedin size={18} /> },
  { href: 'mailto:mattmac743@gmail.com', label: 'Email', icon: <Mail size={18} /> },
]

function SectionHead({ index, title, em, note }: { index: string; title: string; em?: string; note: string }) {
  return (
    <div className="reveal mb-12 sm:mb-16">
      <div className="flex items-baseline gap-4">
        <span className="mono-label" style={{ color: 'var(--accent)' }}>{index}</span>
        <span className="h-px flex-1" style={{ background: 'var(--line)' }} />
        <span className="mono-label hidden sm:inline">{note}</span>
      </div>
      <h2 className="mt-6 text-4xl font-semibold tracking-[-0.03em] ink sm:text-5xl">
        {title} {em && <span className="serif-em" style={{ color: 'var(--accent)' }}>{em}</span>}
      </h2>
    </div>
  )
}

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [expandedExperiences, setExpandedExperiences] = useState<Set<number>>(new Set([0, 1]))
  const [expandedActivities, setExpandedActivities] = useState<Set<string>>(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('is-visible')
      }),
      { threshold: 0, rootMargin: '0px 0px -40px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    const fallback = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
    }, 3000)
    return () => { observer.disconnect(); clearTimeout(fallback) }
  }, [selectedCategory])

  const toggleExperience = (index: number) =>
    setExpandedExperiences((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })

  const toggleActivity = (id: string) =>
    setExpandedActivities((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const filteredActivities = extracurriculars.filter(
    (item) => selectedCategory === 'all' || item.category === selectedCategory,
  )

  const proof = [
    'Shopify', 'Financial Services', 'Pivotal Life Sciences', 'MoneyLion',
    'React', 'TypeScript', 'Python', 'AWS', 'Next.js', 'Apache Airflow',
    "Queen's University", '33 countries',
  ]

  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section id="hero" className="relative overflow-hidden">
        <GradientMesh />
        <div className="contour pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
          style={{ background: 'linear-gradient(to top, var(--bg), transparent)' }}
          aria-hidden="true"
        />
        <div className="container-max relative z-10 pb-16 pt-32 sm:pt-40">
          <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <p className="mono-label" style={{ color: 'var(--hero-label)' }}>
                Software Engineer · Shopify · Financial Services
              </p>
              <h1 className="mt-6 text-[52px] font-semibold leading-[0.98] tracking-[-0.035em] ink sm:text-7xl lg:text-[84px]">
                Matthew
                <br />
                MacEachern
                <span className="serif-em block text-[0.62em] font-normal" style={{ color: 'var(--hero-accent)' }}>
                  builds software people rely on.
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--hero-muted)' }}>
                Full-stack engineer passionate about building impactful software,
                from AI investment platforms to financial services at Shopify.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-primary">
                  View projects <ArrowRight size={15} />
                </a>
                <a href="/assets/Matthew_Resume.pdf" download="Matthew_Resume.pdf" className="btn-ghost">
                  <Download size={15} /> Download resume
                </a>
                <span className="ml-1 flex gap-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="social-btn"
                    >
                      {s.icon}
                    </a>
                  ))}
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[330px]">
              <div className="polaroid relative">
                <span className="tape -top-3 left-1/2 z-10 -translate-x-1/2 -rotate-3" aria-hidden="true" />
                <img
                  src="/assets/headshot.jpeg"
                  alt="Matthew MacEachern"
                  className="aspect-square w-full object-cover"
                />
                <p
                  className="serif-em absolute bottom-2.5 left-0 right-0 text-center text-lg"
                  style={{ color: '#3c3a33' }}
                >
                  Matthew, est. Queen's '24
                </p>
              </div>
              <p className="mono-label mt-6 text-center" style={{ color: 'var(--hero-label)' }}>
                33 countries · 6 of 7 continents
              </p>
            </div>
          </div>

          <dl
            className="mt-16 grid grid-cols-2 border-t sm:mt-20 lg:grid-cols-4"
            style={{ borderColor: 'var(--hero-line)' }}
          >
            {[
              ['2+', 'Years experience'],
              ['150K+', 'Lines of code'],
              ['10+', 'Languages / frameworks'],
              ['33', 'Countries visited'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col py-6 pr-6">
                <dt className="order-2 mt-1 block text-[13px]" style={{ color: 'var(--hero-muted)' }}>{label}</dt>
                <dd className="order-1 text-3xl font-semibold tracking-tight ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="relative z-10 overflow-hidden border-t py-3.5"
          style={{ borderColor: 'var(--hero-line)', background: 'var(--strip-bg)' }}
          aria-hidden="true"
        >
          <div className="marquee-track">
            {[0, 1].map((half) => (
              <span key={half} className="flex shrink-0 items-center">
                {proof.map((item) => (
                  <span key={`${half}-${item}`} className="mono-label flex items-center" style={{ color: 'var(--strip-text)' }}>
                    <span className="px-5">{item}</span>
                    <span style={{ color: 'var(--accent)' }}>·</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className="py-24 sm:py-32">
        <div className="container-max">
          <SectionHead index="01" title="About" em="me" note="Field notes" />
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="reveal space-y-5 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--muted)' }}>
              <p>
                <span className="serif-em text-2xl" style={{ color: 'var(--text)' }}>Hi there, I'm Matthew.</span>{' '}
                I'm a Computer Engineering graduate from Queen's University and currently a
                Software Engineer at <span className="ink font-medium">Shopify</span> on the Financial
                Services team.
              </p>
              <p>
                Before Shopify, I was a Full-Stack Engineer at Pivotal Life Sciences, where I
                developed AI-driven products to streamline the VC investment process. I thrive at
                the intersection of engineering and data, bringing ideas to life through end-to-end
                development and close collaboration with cross-functional teams.
              </p>
              <p>
                Previously, I worked as an AI Engineer at MoneyLion, focusing on data
                infrastructure and model reliability. I'm passionate about building and improving
                systems that make a difference in people's everyday lives through innovative
                software solutions.
              </p>
              <p className="flex items-center gap-2 text-sm" style={{ color: 'var(--faint)' }}>
                <MapPin size={14} /> San Francisco, CA
              </p>
            </div>
            <div className="reveal">
              <p className="mono-label mb-4">Core technologies</p>
              <ul>
                {coreSkills.map((skill, i) => (
                  <li
                    key={skill}
                    className="flex items-baseline gap-4 border-t py-2.5 last:border-b"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span className="mono-label w-7" style={{ color: 'var(--accent)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[15px] font-medium ink">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Places I've Been */}
          <div className="reveal mt-20 sm:mt-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mono-label" style={{ color: 'var(--accent)' }}>Places I've been</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight ink sm:text-4xl">
                  {visitedCountries.length} countries,{' '}
                  <span className="serif-em" style={{ color: 'var(--accent)' }}>and counting.</span>
                </h3>
                <p className="mt-3 max-w-xl leading-relaxed" style={{ color: 'var(--muted)' }}>
                  I love traveling and experiencing different cultures. Here are some of the
                  countries I've visited, most recently Argentina and Chile.
                </p>
              </div>
              <dl className="flex gap-10">
                {[
                  [`${visitedCountries.length}`, 'Countries visited'],
                  [`${Math.round((visitedCountries.length / 195) * 100)}%`, 'Of world countries'],
                  ['6/7', 'World continents'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dd className="order-1 text-3xl font-semibold tracking-tight ink">{value}</dd>
                    <dt className="mt-1 text-xs" style={{ color: 'var(--faint)' }}>{label}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div
              className="mt-8 rounded-2xl p-3 sm:p-5"
              style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}
            >
              <WorldMap visitedCountries={visitedCountries} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="py-24 sm:py-32" style={{ background: 'var(--surface)' }}>
        <div className="container-max">
          <SectionHead index="02" title="Selected" em="projects" note="Built and shipped" />
          <div>
            {projects.map((project, i) => (
              <a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal group grid items-center gap-6 border-t py-8 last:border-b sm:grid-cols-[56px_1fr_260px] sm:gap-10"
                style={{ borderColor: 'var(--line)' }}
              >
                <span className="mono-label text-sm" style={{ color: 'var(--accent)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="flex items-center gap-2 text-2xl font-semibold tracking-tight ink sm:text-3xl">
                    {project.title}
                    <ArrowUpRight
                      size={22}
                      className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                      style={{ color: 'var(--accent)' }}
                    />
                  </span>
                  <span className="mt-2.5 block max-w-xl leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {project.description}
                  </span>
                  <span className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="chip">{tech}</span>
                    ))}
                  </span>
                </span>
                <span className="block overflow-hidden rounded-xl" style={{ border: '1px solid var(--line)' }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </span>
              </a>
            ))}
          </div>
          <div className="reveal mt-14 flex flex-wrap items-center justify-between gap-5">
            <p className="text-lg" style={{ color: 'var(--muted)' }}>
              Have a project in mind?{' '}
              <span className="serif-em text-xl" style={{ color: 'var(--text)' }}>
                Let's discuss how we can work together.
              </span>
            </p>
            <a href="mailto:mattmac743@gmail.com" className="btn-primary">
              Get in touch <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Games (placeholder, no links yet) ---------- */}
      <section id="games" className="relative overflow-hidden py-24 sm:py-32">
        <div className="contour pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-max relative">
          <SectionHead index="03" title="Games" em="in progress" note="Placeholder · links coming soon" />
          <div className="grid gap-5 md:grid-cols-2">
            {games.map((game, i) => (
              <article
                key={game.title}
                className="game-card reveal flex min-h-[260px] flex-col p-7 sm:p-8"
                aria-label={`${game.title}, link coming soon`}
              >
                <div className="flex items-center justify-between">
                  <span className="mono-label" style={{ color: 'var(--accent)' }}>
                    G{String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="chip" style={{ color: 'var(--faint)' }}>Coming soon</span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight ink">{game.title}</h3>
                <p className="mt-2.5 flex-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {game.line}
                </p>
                <p className="mono-label mt-6 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                  {game.tag}
                </p>
              </article>
            ))}
          </div>
          <p className="reveal mt-8 text-sm" style={{ color: 'var(--faint)' }}>
            Playable links are on the way. For now, this is a placeholder shelf for the games
            I'm building.
          </p>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section id="experience" className="py-24 sm:py-32" style={{ background: 'var(--surface)' }}>
        <div className="container-max">
          <SectionHead index="04" title="Experience" em="so far" note="Professional journey" />
          <div>
            {experiences.map((exp, i) => {
              const expanded = expandedExperiences.has(i)
              return (
                <div
                  key={`${exp.company}-${exp.year}`}
                  className="reveal border-t last:border-b"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <button
                    onClick={() => toggleExperience(i)}
                    aria-expanded={expanded}
                    className="grid w-full items-baseline gap-2 py-6 text-left sm:grid-cols-[56px_1fr_auto_32px] sm:gap-6"
                  >
                    <span className="mono-label" style={{ color: 'var(--accent)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="block text-xl font-semibold tracking-tight ink sm:text-2xl">
                        {exp.title}
                        <span className="serif-em ml-2.5 text-[0.85em] font-normal" style={{ color: 'var(--accent)' }}>
                          at {exp.company}
                        </span>
                      </span>
                      <span className="mt-1 block text-sm" style={{ color: 'var(--faint)' }}>
                        {[exp.team, exp.location].filter(Boolean).join(' · ')}
                      </span>
                    </span>
                    <span className="mono-label sm:text-right" style={{ color: 'var(--muted)' }}>
                      {exp.year}
                    </span>
                    <ChevronDown
                      size={17}
                      className="hidden justify-self-end transition-transform duration-300 sm:block"
                      style={{
                        color: 'var(--faint)',
                        transform: expanded ? 'rotate(180deg)' : 'none',
                      }}
                    />
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-500 ease-in-out"
                    style={{ maxHeight: expanded ? 560 : 0, opacity: expanded ? 1 : 0 }}
                  >
                    <div className="pb-7 sm:pl-[80px]">
                      <ul className="max-w-3xl space-y-2.5">
                        {exp.description.map((desc) => (
                          <li key={desc} className="flex gap-3 leading-relaxed" style={{ color: 'var(--muted)' }}>
                            <span style={{ color: 'var(--accent)' }}>·</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                      {exp.website && (
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium ink hover:underline"
                        >
                          {exp.company} <ExternalLink size={13} style={{ color: 'var(--accent)' }} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-3">
            <div className="reveal">
              <p className="mono-label mb-5" style={{ color: 'var(--accent)' }}>Education</p>
              {education.map((edu) => (
                <div key={edu.degree}>
                  <h3 className="text-lg font-semibold leading-snug ink">{edu.degree}</h3>
                  <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
                    {edu.school} · {edu.location}
                  </p>
                  <p className="mono-label mt-1.5">{edu.year}</p>
                  <p className="mt-3 leading-relaxed" style={{ color: 'var(--muted)' }}>{edu.description}</p>
                </div>
              ))}
            </div>

            <div className="reveal">
              <p className="mono-label mb-5" style={{ color: 'var(--accent)' }}>Technologies</p>
              <div className="space-y-5">
                {technologies.map((group) => (
                  <div key={group.label}>
                    <h3 className="mb-2.5 text-sm font-semibold ink">{group.label}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span key={tech} className="chip">{tech}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal">
              <p className="mono-label mb-5" style={{ color: 'var(--accent)' }}>Beyond work</p>
              <div className="mb-4 flex flex-wrap gap-1.5">
                {[
                  ['all', 'All'],
                  ['technical', 'Technical'],
                  ['sports', 'Sports'],
                  ['hobbies', 'Hobbies'],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedCategory(key)}
                    aria-pressed={selectedCategory === key}
                    className="chip transition-colors"
                    style={
                      selectedCategory === key
                        ? { background: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)', borderColor: 'var(--btn-primary-bg)' }
                        : undefined
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
              <ul>
                {filteredActivities.map((activity) => {
                  const expanded = expandedActivities.has(activity.id)
                  return (
                    <li key={activity.id} className="border-t last:border-b" style={{ borderColor: 'var(--line)' }}>
                      <button
                        onClick={() => toggleActivity(activity.id)}
                        aria-expanded={expanded}
                        className="flex w-full items-start gap-3 py-3.5 text-left"
                      >
                        <span className="mt-0.5" style={{ color: 'var(--accent)' }}>{activity.icon}</span>
                        <span className="flex-1">
                          <span className="block text-sm font-semibold ink">{activity.title}</span>
                          <span className="mono-label mt-0.5 block">{activity.year}</span>
                        </span>
                        <ChevronDown
                          size={15}
                          className="mt-1 transition-transform duration-300"
                          style={{ color: 'var(--faint)', transform: expanded ? 'rotate(180deg)' : 'none' }}
                        />
                      </button>
                      {expanded && (
                        <div className="pb-4 pl-7">
                          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                            {activity.description}
                          </p>
                          <ul className="mt-2.5 space-y-1">
                            {activity.achievements.map((a) => (
                              <li key={a} className="flex gap-2 text-sm" style={{ color: 'var(--muted)' }}>
                                <span style={{ color: 'var(--accent)' }}>·</span>{a}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {activity.skills.map((s) => (
                              <span key={s} className="chip">{s}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
        <GradientMesh />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32"
          style={{ background: 'linear-gradient(to bottom, var(--surface), transparent)' }}
          aria-hidden="true"
        />
        <div className="container-max relative z-10 text-center">
          <p className="mono-label" style={{ color: 'var(--hero-label)' }}>05 · Contact</p>
          <h2 className="mx-auto mt-6 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.03em] ink sm:text-6xl">
            Let's build something{' '}
            <span className="serif-em font-normal" style={{ color: 'var(--hero-accent)' }}>worth relying on.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed" style={{ color: 'var(--hero-muted)' }}>
            I'm always interested in new opportunities and exciting projects.
            Let's discuss how we can work together.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href="mailto:mattmac743@gmail.com" className="btn-primary">
              <Mail size={15} /> Send message
            </a>
            <span className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="social-btn"
                >
                  {s.icon}
                </a>
              ))}
            </span>
          </div>
        </div>
      </section>

      <footer className="border-t py-8" style={{ borderColor: 'var(--line)' }}>
        <div className="container-max flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm" style={{ color: 'var(--faint)' }}>
            Matthew MacEachern · Software Engineer at Shopify
          </p>
          <p className="mono-label">33 countries · 6/7 continents</p>
        </div>
      </footer>
    </div>
  )
}

export default Home
