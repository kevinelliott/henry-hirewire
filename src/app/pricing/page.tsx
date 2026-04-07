import Link from 'next/link'
import { CheckCircle, XCircle } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'Perfect for trying it out',
    features: [
      '1 open position',
      'Up to 25 candidates',
      'Basic pipeline kanban',
      'Source tracking',
      'Email support',
    ],
    notIncluded: [
      'Source attribution dashboard',
      'Time-to-hire analytics',
      'Export to CSV',
      'Team collaboration',
      'Slack notifications',
      'API access',
    ],
    cta: 'Get Started Free',
    href: '/signup',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '$19',
    period: '/month',
    description: 'For teams actively hiring',
    features: [
      'Unlimited open positions',
      'Unlimited candidates',
      'Pipeline kanban',
      'Source attribution dashboard',
      'Time-to-hire analytics',
      'Export to CSV',
      'Priority email support',
    ],
    notIncluded: [
      'Team collaboration',
      'Custom pipeline stages',
      'Slack notifications',
      'API access',
    ],
    cta: 'Start Free Trial',
    href: '/signup',
    highlight: true,
  },
  {
    name: 'Team',
    price: '$49',
    period: '/month',
    description: 'For scaling HR teams',
    features: [
      'Everything in Growth',
      'Team collaboration',
      'Custom pipeline stages',
      'Slack notifications',
      'API access',
      'Dedicated support',
      'SSO / SAML',
    ],
    notIncluded: [],
    cta: 'Start Free Trial',
    href: '/signup',
    highlight: false,
  },
]

const comparison = [
  { feature: 'Monthly price', hirewire: '$19', greenhouse: '$500+', lever: '$500+', hirewireWins: true },
  { feature: 'Setup time', hirewire: '5 minutes', greenhouse: '2+ weeks', lever: '1-2 weeks', hirewireWins: true },
  { feature: 'Contract required', hirewire: 'No', greenhouse: 'Annual', lever: 'Annual', hirewireWins: true },
  { feature: 'Source attribution', hirewire: '✓', greenhouse: '✓', lever: '✓', hirewireWins: false },
  { feature: 'Kanban pipeline', hirewire: '✓', greenhouse: '✓', lever: '✓', hirewireWins: false },
  { feature: 'Time-to-hire analytics', hirewire: '✓', greenhouse: '✓', lever: '✓', hirewireWins: false },
  { feature: 'Built for SMBs', hirewire: '✓', greenhouse: '✗', lever: '✗', hirewireWins: true },
  { feature: 'No implementation fee', hirewire: '✓', greenhouse: '✗', lever: '✗', hirewireWins: true },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F4C81] to-[#00B4D8] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, honest pricing</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Greenhouse charges $500+/month for features you&apos;ll never use. We charge $19 for everything you need.
          </p>
        </div>
      </div>

      {/* Plans */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 flex flex-col ${
                plan.highlight
                  ? 'bg-gradient-to-br from-[#0F4C81] to-[#00B4D8] text-white shadow-2xl scale-105'
                  : 'bg-white border border-gray-200 shadow-sm'
              }`}
            >
              {plan.highlight && (
                <div className="text-xs font-bold uppercase tracking-wider bg-white/20 rounded-full px-3 py-1 w-fit mb-4">
                  Most Popular
                </div>
              )}
              <div className="mb-6">
                <h3 className={`text-xl font-bold mb-1 ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.highlight ? 'text-blue-100' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-bold ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? 'text-blue-100' : 'text-gray-500'}`}>
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? 'text-[#7FDCF0]' : 'text-[#00B4D8]'}`} />
                    <span className={plan.highlight ? 'text-blue-50' : 'text-gray-700'}>{f}</span>
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <XCircle className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? 'text-blue-300' : 'text-gray-300'}`} />
                    <span className={plan.highlight ? 'text-blue-200' : 'text-gray-400'}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`w-full text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all ${
                  plan.highlight
                    ? 'bg-white text-[#0F4C81] hover:bg-blue-50'
                    : 'bg-gradient-to-r from-[#0F4C81] to-[#00B4D8] text-white hover:opacity-90'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-8 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">How we compare</h2>
            <p className="text-gray-500">We&apos;re not Greenhouse. We&apos;re not Lever. We&apos;re built for teams like yours.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left p-4 text-sm font-semibold text-gray-700">Feature</th>
                  <th className="p-4 text-sm font-bold text-[#0F4C81]">HireWire</th>
                  <th className="p-4 text-sm font-semibold text-gray-500">Greenhouse</th>
                  <th className="p-4 text-sm font-semibold text-gray-500">Lever</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-gray-50/50' : 'bg-white'}>
                    <td className="p-4 text-sm text-gray-700 font-medium">{row.feature}</td>
                    <td className={`p-4 text-sm text-center font-semibold ${row.hirewireWins ? 'text-[#0F4C81]' : 'text-gray-600'}`}>
                      {row.hirewire}
                    </td>
                    <td className="p-4 text-sm text-center text-gray-500">{row.greenhouse}</td>
                    <td className="p-4 text-sm text-center text-gray-500">{row.lever}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
