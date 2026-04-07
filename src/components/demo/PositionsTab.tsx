'use client'

import { POSITIONS, STAGES } from '@/lib/demo-data'
import { Stage } from '@/lib/types'
import { clsx } from 'clsx'

const STAGE_COLORS: Record<Stage, string> = {
  'Applied': 'bg-gray-400',
  'Phone Screen': 'bg-blue-500',
  'Interview': 'bg-purple-500',
  'Offer': 'bg-orange-500',
  'Hired': 'bg-green-500',
}

interface Props {
  onFilterRole: (role: string | undefined) => void
  activeFilter?: string
}

export default function PositionsTab({ onFilterRole, activeFilter }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <h3 className="font-semibold text-gray-900">Open Positions</h3>
        <p className="text-sm text-gray-500 mt-1">Click a position to filter the pipeline view</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <th className="text-left p-4">Position</th>
              <th className="p-4 text-center">Open Date</th>
              <th className="p-4 text-center">Candidates</th>
              <th className="p-4 text-center">Avg Days</th>
              <th className="p-4">Stage Distribution</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {POSITIONS.map((position) => {
              const total = position.stageDistribution.reduce((sum, s) => sum + s.count, 0)
              const isActive = activeFilter === position.title
              return (
                <tr
                  key={position.id}
                  className={clsx(
                    'hover:bg-blue-50/50 transition-colors cursor-pointer',
                    isActive ? 'bg-blue-50' : ''
                  )}
                  onClick={() => onFilterRole(isActive ? undefined : position.title)}
                >
                  <td className="p-4">
                    <p className={`font-medium ${isActive ? 'text-[#0F4C81]' : 'text-gray-900'}`}>
                      {position.title}
                    </p>
                    {isActive && (
                      <p className="text-xs text-[#00B4D8] mt-0.5">Pipeline filtered to this role ↑</p>
                    )}
                  </td>
                  <td className="p-4 text-center text-gray-600">{position.openDate}</td>
                  <td className="p-4 text-center font-semibold text-gray-900">{position.candidates}</td>
                  <td className="p-4 text-center text-gray-600">{position.avgTimeInPipeline}d</td>
                  <td className="p-4">
                    {total > 0 ? (
                      <div className="flex gap-0.5 h-3 rounded-full overflow-hidden min-w-[120px]">
                        {STAGES.map((stage) => {
                          const stageCount = position.stageDistribution.find(s => s.stage === stage)?.count || 0
                          if (stageCount === 0) return null
                          return (
                            <div
                              key={stage}
                              className={`${STAGE_COLORS[stage]}`}
                              style={{ width: `${(stageCount / total) * 100}%` }}
                              title={`${stage}: ${stageCount}`}
                            />
                          )
                        })}
                      </div>
                    ) : (
                      <span className="text-gray-400 text-xs">No candidates</span>
                    )}
                  </td>
                  <td className="p-4">
                    <button className={`text-xs font-medium px-3 py-1 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#0F4C81] text-white'
                        : 'text-[#00B4D8] hover:bg-[#00B4D8]/10'
                    }`}>
                      {isActive ? 'Clear' : 'Filter'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
