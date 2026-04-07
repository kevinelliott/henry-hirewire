export type Stage = 'Applied' | 'Phone Screen' | 'Interview' | 'Offer' | 'Hired'

export interface Candidate {
  id: string
  name: string
  role: string
  source: string
  stage: Stage
  daysInStage: number
  email?: string
  notes?: string
  avatar?: string
}

export interface Position {
  id: string
  title: string
  openDate: string
  candidates: number
  avgTimeInPipeline: number
  stageDistribution: { stage: Stage; count: number }[]
}

export interface SourceData {
  source: string
  candidates: number
  phoneScreen: number
  interview: number
  offer: number
  hired: number
  conversionRate: number
  avgTimeToHire: number
}
