'use client'

import { useState, useCallback } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
  DragOverlay,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import { Candidate, Stage } from '@/lib/types'
import { INITIAL_CANDIDATES, STAGES } from '@/lib/demo-data'
import KanbanColumn from './KanbanColumn'
import CandidateModal from './CandidateModal'
import CandidateCard from './CandidateCard'

interface Props {
  filterRole?: string
}

export default function PipelineTab({ filterRole }: Props) {
  const [candidates, setCandidates] = useState<Candidate[]>(INITIAL_CANDIDATES)
  const [activeCandidate, setActiveCandidate] = useState<Candidate | null>(null)
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  )

  const displayCandidates = filterRole
    ? candidates.filter(c => c.role === filterRole)
    : candidates

  const getCandidatesForStage = (stage: Stage) =>
    displayCandidates.filter(c => c.stage === stage)

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const candidate = candidates.find(c => c.id === event.active.id)
    setActiveCandidate(candidate || null)
  }, [candidates])

  const handleDragOver = useCallback((event: DragOverEvent) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    if (activeId === overId) return

    const activeCandidate = candidates.find(c => c.id === activeId)
    if (!activeCandidate) return

    // Check if dropped over a stage column
    if (STAGES.includes(overId as Stage)) {
      setCandidates(prev =>
        prev.map(c => c.id === activeId ? { ...c, stage: overId as Stage } : c)
      )
      return
    }

    // Check if dropped over another candidate
    const overCandidate = candidates.find(c => c.id === overId)
    if (overCandidate && overCandidate.stage !== activeCandidate.stage) {
      setCandidates(prev =>
        prev.map(c => c.id === activeId ? { ...c, stage: overCandidate.stage } : c)
      )
    }
  }, [candidates])

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event
    setActiveCandidate(null)

    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    if (activeId === overId) return

    const activeCandidate = candidates.find(c => c.id === activeId)
    const overCandidate = candidates.find(c => c.id === overId)

    if (!activeCandidate) return

    if (overCandidate && activeCandidate.stage === overCandidate.stage) {
      // Reorder within same column
      const stageCandidates = candidates.filter(c => c.stage === activeCandidate.stage)
      const oldIndex = stageCandidates.findIndex(c => c.id === activeId)
      const newIndex = stageCandidates.findIndex(c => c.id === overId)
      const reordered = arrayMove(stageCandidates, oldIndex, newIndex)

      setCandidates(prev => {
        const otherCandidates = prev.filter(c => c.stage !== activeCandidate.stage)
        return [...otherCandidates, ...reordered]
      })
    }
  }, [candidates])

  const handleStageChange = (candidateId: string, newStage: Stage) => {
    setCandidates(prev =>
      prev.map(c => c.id === candidateId ? { ...c, stage: newStage } : c)
    )
  }

  return (
    <>
      <div className="overflow-x-auto pb-4">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 min-w-max">
            {STAGES.map(stage => (
              <KanbanColumn
                key={stage}
                stage={stage}
                candidates={getCandidatesForStage(stage)}
                onCardClick={setSelectedCandidate}
              />
            ))}
          </div>
          <DragOverlay>
            {activeCandidate ? (
              <CandidateCard
                candidate={activeCandidate}
                onClick={() => {}}
              />
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      <CandidateModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
        onStageChange={handleStageChange}
      />
    </>
  )
}
