'use client'

import { useState } from 'react'
import PipelineTab from '@/components/demo/PipelineTab'
import SourceTab from '@/components/demo/SourceTab'
import PositionsTab from '@/components/demo/PositionsTab'
import TimeToHireTab from '@/components/demo/TimeToHireTab'
import { Info, Columns, BarChart2, Briefcase, Clock } from 'lucide-react'
import { clsx } from 'clsx'

const TABS = [
  { id: 'pipeline', label: 'Pipeline', icon: Columns },
  { id: 'source', label: 'Source Attribution', icon: BarChart2 },
  { id: 'positions', label: 'Open Positions', icon: Briefcase },
  { id: 'time', label: 'Time-to-Hire', icon: Clock },
]

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState('pipeline')
  const [filterRole, setFilterRole] = useState<string | undefined>(undefined)

  const handleFilterRole = (role: string | undefined) => {
    setFilterRole(role)
    setActiveTab('pipeline')
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Demo Banner */}
      <div className="bg-gradient-to-r from-[#0F4C81] to-[#00B4D8] text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-sm">
          <Info className="w-4 h-4 flex-shrink-0" />
          <p>
            <strong>Interactive Demo</strong> — No signup required. Drag candidates between stages, explore your pipeline.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Hiring Pipeline Demo</h1>
          <p className="text-gray-500">Acme Corp — Q1 2024 Hiring</p>
        </div>

        {/* Filter indicator */}
        {filterRole && (
          <div className="mb-4 flex items-center gap-2">
            <span className="px-3 py-1 bg-[#0F4C81] text-white rounded-full text-sm font-medium">
              Filtered: {filterRole}
            </span>
            <button
              onClick={() => setFilterRole(undefined)}
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Clear filter
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1 border border-gray-100 shadow-sm mb-8 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                'flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex-shrink-0',
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#0F4C81] to-[#00B4D8] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'pipeline' && <PipelineTab filterRole={filterRole} />}
        {activeTab === 'source' && <SourceTab />}
        {activeTab === 'positions' && (
          <PositionsTab onFilterRole={handleFilterRole} activeFilter={filterRole} />
        )}
        {activeTab === 'time' && <TimeToHireTab />}
      </div>
    </div>
  )
}
