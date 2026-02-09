
export enum InvestorPersona {
  CONSERVATIVE = 'Conservative Starter',
  BALANCED = 'Balanced Builder',
  GROWTH = 'Growth-Oriented Investor',
  HIGH_RISK = 'High-Risk Explorer',
  UNDETERMINED = 'Undetermined'
}

export type GoalPlanningMode = 'MANUAL' | 'SUGGESTED';

export interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  timelineYears: number;
  category: 'Education' | 'Marriage' | 'Vehicle' | 'Travel' | 'Retirement' | 'Home' | 'Emergency' | 'Other';
  planningMode: GoalPlanningMode;
}

export interface UserProfile {
  age: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlySavingsAvailable: number;
  riskTolerance: number; // 1-10
  investmentKnowledge: 'Beginner' | 'Intermediate' | 'Advanced';
  persona: InvestorPersona;
  goals: FinancialGoal[];
  hasEmergencyFund: boolean;
  hasInsurance: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface RoadmapData {
  assetAllocation: {
    equity: number;
    debt: number;
    gold: number;
    cash: number;
  };
  recommendations: string[];
  suggestedMonthlySIP: number;
  goalFeasibility: {
    goalId: string;
    suggestedTimeline?: number;
    status: 'Feasible' | 'Ambitious' | 'Needs Adjustment';
    reasoning: string;
  }[];
  executionSteps: {
    step: string;
    description: string;
    isCritical: boolean;
  }[];
}

export interface FinancialTerm {
  term: string;
  definition: string;
  example: string;
  importance: string;
}
