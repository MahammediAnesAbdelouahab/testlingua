import { z } from 'zod';

export type WeeklyMission = {
  weekId: string;
  lessonsTarget: number;
  capsulesTarget: number;
  completedLessons: number;
  completedCapsules: number;
  claimed: boolean;
};

export type DailyUnlock = {
    date: string; // "YYYY-MM-DD"
    unlocked: boolean;
    requiredScore: number;
    lastScore: number;
}

export type User = {
  uid: string;
  displayName: string;
  email: string;
  role: "student" | "teacher" | "admin";
  xp: number;
  stars: number;
  streak: number;
  createdAt: Date;
  learningGoals: string;
  pastActivity: string;
  cefrLevel?: "A1" | "A2" | "B1" | "B2" | "C1";
  lastCompletionAt?: Date;
  wantsXrUpdates?: boolean;
  weeklyMission: WeeklyMission;
  lastActiveAt: Date;
  dailyGoalMinutes: number;
  todayProgressMinutes: number;
  mood: "Positive" | "Neutral" | "Struggling";
  dailyUnlock?: DailyUnlock;
  currentDayOffset: number; // Tracks progression; starts at 0
};

export type LessonChunk = {
  type: "text" | "mcq" | "pronunciation";
  content?: string;
  options?: string[];
  answer?: string;
  explanation?: string;
  referenceText?: string;
  hints?: string[];
  sttLanguageCode?: string;
};

export type LessonSection = {
  title: string;
  estimatedMinutes: number;
  chunks: LessonChunk[];
}

export type MicroLesson = {
  id: string;
  cefrLevel: "A1" | "A2" | "B1" | "B2" | "C1";
  dayOffset: number; // e.g., 0 for first day, 1 for second...
  lessonIndex: 1 | 2 | 3 | 4; // position in the daily set
  type: "vocabulary" | "pronunciation" | "comprehension" | "application" | "grammar";
  title: string;
  estimatedMinutes: number;
  chunks: LessonChunk[];
};

export type DailyPath = {
  uid: string;
  date: string; // YYYY-MM-DD
  cefrLevel: string;
  dayOffset: number;
  microLessonIds: string[];
  status: "locked" | "unlocked" | "in_progress" | "completed";
  currentLessonIndex: number;
  createdAt: Date;
};

export type DailyResult = {
  uid: string;
  date: string; // YYYY-MM-DD
  quizScore: number;
  passed: boolean;
  attempts: {
    attemptNumber: number;
    quizScore: number;
    completedAt: Date;
  }[];
  bestScore: number;
  attemptsRemaining: number;
};

export type Progress = {
  id: string;
  uid: string;
  lessonId: string;
  completed: boolean;
  score: number;
  updatedAt: Date;
};

export type CulturalCapsule = {
  id: string;
  title: string;
  region: string;
  shortText: string;
  longText: string;
  tags: string[];
  mediaType: 'image' | 'video';
  imageUrl: string;
  videoId?: string;
  videoUrl?: string; // For self-hosted videos
  imageHint: string;
};

export type CultureProgress = {
  uid: string;
  capsuleId: string;
  status: 'saved' | 'completed';
  reflection?: string;
  updatedAt: Date;
};

export type XRScenario = {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  badgeText: string;
  videoId: string;
  imageUrl: string;
  imageHint: string;
  disabled?: boolean;
};

export type EducationEntry = {
    school: string;
    degree: string;
    startYear: number;
    endYear: number;
};

export type ExperienceEntry = {
    company: string;
    role: string;
    start: string;
    end: string;
    bullets: { value: string }[];
};

export type CvProfile = {
  uid: string;
  fullName: string;
  headline: string;
  summary: string;
  email: string;
  phone?: string;
  location?: string;
  skills: { value: string }[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  updatedAt: Date;
};

export type Certificate = {
  id: string;
  uid:string;
  title: string;
  issuedAt: Date;
  verificationCode: string;
  criteria: string;
};

export type PlacementTestQuestion = {
  level: "A1" | "A2" | "B1" | "B2" | "C1";
  question: string;
  options: string[];
  answer: string;
};

export type UserStats = {
    uid: string;
    avgLessonScore: number;
    lessonsCompleted: number;
    capsulesCompleted: number;
    last7DaysActive: number;
    cognitiveLoadIndex: number;
    affectiveFilterIndex: number;
};

export const InterviewQuestionSchema = z.object({
  type: z.enum(['Behavioral', 'Technical', 'Situational']).describe('The type of the interview question.'),
  question: z.string().describe('The interview question text.'),
});
export type InterviewQuestion = z.infer<typeof InterviewQuestionSchema>;


// Types from AI flows
import type {
  AnalyzeSpeechAndProvideFeedbackOutput as SpeechFeedback,
  AnalyzeSpeechAndProvideFeedbackInput as SpeechFeedbackInput,
} from '@/ai/flows/pronunciation-analysis';
import type { LessonChunkGenerationOutput as AILessonOutput } from '@/ai/flows/lesson-chunk-generation';
import type { EspContentGenerationOutput as AIEspOutput, EspContentGenerationInput as AIEspInput } from '@/ai/flows/esp-content-generation';

export type {
  SpeechFeedback as AnalyzeSpeechAndProvideFeedbackOutput,
  SpeechFeedbackInput as AnalyzeSpeechAndProvideFeedbackInput,
  AILessonOutput as LessonChunkGenerationOutput,
  AIEspOutput as EspContentGenerationOutput,
  AIEspInput as EspContentGenerationInput,
};
