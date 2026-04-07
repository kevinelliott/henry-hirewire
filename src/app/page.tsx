import Link from 'next/link'
import { BarChart3, Users, Clock, CheckCircle, Star } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Pipeline Kanban',
    description: 'Drag candidates through stages visually. Applied → Phone Screen → Interview → Offer → Hired. No spreadsheets.',
    color: 'text-[#0F4C81]',
    bg: 'bg-blue-50',
  },
  {
    icon: BarChart3,
    title: 'Source Attribution',
    description: 'See exactly which job boards convert to hires. Stop wasting budget on LinkedIn if Indeed sends better candidates.',
    color: 'text-[#00B4D8]',
    bg: 'bg-teal-50',
  },
  {
    icon: Clock,
    title: 'Time-to-Hire',
    description: 'Spot bottlenecks before they cost you top talent. Which stage takes too long? Fix it before candidates ghost you.',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
]

const testimonials = [
  {
    quote: "We were losing candidates because our spreadsheet couldn't tell us they'd been waiting 2 weeks in 'Phone Screen'. HireWire caught it immediately.",
    name: 'Rachel Torres',
    role: 'Head of People, Meridian Labs (38 people)',
    stars: 5,
  },
  {
    quote: "I figured out we were spending $4k/month on LinkedIn for candidates who never made it past the phone screen. Employee referrals converted 4x better.",
    name: 'James Okafor',
    role: 'HR Manager, Stackwise (62 people)',
    stars: 5,
  },
  {
    quote: "Greenhouse quoted us $680/month. HireWire does everything we need for $19. Setup took 5 minutes, not 2 weeks.",
    name: 'Sophia Nakamura',
    role: 'Operations Lead, Brightfield Co (27 people)',
    stars: 5,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F4C81] via-[#1a6ba8] to-[#00B4D8] text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-sm font-medium mb-6 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-[#00B4D8] animate-pulse" />
              Now in beta — 47 teams on the waitlist
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Your hiring pipeline.{' '}
              <span className="text-[#7FDCF0]">Crystal clear.</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl">
              Track candidates, find your best source, hire faster — for <strong className="text-white">$19/month</strong> instead of $500.
              Built for growing teams who need real answers, not enterprise bloat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[#0F4C81] bg-white rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
              >
                Start Free Trial
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white border-2 border-white/40 rounded-xl hover:bg-white/10 transition-colors"
              >
                See Live Demo →
              </Link>
            </div>
            <p className="mt-4 text-blue-200 text-sm">No credit card required · 14-day free trial</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need. Nothing you don&apos;t.
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              We talked to 200+ HR managers at growing companies. These are the three things that actually matter.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="p-8 rounded-2xl border border-gray-100 hover:border-[#00B4D8]/30 hover:shadow-lg transition-all group">
                <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Source Attribution highlight */}
      <section className="py-20 bg-gradient-to-br from-[#F8FAFC] to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-[#00B4D8]/10 text-[#00B4D8] text-sm font-semibold mb-4">
                The Killer Feature
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Which job board actually hires people?
              </h2>
              <p className="text-lg text-gray-500 mb-6 leading-relaxed">
                Every quarter, HR managers ask: &quot;where should we post our next job?&quot; Most guess. HireWire answers with data.
              </p>
              <ul className="space-y-3">
                {[
                  'See conversion rates for every source',
                  'Compare cost-per-hire across channels',
                  'Stop spending on sources that don\'t convert',
                  'Double down on what actually works',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-[#00B4D8] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-[#0F4C81] to-[#00B4D8] hover:opacity-90 transition-opacity"
              >
                See it in action →
              </Link>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Source Attribution</h3>
              <div className="space-y-3">
                {[
                  { source: 'Employee Referral', rate: 25, color: 'bg-green-500' },
                  { source: 'LinkedIn', rate: 10, color: 'bg-blue-500' },
                  { source: 'Indeed', rate: 7, color: 'bg-purple-500' },
                  { source: 'Company Website', rate: 7, color: 'bg-orange-500' },
                  { source: 'AngelList', rate: 0, color: 'bg-pink-500' },
                ].map((item) => (
                  <div key={item.source}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700 font-medium">{item.source}</span>
                      <span className="text-gray-500">{item.rate}% hired</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full`}
                        style={{ width: `${item.rate === 0 ? 2 : item.rate * 4}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-100">
                <p className="text-sm text-green-800 font-medium">
                  💡 Employee referrals convert 3x better than LinkedIn and cost $0 in ad spend
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">HR managers love it</h2>
            <p className="text-gray-500">From teams just like yours.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="p-8 bg-[#F8FAFC] rounded-2xl border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic">&quot;{t.quote}&quot;</p>
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-gradient-to-br from-[#0F4C81] to-[#00B4D8] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple pricing. No surprises.</h2>
          <p className="text-blue-100 text-xl mb-8">Start free. Upgrade when you&apos;re ready.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              { tier: 'Starter', price: '$0', desc: '1 position, 25 candidates' },
              { tier: 'Growth', price: '$19', desc: 'Unlimited everything', highlight: true },
              { tier: 'Team', price: '$49', desc: 'Team collab + integrations' },
            ].map((p) => (
              <div key={p.tier} className={`p-6 rounded-2xl ${p.highlight ? 'bg-white text-[#0F4C81]' : 'bg-white/10 text-white border border-white/20'}`}>
                <div className="text-sm font-semibold mb-2 opacity-70">{p.tier}</div>
                <div className="text-3xl font-bold mb-1">{p.price}<span className="text-lg font-normal">/mo</span></div>
                <div className={`text-sm ${p.highlight ? 'text-gray-500' : 'text-blue-200'}`}>{p.desc}</div>
              </div>
            ))}
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center px-8 py-4 text-base font-semibold text-[#0F4C81] bg-white rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
          >
            See full pricing →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-7 h-7 rounded-md bg-gradient-to-br from-[#0F4C81] to-[#00B4D8]">
                <span className="text-white text-xs font-bold">⚡</span>
              </div>
              <span className="text-white font-bold">HireWire</span>
            </div>
            <p className="text-sm">© 2024 HireWire. Built for growing teams who hire smarter.</p>
            <div className="flex gap-6 text-sm">
              <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
              <Link href="/demo" className="hover:text-white transition-colors">Demo</Link>
              <Link href="/signup" className="hover:text-white transition-colors">Sign Up</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
