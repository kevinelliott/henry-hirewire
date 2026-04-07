'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const stageMetrics = [
  { stage: 'Applied', avgDays: 2.3, color: '#94A3B8' },
  { stage: 'Phone Screen', avgDays: 4.1, color: '#3B82F6' },
  { stage: 'Interview', avgDays: 8.2, color: '#7C3AED' },
  { stage: 'Offer', avgDays: 3.5, color: '#EA580C' },
]

const roleTimeData = [
  { role: 'Senior Engineer', days: 24.3 },
  { role: 'Product Manager', days: 18.8 },
  { role: 'Marketing Manager', days: 16.2 },
  { role: 'Data Analyst', days: 14.7 },
  { role: 'DevOps', days: 12.1 },
  { role: 'Designer', days: 10.4 },
]

export default function TimeToHireTab() {
  return (
    <div className="space-y-8">
      {/* Benchmark Banner */}
      <div className="p-4 bg-[#0F4C81] text-white rounded-xl flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="font-bold text-lg">Total avg. time-to-hire: 18.1 days</p>
          <p className="text-blue-200 text-sm">Industry average is 36 days — you&apos;re hiring 50% faster</p>
        </div>
        <div className="text-4xl font-black text-[#00B4D8]">50% faster</div>
      </div>

      {/* Stage Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stageMetrics.map((m) => (
          <div key={m.stage} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{m.stage}</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{m.avgDays}d</div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mt-3">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${(m.avgDays / 8.2) * 100}%`,
                  backgroundColor: m.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Time by Role Chart */}
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Time-to-Hire by Role</h3>
        <p className="text-sm text-gray-500 mb-6">Engineers take longest — consider streamlining the technical interview loop</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={roleTimeData} layout="vertical" margin={{ top: 0, right: 30, left: 80, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}d`} />
            <YAxis type="category" dataKey="role" tick={{ fontSize: 12 }} width={80} />
            <Tooltip formatter={(v) => [`${v} days`, 'Avg Time-to-Hire']} />
            <Bar dataKey="days" radius={[0, 6, 6, 0]}>
              {roleTimeData.map((_, index) => (
                <Cell
                  key={index}
                  fill={index === 0 ? '#0F4C81' : `rgba(15, 76, 129, ${1 - index * 0.13})`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Insight Box */}
      <div className="p-5 bg-amber-50 border border-amber-200 rounded-xl">
        <p className="font-semibold text-amber-800 mb-2">⚠️ Bottleneck detected: Interview stage</p>
        <p className="text-sm text-amber-700">
          Candidates spend 8.2 days in the Interview stage on average — nearly twice as long as other stages.
          Consider batching interviews or adding more interviewers to reduce dropout risk.
        </p>
      </div>
    </div>
  )
}
