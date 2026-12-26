import { ExamConfig } from './exam-config.model';

export const EXAM: ExamConfig = {
  badge: "AIF I",
  badgeColor: "#a8441d",
  title: "AI Fluency for Product Team Members I",
  questionCount: 40,
  timeLimitMinutes: 60,
  passMark: 0.85,
  formats: "multiple choice questions",
  questionCounts: [20, 40],
  timeLimits: [0, 15, 30, 60],
  tip: "There is only one attempt in the real assessment: practise until you pass this simulation reliably above 85 %.",
  colophon: "Independent practice app, not affiliated with or endorsed by Scrum.org. Questions written for this app, based on the book series.",
};
