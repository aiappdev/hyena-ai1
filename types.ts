
export interface TodoTask {
  id: string;
  text: string;
  completed: boolean;
}

export interface AIPlanStep {
  title: string;
  description: string;
}

export interface AIPlanResponse {
  summary: string;
  strategicSteps: AIPlanStep[];
  weeklyFocus: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
}

export enum SectionId {
  Home = 'home',
  Features = 'features',
  Plans = 'plans',
  Contact = 'contact'
}
