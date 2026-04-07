'use client'

import { SOURCE_DATA } from '@/lib/demo-data'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const CHART_COLORS = ['#0F4C81', '#00B4D8', '#7C3AED', '#EA580C', '#EC4899']

const chartData = SOURCE_DATA.map(s => ({
  name: s.source,
  'Conversion %': s.conversionRate,
}))

export default function SourceTab() {
  return (
    <div className="space-y-8">
      {/* Callout */}
      <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
        <span className="text-2xl">💡</span>
        <div>
          <p className="font-semibold text-green-800">Employee referrals convert 3x better than LinkedIn and cost $0 in ad spend</p>
          <p className="text-sm text-green-700 mt-1">Consider launching a formal referral program before spending more on LinkedIn job ads.</p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Hire Conversion Rate by Source</h3>
        <p className="text-sm text-gray-500 mb-6">% of applicants who got hired</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip formatter={(v) => [`${v}%`, 'Conversion Rate']} />
            <Bar dataKey="Conversion %" radius={[6, 6, 0, 0]}>
              {chartData.map((_, index) => (
                <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Source Attribution Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="text-left p-4">Source</th>
                <th className="p-4 text-center">Candidates</th>
                <th className="p-4 text-center">Phone Screen</th>
                <th className="p-4 text-center">Interview</th>
                <th className="p-4 text-center">Offer</th>
                <th className="p-4 text-center">Hired</th>
                <th className="p-4 text-center">Conversion</th>
                <th className="p-4 text-center">Avg Time-to-Hire</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {SOURCE_DATA.map((row, i) => (
                <tr key={row.source} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                  <td className="p-4 font-medium text-gray-900">{row.source}</td>
                  <td className="p-4 text-center text-gray-600">{row.candidates}</td>
                  <td className="p-4 text-center text-gray-600">{row.phoneScreen}</td>
                  <td className="p-4 text-center text-gray-600">{row.interview}</td>
                  <td className="p-4 text-center text-gray-600">{row.offer}</td>
                  <td className="p-4 text-center font-semibold text-green-700">{row.hired}</td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                      row.conversionRate >= 20 ? 'bg-green-100 text-green-700' :
                      row.conversionRate >= 10 ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {row.conversionRate}%
                    </span>
                  </td>
                  <td className="p-4 text-center text-gray-600">
                    {row.avgTimeToHire > 0 ? `${row.avgTimeToHire} days` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
