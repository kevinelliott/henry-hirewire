'use client'

import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Candidate, Stage } from '@/lib/types'
import CandidateCard from './CandidateCard'
import { clsx } from 'clsx'

const STAGE_COLORS: Record<Stage, string> = {
  'Applied': 'bg-gray-100 text-gray-700',
  'Phone Screen': 'bg-blue-100 text-blue-700',
  'Interview': 'bg-purple-100 text-purple-700',
  'Offer': 'bg-orange-100 text-orange-700',
  'Hired': 'bg-green-100 text-green-700',
}

const STAGE_HEADER_COLORS: Record<Stage, string> = {
  'Applied': 'border-t-gray-400',
  'Phone Screen': 'border-t-blue-500',
  'Interview': 'border-t-purple-500',
  'Offer': 'border-t-orange-500',
  'Hired': 'border-t-green-500',
}

interface Props {
  stage: Stage
  candidates: Candidate[]
  onCardClick: (candidate: Candidate) => void
}

export default function KanbanColumn({ stage, candidates, onCardClick }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: stage })

  return (
    <div className="flex-1 min-w-[220px] max-w-[280px]">
      <div className={clsx(
        'bg-gray-50 rounded-xl border-t-4 h-full',
        STAGE_HEADER_COLORS[stage]
      )}>
        <div className="p-3 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm text-gray-800">{stage}</h3>
            <span className={clsx('text-xs px-2 py-0.5 rounded-full font-bold', STAGE_COLORS[stage])}>
              {candidates.length}
            </span>
          </div>
        </div>
        <div
          ref={setNodeRef}
          className={clsx(
            'p-3 space-y-3 min-h-[400px] transition-colors rounded-b-xl',
            isOver ? 'bg-[#00B4D8]/5' : ''
          )}
        >
          <SortableContext items={candidates.map(c => c.id)} strategy={verticalListSortingStrategy}>
            {candidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                onClick={() => onCardClick(candidate)}
              />
            ))}
          </SortableContext>
          {candidates.length === 0 && (
            <div className="flex items-center justify-center h-24 border-2 border-dashed border-gray-200 rounded-xl">
              <p className="text-xs text-gray-400">Drop here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
