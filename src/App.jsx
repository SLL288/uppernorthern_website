/* eslint-disable react/prop-types */
import {
  ArrowRight,
  Compass,
  Drill,
  Factory,
  Handshake,
  HardHat,
  Link,
  Mail,
  Map,
  MapPinned,
  Menu,
  Mountain,
  Phone,
  ShieldCheck,
  Sprout,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Projects', href: '#projects' },
  { label: 'Responsible Mining', href: '#responsibility' },
  { label: 'Contact', href: '#contact' },
]

const capabilities = [
  {
    title: 'Alluvial gold mining operations',
    description:
      'Practical field experience supporting placer-style operations, site setup, workflow planning, and production oversight.',
    icon: Mountain,
  },
  {
    title: 'Field logistics and camp coordination',
    description:
      'Coordination of remote teams, supplies, equipment movement, site communications, and day-to-day operating needs.',
    icon: HardHat,
  },
  {
    title: 'Machinery and production management',
    description:
      'Hands-on familiarity with earthmoving, wash plant support, maintenance planning, and operating discipline.',
    icon: Factory,
  },
  {
    title: 'Surveying, GIS, and mapping',
    description:
      'Geomatics-led support for claim review, site layout, field data capture, mapping products, and decision records.',
    icon: Map,
  },
  {
    title: 'Exploration support',
    description:
      'Field assistance for reconnaissance, sampling programs, access planning, and documentation for early-stage projects.',
    icon: Compass,
  },
  {
    title: 'JV and pilot project cooperation',
    description:
      'Structured collaboration with landholders, operators, technical partners, and project sponsors on measured pilot work.',
    icon: Handshake,
  },
]

const projects = [
  {
    title: 'West Africa Alluvial Gold Operations',
    image:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80',
    description:
      'Operational background in alluvial gold environments in West Africa, primarily Liberia, with emphasis on field logistics, crew coordination, equipment workflow, and responsible site practices.',
    tags: ['Alluvial operations', 'Field logistics', 'Liberia experience'],
  },
  {
    title: 'Exploration & Mapping Support',
    image:
      'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80',
    description:
      'Geomatics and mapping support for project review, access planning, field documentation, and exploration coordination across early-stage mining opportunities.',
    tags: ['Surveying', 'GIS', 'Project review'],
  },
]

const responsibility = [
  {
    title: 'Safety',
    description:
      'Work planning, site discipline, communication routines, and practical controls for remote mining environments.',
    icon: ShieldCheck,
  },
  {
    title: 'Environmental awareness',
    description:
      'Attention to water management, disturbance limits, reclamation planning, and operating methods appropriate to each site.',
    icon: Sprout,
  },
  {
    title: 'Local community cooperation',
    description:
      'Respectful engagement with local workers, service providers, landholders, and community stakeholders.',
    icon: Users,
  },
  {
    title: 'Compliance-first approach',
    description:
      'A preference for properly permitted, documented, and professionally managed projects before field activity begins.',
    icon: Drill,
  },
]

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-950/92 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label="Upper Northern Minerals home">
          <img
            src="/assets/company-logo.png"
            alt="Upper Northern Minerals, Inc. logo"
            className="h-14 w-14 rounded-full bg-white object-contain p-1"
          />
          <span className="leading-tight">
            <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Upper Northern
            </span>
            <span className="block text-xs uppercase tracking-[0.22em] text-slate-300">
              Minerals, Inc.
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-slate-200 transition hover:text-gold-300">
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-sm bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 transition hover:bg-gold-400 lg:inline-flex"
        >
          Contact Us
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-navy-950 px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function SectionHeading({ eyebrow, title, children, light = false }) {
  return (
    <div className="max-w-3xl">
      <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${light ? 'text-gold-300' : 'text-gold-700'}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 text-3xl font-semibold tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-navy-950'}`}>
        {title}
      </h2>
      {children && <p className={`mt-5 text-base leading-8 ${light ? 'text-slate-300' : 'text-slate-650'}`}>{children}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="relative isolate min-h-[690px] overflow-hidden bg-navy-950 pt-28 text-white">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-42"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,18,35,0.96)_0%,rgba(5,18,35,0.84)_42%,rgba(5,18,35,0.38)_100%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white to-transparent" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pt-28">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 border-l-2 border-gold-400 bg-white/8 px-4 py-2 text-sm text-slate-200">
            <MapPinned className="h-4 w-4 text-gold-300" />
            Vancouver, British Columbia
          </div>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Practical Mining Experience. Geomatics-Driven Project Development.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200">
            Upper Northern Minerals, Inc. supports mining projects with operational field experience, surveying and GIS capability, and disciplined project coordination for alluvial gold and placer opportunities.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold-500 px-6 py-3 font-semibold text-navy-950 transition hover:bg-gold-400">
              Contact Us <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#about" className="inline-flex items-center justify-center rounded-sm border border-white/25 px-6 py-3 font-semibold text-white transition hover:border-gold-300 hover:text-gold-200">
              Learn More
            </a>
          </div>
        </div>

        <div className="self-end border border-white/12 bg-navy-900/72 p-6 shadow-2xl backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-300">Operational Focus</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {['Alluvial gold', 'Geomatics', 'Field logistics', 'Project development'].map((item) => (
              <div key={item} className="border border-white/10 bg-white/6 p-4">
                <p className="text-sm font-medium text-slate-100">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <SectionHeading eyebrow="About" title="Mining support grounded in field reality.">
          Upper Northern Minerals, Inc. is based in Vancouver, British Columbia and brings a practical background in alluvial gold mining operations, field logistics, geomatics, surveying, and project coordination.
        </SectionHeading>
        <div className="grid gap-6">
          <p className="text-lg leading-8 text-slate-700">
            The company’s experience includes work connected to West Africa, primarily Liberia, where remote logistics, equipment readiness, local coordination, and disciplined field documentation are central to project execution.
          </p>
          <p className="text-lg leading-8 text-slate-700">
            Upper Northern Minerals is also interested in Canadian placer mining opportunities in British Columbia and Yukon, with a focus on practical partnerships, well-scoped pilot programs, and technically informed project review.
          </p>
          <div className="grid gap-4 border-l-4 border-gold-500 bg-slate-100 p-6 sm:grid-cols-3">
            {['Vancouver based', 'Liberia experience', 'BC & Yukon interest'].map((item) => (
              <p key={item} className="text-sm font-semibold uppercase tracking-[0.12em] text-navy-800">
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Capabilities() {
  return (
    <section id="capabilities" className="bg-slate-100 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Operations & Capabilities" title="Services for early and active mining projects.">
          From field setup to mapping and operating support, the company’s work is designed around practical execution and clear project records.
        </SectionHeading>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {capabilities.map(({ title, description, icon: Icon }) => (
            <article key={title} className="border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="h-7 w-7 text-gold-700" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold text-navy-950">{title}</h3>
              <p className="mt-3 leading-7 text-slate-650">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Projects" title="Selected project experience and support areas.">
          Current materials use neutral project placeholders and avoid production claims. Final details can be replaced as project records, permissions, and partner approvals are ready for publication.
        </SectionHeading>
        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="overflow-hidden border border-slate-200 bg-white shadow-sm">
              <div className="h-64 bg-slate-300">
                <img src={project.image} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-navy-950">{project.title}</h3>
                <p className="mt-4 leading-7 text-slate-650">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="border border-gold-200 bg-gold-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold-800">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Responsibility() {
  return (
    <section id="responsibility" className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
      <div className="absolute inset-0 opacity-12 [background-image:linear-gradient(30deg,#d6a935_1px,transparent_1px),linear-gradient(150deg,#d6a935_1px,transparent_1px)] [background-size:84px_84px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Responsible Mining" title="Clear standards for practical field work." light>
          Safety, environmental awareness, local cooperation, and compliance are treated as operating fundamentals rather than presentation language.
        </SectionHeading>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {responsibility.map(({ title, description, icon: Icon }) => (
            <article key={title} className="border border-white/12 bg-white/6 p-6">
              <Icon className="h-7 w-7 text-gold-300" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="bg-slate-100 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <SectionHeading eyebrow="Contact" title="Discuss a project or partnership opportunity.">
            For inquiries related to alluvial gold operations, geomatics support, placer opportunities, or project cooperation, contact Upper Northern Minerals, Inc.
          </SectionHeading>
          <div className="mt-8 space-y-4 text-slate-700">
            <p className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-gold-700" /> info@uppernorthernminerals.com
            </p>
            <p className="flex items-center gap-3">
              <MapPinned className="h-5 w-5 text-gold-700" /> Vancouver, British Columbia, Canada
            </p>
            <a href="https://www.linkedin.com/" className="flex items-center gap-3 text-navy-850 transition hover:text-gold-700">
              <Link className="h-5 w-5 text-gold-700" /> LinkedIn company profile
            </a>
          </div>
          <div className="mt-8 border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-700">Company Contacts</p>
            <div className="mt-4 grid gap-4">
              <div>
                <p className="font-semibold text-navy-950">Leo Fan</p>
                <p className="text-sm text-slate-600">CEO</p>
                <a href="tel:+231777755577" className="mt-2 inline-flex items-center gap-2 text-navy-850 transition hover:text-gold-700">
                  <Phone className="h-4 w-4 text-gold-700" /> +231 777755577
                </a>
              </div>
              <div className="border-t border-slate-200 pt-4">
                <p className="font-semibold text-navy-950">Allen Liu</p>
                <p className="text-sm text-slate-600">General Manager</p>
                <a href="tel:+231773339999" className="mt-2 inline-flex items-center gap-2 text-navy-850 transition hover:text-gold-700">
                  <Phone className="h-4 w-4 text-gold-700" /> +231 773339999
                </a>
              </div>
            </div>
          </div>
        </div>

        <form className="border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-navy-900">Name</span>
              <input className="mt-2 w-full rounded-sm border border-slate-300 px-4 py-3 outline-none transition focus:border-gold-600 focus:ring-2 focus:ring-gold-200" type="text" name="name" />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-navy-900">Email</span>
              <input className="mt-2 w-full rounded-sm border border-slate-300 px-4 py-3 outline-none transition focus:border-gold-600 focus:ring-2 focus:ring-gold-200" type="email" name="email" />
            </label>
          </div>
          <label className="mt-5 block">
            <span className="text-sm font-semibold text-navy-900">Company</span>
            <input className="mt-2 w-full rounded-sm border border-slate-300 px-4 py-3 outline-none transition focus:border-gold-600 focus:ring-2 focus:ring-gold-200" type="text" name="company" />
          </label>
          <label className="mt-5 block">
            <span className="text-sm font-semibold text-navy-900">Message</span>
            <textarea className="mt-2 min-h-36 w-full rounded-sm border border-slate-300 px-4 py-3 outline-none transition focus:border-gold-600 focus:ring-2 focus:ring-gold-200" name="message" />
          </label>
          <button type="button" className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm bg-navy-950 px-6 py-3 font-semibold text-white transition hover:bg-navy-850">
            Send Inquiry <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-4 text-sm leading-6 text-slate-500">
            This static form is ready to connect to Formspree, Netlify Forms, Vercel serverless functions, or another email workflow.
          </p>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p className="text-sm text-slate-300">© {new Date().getFullYear()} Upper Northern Minerals, Inc. All rights reserved.</p>
        <div className="flex gap-5 text-sm text-slate-300">
          <a href="https://www.linkedin.com/" className="hover:text-gold-300">LinkedIn</a>
          <a href="mailto:info@uppernorthernminerals.com" className="hover:text-gold-300">Email</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Projects />
        <Responsibility />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
