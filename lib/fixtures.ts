/*
 * Hardcoded fixtures for the prototype. Throwaway — no env vars, no auth, no
 * real network calls. Shapes mirror the gp-api / gp-webapp types referenced in
 * the Task 1 inventory; extension fields the prototype needs (assignee, hours,
 * cost, votersReached, channelPreference, etc.) are added inline.
 *
 * Race: a plausible Win-ICP race based on the VoC quote from the PRD
 * (Athens-Clarke County Commission, GA — Georgia, candidate, 2026-04-21).
 * "Today": 2026-05-02 per the prototype context. Election: 2026-11-03.
 */

// =============================================================================
// CONSTANTS (PRD §Solution Inputs — system constants)
// =============================================================================

export const COST_PER_TEXT = 0.035
export const COST_PER_ROBOCALL = 0.045
export const DOORS_PER_HOUR = 20
export const CALLS_PER_HOUR = 20
export const VOTER_CONTACT_GOAL_MULTIPLIER = 5 // 5 × win number
export const RECOMMENDED_TEXT_CAMPAIGNS = 8 // 8 text-message campaigns to all cell voters

// =============================================================================
// CAMPAIGN / RACE METADATA
// (mirrors gp-webapp helpers/types.ts Campaign + RaceTargetMetrics)
// =============================================================================

export const TODAY = '2026-05-02'
export const ELECTION_DATE = '2026-11-03'

export const campaign = {
  id: 4242,
  slug: 'georgia-walker',
  isActive: true,
  isPro: false, // PRD: Free tier — locks visible on SMS/robocall
  isDemo: false,
  tier: 'free',
  firstName: 'Georgia',
  lastName: 'Walker',
  name: 'Georgia Walker',
  party: 'Independent',
  office: 'County Commission',
  positionName: 'County Commission, District 9',
  city: 'Athens',
  county: 'Athens-Clarke',
  state: 'GA',
  electionDate: ELECTION_DATE,
  details: {
    state: 'GA',
    ballotLevel: 'CITY',
    electionDate: ELECTION_DATE,
    runForOffice: 'yes' as const,
    pledged: true,
    party: 'Independent',
    district: 'District 9',
    normalizedOffice: 'County Commission',
    level: 'CITY',
    pastExperience: 'Two terms on the local school council.',
    occupation: 'Elementary school teacher',
    funFact: 'Volunteer firefighter for 4 years.',
  },
  raceTargetMetrics: {
    projectedTurnout: 4200,
    winNumber: 1000,
    voterContactGoal: 5000, // 5 × win number
  },
  completedTaskIds: [],
} as const

export const user = {
  firstName: 'Georgia',
  lastName: 'Walker',
  email: 'georgia@example.com',
}

// =============================================================================
// L2 VOTER FILE COUNTS
// (used to size paid campaigns + door/phone capacity per the PRD math)
// =============================================================================

export const voterFile = {
  totalVoters: 3500,
  cellPhoneVoters: 3200,
  landlineVoters: 1400,
  cellAndLandlineVoters: 1100, // target list for phone-banking
  doors: 2800,
}

// =============================================================================
// INTAKE STATE — seed (post-onboarding submission)
// PRD §User Stories § Seed Campaign State + § Volunteer Roster
// =============================================================================

export type ChannelPreference = 'door-knock' | 'phone-bank' | 'both'

export type WeeklyHours = {
  mon: number
  tue: number
  wed: number
  thu: number
  fri: number
  sat: number
  sun: number
}

export type Volunteer = {
  id: string
  name: string
  hoursPerDay: WeeklyHours
  channel: ChannelPreference
}

export type IntakeState = {
  availableBudget: number
  candidateHours: WeeklyHours
  volunteers: Volunteer[]
  votersContactedToDate: number
  hasIntroducedSelf: boolean
}

export const initialIntake: IntakeState = {
  availableBudget: 400,
  candidateHours: {
    mon: 2,
    tue: 2,
    wed: 2,
    thu: 2,
    fri: 2,
    sat: 6,
    sun: 6,
  },
  volunteers: [
    {
      id: 'vol-1',
      name: 'Justin Hanson',
      hoursPerDay: { mon: 0, tue: 1, wed: 0, thu: 1, fri: 0, sat: 3, sun: 3 },
      channel: 'door-knock',
    },
    {
      id: 'vol-2',
      name: 'Bryan Levine',
      hoursPerDay: { mon: 1, tue: 1, wed: 1, thu: 1, fri: 0, sat: 0, sun: 0 },
      channel: 'phone-bank',
    },
    {
      id: 'vol-3',
      name: 'Farhad Mohit',
      hoursPerDay: { mon: 0, tue: 0, wed: 2, thu: 0, fri: 0, sat: 2, sun: 2 },
      channel: 'both',
    },
  ],
  votersContactedToDate: 80,
  hasIntroducedSelf: false,
}

// =============================================================================
// FUNDRAISING TARGET + CHANNEL VERDICT (computed from intake + voter file)
// PRD §Solution Operation — fundraising-goal routine + mass-outreach decision rules
// =============================================================================

const recommendedPlanCost =
  voterFile.cellPhoneVoters * RECOMMENDED_TEXT_CAMPAIGNS * COST_PER_TEXT
// 3,200 × 8 × $0.035 = $896
const weeksRemaining = 26 // 2026-05-02 → 2026-11-03

export const fundraisingTarget = {
  recommendedPlanCost, // $896.00
  availableBudget: initialIntake.availableBudget, // $400
  totalGoal: Math.max(0, recommendedPlanCost - initialIntake.availableBudget), // $496
  weeksRemaining,
  weeklyTarget: Math.ceil(
    Math.max(0, recommendedPlanCost - initialIntake.availableBudget) /
      weeksRemaining,
  ), // ~$19
}

export type ChannelVerdict =
  | 'free-outreach-heavy'
  | 'balanced'
  | 'paid-outreach-heavy'

export const channelVerdict = {
  verdict: 'free-outreach-heavy' as ChannelVerdict,
  // PRD: "no available budget" rule fires when budget can't fund ANY paid
  // campaigns. Here we have $400 — enough for ~3 text sends ($112 each) but
  // far short of the recommended 8-cycle cadence ($896). Closest match per
  // PRD: budget-short → door-knock-heavy plan + weekly fundraising blocks.
  affordableTextCampaigns: 3,
  affordableRobocallCampaigns: 1,
  rationale:
    "Your $400 budget covers about 3 text campaigns and 1 robocall — short of the 8 text campaigns the recommended cadence wants. Plan leans on door-knocking and adds weekly fundraising blocks to grow your budget.",
}

// =============================================================================
// CAMPAIGN TASKS (multi-week dated plan)
// (mirrors gp-api CampaignTask shape; flowType maps to CampaignTaskType enum)
// =============================================================================

export type TaskFlowType =
  | 'text'
  | 'robocall'
  | 'doorKnocking'
  | 'phoneBanking'
  | 'events'
  | 'awareness'
  | 'education'

export type CampaignTask = {
  id: string
  title: string
  description: string
  cta?: string
  flowType: TaskFlowType
  week: number
  date: string // YYYY-MM-DD
  proRequired?: boolean
  completed: boolean
  // Prototype-only sizing fields:
  assignee?: string // 'You' or volunteer name
  hours?: number
  cost?: number // dollars
  votersReached?: number
  isIntro?: boolean // marks the one-time intro campaign in week 1
}

// Helper to build dates from "today + N days"
const dayOffset = (days: number): string => {
  const d = new Date(TODAY + 'T00:00:00')
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

export const tasks: CampaignTask[] = [
  // ---- Week 1 (current week) -------------------------------------------------
  {
    id: 'task-w1-intro-text',
    title: 'Introductory text campaign',
    description:
      'A first-touch SMS to all 3,200 voters with a cell phone — introduce yourself before you ask for the vote.',
    cta: 'Set up text campaign',
    flowType: 'text',
    week: 1,
    date: dayOffset(2),
    proRequired: true,
    completed: false,
    assignee: 'You',
    cost: 112, // 3,200 × $0.035
    votersReached: 3200,
    isIntro: true,
  },
  {
    id: 'task-w1-fundraising-1',
    title: 'Coffee fundraiser at Hendershot\'s',
    description:
      'Casual donor meet-and-greet. Bring 8–10 supporters; aim for ~$50 each = $400.',
    cta: 'Open event details',
    flowType: 'events',
    week: 1,
    date: dayOffset(3),
    completed: false,
    assignee: 'You',
    hours: 2,
  },
  {
    id: 'task-w1-doorknock-sat-you',
    title: 'Door-knocking, Saturday block',
    description:
      'Cluster: Five Points precinct. Your share of the team shift.',
    cta: 'View walk list',
    flowType: 'doorKnocking',
    week: 1,
    date: dayOffset(4),
    completed: false,
    assignee: 'You',
    hours: 2,
    votersReached: 40,
  },
  {
    id: 'task-w1-doorknock-sat-justin',
    title: 'Door-knocking, Saturday block',
    description:
      "Cluster: Five Points precinct. Justin's share of the team shift.",
    cta: 'View walk list',
    flowType: 'doorKnocking',
    week: 1,
    date: dayOffset(4),
    completed: false,
    assignee: 'Justin Hanson',
    hours: 2,
    votersReached: 40,
  },
  {
    id: 'task-w1-doorknock-sat-farhad',
    title: 'Door-knocking, Saturday block',
    description:
      "Cluster: Five Points precinct. Farhad's share of the team shift.",
    cta: 'View walk list',
    flowType: 'doorKnocking',
    week: 1,
    date: dayOffset(4),
    completed: false,
    assignee: 'Farhad Mohit',
    hours: 2,
    votersReached: 40,
  },
  {
    id: 'task-w1-phonebank-mon',
    title: 'Phone-bank, Monday evening',
    description:
      'Call list: voters with cell + landline. ~20 calls/hr; voicemails count as reach.',
    cta: 'View call sheet',
    flowType: 'phoneBanking',
    week: 1,
    date: dayOffset(0),
    completed: true,
    assignee: 'Bryan Levine',
    hours: 1,
    votersReached: 20,
  },

  // ---- Week 2 ---------------------------------------------------------------
  {
    id: 'task-w2-text',
    title: 'Weekly SMS — Issue spotlight: zoning',
    description:
      'Second send of the cycle. ~3,200 voters with cell phones.',
    cta: 'Set up text campaign',
    flowType: 'text',
    week: 2,
    date: dayOffset(9),
    proRequired: true,
    completed: false,
    assignee: 'You',
    cost: 112,
    votersReached: 3200,
  },
  {
    id: 'task-w2-doorknock-sat-you',
    title: 'Door-knocking, Saturday block',
    description:
      "Cluster: Boulevard precinct. Your share of the team shift.",
    cta: 'View walk list',
    flowType: 'doorKnocking',
    week: 2,
    date: dayOffset(11),
    completed: false,
    assignee: 'You',
    hours: 2.5,
    votersReached: 50,
  },
  {
    id: 'task-w2-doorknock-sat-justin',
    title: 'Door-knocking, Saturday block',
    description:
      "Cluster: Boulevard precinct. Justin's share of the team shift.",
    cta: 'View walk list',
    flowType: 'doorKnocking',
    week: 2,
    date: dayOffset(11),
    completed: false,
    assignee: 'Justin Hanson',
    hours: 2.5,
    votersReached: 50,
  },
  {
    id: 'task-w2-doorknock-sat-farhad',
    title: 'Door-knocking, Saturday block',
    description:
      "Cluster: Boulevard precinct. Farhad's share of the team shift.",
    cta: 'View walk list',
    flowType: 'doorKnocking',
    week: 2,
    date: dayOffset(11),
    completed: false,
    assignee: 'Farhad Mohit',
    hours: 2,
    votersReached: 40,
  },
  {
    id: 'task-w2-fundraising',
    title: 'Call-time block: 10 prior donors',
    description:
      'Personal asks via phone. Target: $250 raised this week toward your $19/wk pace (you\'re building cushion).',
    cta: 'Open call list',
    flowType: 'events',
    week: 2,
    date: dayOffset(8),
    completed: false,
    assignee: 'You',
    hours: 1,
  },

  // ---- Week 3 ---------------------------------------------------------------
  {
    id: 'task-w3-robocall',
    title: 'Robocall — Landline voters',
    description:
      '~1,400 landline voters. Pre-recorded 30-second message; voicemails count as reach.',
    cta: 'Set up robocall',
    flowType: 'robocall',
    week: 3,
    date: dayOffset(15),
    proRequired: true,
    completed: false,
    assignee: 'You',
    cost: 63,
    votersReached: 1400,
  },
  {
    id: 'task-w3-doorknock-sat-you',
    title: 'Door-knocking, Saturday block',
    description:
      "Cluster: Cobbham precinct. Your share of the team shift.",
    cta: 'View walk list',
    flowType: 'doorKnocking',
    week: 3,
    date: dayOffset(18),
    completed: false,
    assignee: 'You',
    hours: 3,
    votersReached: 60,
  },
  {
    id: 'task-w3-doorknock-sat-justin',
    title: 'Door-knocking, Saturday block',
    description:
      "Cluster: Cobbham precinct. Justin's share of the team shift.",
    cta: 'View walk list',
    flowType: 'doorKnocking',
    week: 3,
    date: dayOffset(18),
    completed: false,
    assignee: 'Justin Hanson',
    hours: 3,
    votersReached: 60,
  },
  {
    id: 'task-w3-phonebank-wed-bryan',
    title: 'Phone-bank, Wednesday evening',
    description:
      'Call list: voters with cell + landline. Voicemails count as reach.',
    cta: 'View call sheet',
    flowType: 'phoneBanking',
    week: 3,
    date: dayOffset(17),
    completed: false,
    assignee: 'Bryan Levine',
    hours: 1,
    votersReached: 20,
  },
  {
    id: 'task-w3-phonebank-wed-farhad',
    title: 'Phone-bank, Wednesday evening',
    description:
      'Call list: voters with cell + landline. Voicemails count as reach.',
    cta: 'View call sheet',
    flowType: 'phoneBanking',
    week: 3,
    date: dayOffset(17),
    completed: false,
    assignee: 'Farhad Mohit',
    hours: 1,
    votersReached: 20,
  },
]

// =============================================================================
// PLAN-GENERATION LOADING CHECKLIST
// (mirrors gp-webapp app/dashboard/components/campaignManager/LoadingState.tsx)
// =============================================================================

export const loadingChecklistItems = [
  { label: 'Analyzing district data', status: 'loading' as const },
  { label: 'Calculating electoral goals', status: 'pending' as const },
  { label: 'Sizing your hours and volunteer capacity', status: 'pending' as const },
  { label: 'Pricing paid outreach against your budget', status: 'pending' as const },
  { label: 'Crafting voter outreach strategy', status: 'pending' as const },
  { label: 'Building your campaign timeline', status: 'pending' as const },
]

// =============================================================================
// WEEKLY DELTA CHECK-IN (sample input for the check-in flow)
// PRD §User Stories § Weekly Delta Check-In
// =============================================================================

export type CheckInDelta = {
  votersReachedSinceLastCheckIn: number
  budgetChanged: boolean
  newBudget?: number
  availabilityChanged: boolean
  newCandidateHours?: WeeklyHours
  volunteersChanged: boolean
  volunteersAdded?: Volunteer[]
  volunteersRemoved?: string[] // volunteer ids
  contactProgressChanged: boolean
  newProgressByChannel?: {
    textsSent: number
    robocallsDialed: number
    doorsKnocked: number
    volunteerCalls: number
  }
}

// What the candidate submits in the sample weekly check-in
export const sampleCheckIn: CheckInDelta = {
  votersReachedSinceLastCheckIn: 280,
  budgetChanged: true,
  newBudget: 650, // raised $250 from coffee fundraiser
  availabilityChanged: false,
  volunteersChanged: true,
  volunteersRemoved: ['vol-2'], // Marcus dropped out
  volunteersAdded: [
    {
      id: 'vol-4',
      name: 'Priya Banerjee',
      hoursPerDay: { mon: 0, tue: 0, wed: 0, thu: 2, fri: 2, sat: 0, sun: 0 },
      channel: 'door-knock',
    },
  ],
  contactProgressChanged: true,
  newProgressByChannel: {
    textsSent: 3200,
    robocallsDialed: 0,
    doorsKnocked: 120,
    volunteerCalls: 20,
  },
}

// =============================================================================
// REVIEW CHANGES DIFF (before/after for the reweighting review screen)
// PRD §Design Paradigms § Paradigm 1 — diff review
// =============================================================================

export type PlanChangeKind = 'added' | 'removed' | 'modified' | 'rescheduled'

export type PlanChange = {
  kind: PlanChangeKind
  area: 'fundraising' | 'volunteer' | 'channel-mix' | 'voter-reach' | 'tasks'
  summary: string
  detail?: string
}

export const reviewChangesDiff = {
  before: {
    availableBudget: 400,
    weeklyFundraisingTarget: 19,
    volunteerCount: 3,
    weeklyDoorKnockHours: 22,
    weeklyPhoneBankHours: 11,
    voterReachesRetired: 80,
    voterReachesRemaining: 4920,
  },
  after: {
    availableBudget: 650,
    weeklyFundraisingTarget: 10, // $246 / 25 weeks remaining
    volunteerCount: 3, // Marcus dropped, Priya added
    weeklyDoorKnockHours: 21, // Priya brought 4hrs door-knock, lost 0 from Marcus dropping (he was phonebank)
    weeklyPhoneBankHours: 7, // lost 4hrs from Marcus (phonebank-only)
    voterReachesRetired: 360, // 80 + 280 reached this week
    voterReachesRemaining: 4640,
  },
  changes: [
    {
      kind: 'modified' as const,
      area: 'fundraising' as const,
      summary: 'Weekly fundraising target dropped from $19 to $10',
      detail:
        "You raised $250 at the coffee fundraiser, so the gap to fully fund 8 text campaigns shrunk to $246 over 25 remaining weeks.",
    },
    {
      kind: 'removed' as const,
      area: 'volunteer' as const,
      summary: 'Bryan Levine dropped from the roster',
      detail:
        "Removed his Mon/Tue/Wed/Thu phone-bank hours (4 hrs/wk). Phone-bank capacity drops from 11 hrs/wk to 7 hrs/wk.",
    },
    {
      kind: 'added' as const,
      area: 'volunteer' as const,
      summary: 'Priya Banerjee added (door-knock, Thu/Fri 2 hrs each)',
      detail:
        "Added 4 hrs/wk to door-knocking capacity — replaces some of the lost reach but on the door channel instead of phone.",
    },
    {
      kind: 'rescheduled' as const,
      area: 'tasks' as const,
      summary: 'Wednesday phone-bank moved to Thursday',
      detail:
        "With Marcus gone, Wednesday phone-bank had no assignee. Moved Jen + new Priya door-knock to Thursday evenings instead.",
    },
    {
      kind: 'modified' as const,
      area: 'voter-reach' as const,
      summary: '4,640 voter contacts left to retire (down from 4,920)',
      detail:
        'You reached 280 voters this week — 120 doors knocked + 20 phone-bank voicemails + the 3,200-voter intro text. (Intro text retires 3,200 toward the goal.)',
    },
  ] as PlanChange[],
}
