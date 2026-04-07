'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Candidate } from '@/lib/types'
import { SOURCE_COLORS } from '@/lib/demo-data'
import { Clock } from 'lucide-react'
import { clsx } from 'clsx'

interface Props {
  candidate: Candidate
  onClick: () => void
}

export default function CandidateCard({ candidate, onClick }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: candidate.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className={clsx(
        'bg-white rounded-xl p-4 shadow-sm border cursor-grab active:cursor-grabbing transition-all',
        isDragging ? 'opacity-50 shadow-2xl border-[#00B4D8] scale-105' : 'border-gray-100 hover:border-[#00B4D8]/40 hover:shadow-md'
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="font-semibold text-gray-900 text-sm">{candidate.name}</p>
          <p className="text-xs text-gray-500 mt-0.5">{candidate.role}</p>
        </div>
      </div>
      <div className="flex items-center justify-between mt-3">
        <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', SOURCE_COLORS[candidate.source] || 'bg-gray-100 text-gray-700')}>
          {candidate.source}
        </span>
        {candidate.stage !== 'Hired' && (
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Clock className="w-3 h-3" />
            {candidate.daysInStage}d
          </span>
        )}
        {candidate.stage === 'Hired' && (
          <span className="text-xs text-green-600 font-medium">✓ Hired</span>
        )}
      </div>
    </div>
  )
}
