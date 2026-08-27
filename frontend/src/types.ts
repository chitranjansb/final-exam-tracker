export type SessionType = "study" | "break" | "review";

export interface StudySession {
  id: number;
  time: string;
  title: string;
  description: string;
  type: SessionType;
  duration: number;
  completed: boolean;
}

export interface AccountabilityReview {
  completed: string;
  failed: string;
  distraction: string;
  score: string;
  tomorrow: string;
  savedAt?: string;
}
