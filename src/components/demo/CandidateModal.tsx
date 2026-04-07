'use client'

import { Candidate, Stage } from '@/lib/types'
import { SOURCE_COLORS, STAGES } from '@/lib/demo-data'
import { X, Clock, User, Briefcase } from 'lucide-react'
import { clsx } from 'clsx'

interface Props {
  candidate: Candidate | null
  onClose: () => void
  onStageChange: (candidateId: string, newStage: Stage) => void
}

export default function CandidateModal({ candidate, onClose, onStageChange }: Props) {
  if (!candidate) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#00B4D8] flex items-center justify-center text-white font-bold text-lg">
                {candidate.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{candidate.name}</h2>
                <p className="text-gray-500 text-sm">{candidate.role}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                <User className="w-3 h-3" /> Source
              </div>
              <span className={clsx('text-sm px-2 py-0.5 rounded-full font-medium', SOURCE_COLORS[candidate.source] || 'bg-gray-100 text-gray-700')}>
                {candidate.source}
              </span>
            </div>
            <div className="p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                <Clock className="w-3 h-3" /> Time in stage
              </div>
              <p className="text-sm font-semibold text-gray-800">
                {candidate.stage === 'Hired' ? 'Hired!' : `${candidate.daysInStage} days`}
              </p>
            </div>
            <div className="p-3 bg-gray-50 rounded-xl col-span-2">
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                <Briefcase className="w-3 h-3" /> Current stage
              </div>
              <p className="text-sm font-semibold text-gray-800">{candidate.stage}</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">Move to stage:</p>
            <div className="grid grid-cols-2 gap-2">
              {STAGES.map((stage) => (
                <button
                  key={stage}
                  onClick={() => {
                    onStageChange(candidate.id, stage)
                    onClose()
                  }}
                  className={clsx(
                    'px-3 py-2 rounded-lg text-xs font-medium border transition-all',
                    candidate.stage === stage
                      ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                      : 'border-gray-200 text-gray-700 hover:border-[#00B4D8] hover:bg-[#00B4D8]/5'
                  )}
                >
                  {stage}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-xs text-blue-700 font-medium mb-1">Demo Mode</p>
            <p className="text-xs text-blue-600">
              In the full app, you&apos;d see full contact info, interview notes, resume, and email history here.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
