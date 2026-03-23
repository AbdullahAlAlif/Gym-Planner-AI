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