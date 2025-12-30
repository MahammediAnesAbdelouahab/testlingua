export type User = {
  uid: string;
  displayName: string;
  email: string;
  role: "student" | "teacher";
  xp: number;
  streak: number;
  createdAt: Date;
  learningGoals: string;
  pastActivity: string;
  cefrLevel?: "A1" | "A2" | "B1" | "B2" | "C1";
  lastCompletionAt?: Date;
  wantsXrUpdates?: boolean;
};

export type LessonChunk = {
  type: "text" | "mcq";
  content: string;
  options?: string[];
  answer?: string;
  explanation?: string;
};

export type Lesson = {
  id: string;
  track: "general" | "business" | "medical" | "engineering" | "media";
  title: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1";
  chunks: LessonChunk[];
  description: string;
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
  mediaUrl: string;
  imageHint: string;
};

export type CultureProgress = {
  uid: string;
  capsuleId: string;
  status: 'saved' | 'completed';
  reflection?: string;
  updatedAt: Date;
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
  uid: string;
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
