import { Candidate, Position, SourceData, Stage } from './types'

export const STAGES: Stage[] = ['Applied', 'Phone Screen', 'Interview', 'Offer', 'Hired']

export const SOURCE_COLORS: Record<string, string> = {
  'LinkedIn': 'bg-blue-100 text-blue-800',
  'Indeed': 'bg-purple-100 text-purple-800',
  'Employee Referral': 'bg-green-100 text-green-800',
  'Company Website': 'bg-orange-100 text-orange-800',
  'AngelList': 'bg-pink-100 text-pink-800',
  'Dribbble': 'bg-red-100 text-red-800',
}

export const INITIAL_CANDIDATES: Candidate[] = [
  { id: '1', name: 'Sarah Chen', role: 'Senior Engineer', source: 'LinkedIn', stage: 'Applied', daysInStage: 3 },
  { id: '2', name: 'Marcus Johnson', role: 'Product Manager', source: 'Indeed', stage: 'Phone Screen', daysInStage: 2 },
  { id: '3', name: 'Aisha Williams', role: 'Designer', source: 'Employee Referral', stage: 'Interview', daysInStage: 5 },
  { id: '4', name: 'David Park', role: 'Senior Engineer', source: 'LinkedIn', stage: 'Interview', daysInStage: 3 },
  { id: '5', name: 'Elena Rodriguez', role: 'Marketing Manager', source: 'Company Website', stage: 'Offer', daysInStage: 2 },
  { id: '6', name: 'James Liu', role: 'Data Analyst', source: 'Indeed', stage: 'Applied', daysInStage: 1 },
  { id: '7', name: 'Priya Sharma', role: 'Senior Engineer', source: 'LinkedIn', stage: 'Hired', daysInStage: 0 },
  { id: '8', name: 'Tom Bradley', role: 'DevOps', source: 'AngelList', stage: 'Applied', daysInStage: 5 },
  { id: '9', name: 'Grace Kim', role: 'Product Manager', source: 'LinkedIn', stage: 'Phone Screen', daysInStage: 4 },
  { id: '10', name: 'Carlos Mendez', role: 'Designer', source: 'Dribbble', stage: 'Phone Screen', daysInStage: 1 },
  { id: '11', name: 'Nina Patel', role: 'Data Analyst', source: 'Employee Referral', stage: 'Interview', daysInStage: 6 },
  { id: '12', name: 'Ryan Chen', role: 'Marketing Manager', source: 'LinkedIn', stage: 'Applied', daysInStage: 2 },
]

export const SOURCE_DATA: SourceData[] = [
  { source: 'LinkedIn', candidates: 40, phoneScreen: 22, interview: 14, offer: 8, hired: 4, conversionRate: 10, avgTimeToHire: 21 },
  { source: 'Employee Referral', candidates: 12, phoneScreen: 10, interview: 8, offer: 6, hired: 3, conversionRate: 25, avgTimeToHire: 14 },
  { source: 'Indeed', candidates: 28, phoneScreen: 14, interview: 8, offer: 4, hired: 2, conversionRate: 7, avgTimeToHire: 24 },
  { source: 'Company Website', candidates: 15, phoneScreen: 7, interview: 4, offer: 2, hired: 1, conversionRate: 7, avgTimeToHire: 19 },
  { source: 'AngelList', candidates: 8, phoneScreen: 3, interview: 2, offer: 1, hired: 0, conversionRate: 0, avgTimeToHire: 0 },
]

export const POSITIONS: Position[] = [
  {
    id: '1', title: 'Senior Engineer', openDate: '2024-01-15', candidates: 4, avgTimeInPipeline: 18,
    stageDistribution: [
      { stage: 'Applied', count: 1 }, { stage: 'Phone Screen', count: 0 },
      { stage: 'Interview', count: 2 }, { stage: 'Offer', count: 0 }, { stage: 'Hired', count: 1 }
    ]
  },
  {
    id: '2', title: 'Product Manager', openDate: '2024-01-20', candidates: 2, avgTimeInPipeline: 12,
    stageDistribution: [
      { stage: 'Applied', count: 0 }, { stage: 'Phone Screen', count: 2 },
      { stage: 'Interview', count: 0 }, { stage: 'Offer', count: 0 }, { stage: 'Hired', count: 0 }
    ]
  },
  {
    id: '3', title: 'Designer', openDate: '2024-01-22', candidates: 2, avgTimeInPipeline: 9,
    stageDistribution: [
      { stage: 'Applied', count: 0 }, { stage: 'Phone Screen', count: 1 },
      { stage: 'Interview', count: 1 }, { stage: 'Offer', count: 0 }, { stage: 'Hired', count: 0 }
    ]
  },
  {
    id: '4', title: 'Data Analyst', openDate: '2024-02-01', candidates: 2, avgTimeInPipeline: 7,
    stageDistribution: [
      { stage: 'Applied', count: 1 }, { stage: 'Phone Screen', count: 0 },
      { stage: 'Interview', count: 1 }, { stage: 'Offer', count: 0 }, { stage: 'Hired', count: 0 }
    ]
  },
  {
    id: '5', title: 'Marketing Manager', openDate: '2024-02-05', candidates: 2, avgTimeInPipeline: 8,
    stageDistribution: [
      { stage: 'Applied', count: 1 }, { stage: 'Phone Screen', count: 0 },
      { stage: 'Interview', count: 0 }, { stage: 'Offer', count: 1 }, { stage: 'Hired', count: 0 }
    ]
  },
  {
    id: '6', title: 'DevOps', openDate: '2024-02-10', candidates: 1, avgTimeInPipeline: 5,
    stageDistribution: [
      { stage: 'Applied', count: 1 }, { stage: 'Phone Screen', count: 0 },
      { stage: 'Interview', count: 0 }, { stage: 'Offer', count: 0 }, { stage: 'Hired', count: 0 }
    ]
  },
]
