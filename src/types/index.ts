export interface User {
    id : string;
    email : string;
    createdAt : string;
}


export interface UserProfile {
  userId: string;
  goal: "weightLoss" | "bulk" | "fitness" | "cut" | "strength" | "endurance";
  experience: "beginner" | "intermediate" | "advanced";
  days:  number;
  sessionLength:  number;
  equipment: "none" | "basic" | "full";
  injuries?: string;
  split: "fullBody" | "upperLower" | "pushPullLegs" | "broSplit" | "custom";
  updatedAt: string;
}




export interface PlanOverview {
  goal: string;
  frequency: string;
  split: string;
  notes: string;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  rpe: number;
  notes?: string;
  alternatives?: string[];
}

export interface DaySchedule {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export interface TrainingPlan {
  id: string;
  userId: string;
  overview: PlanOverview;
  weeklySchedule: DaySchedule[];
  progression: string;
  version: number;
  createdAt: string;
}