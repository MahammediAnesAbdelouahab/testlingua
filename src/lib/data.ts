

import type { User, Progress, CvProfile, Certificate, UserStats, PlacementTestQuestion, MicroLesson, DailyPath, DailyResult } from './types';

export let mockUser: User = {
  uid: 'user123',
  displayName: 'Alex',
  email: 'alex@example.com',
  role: 'student',
  xp: 1450,
  stars: 8,
  streak: 12,
  createdAt: new Date('2023-01-15T09:00:00Z'),
  learningGoals: "To improve my English for career advancement.",
  pastActivity: "Completed several business English lessons, focusing on vocabulary and formal communication.",
  cefrLevel: 'B1',
  lastCompletionAt: new Date('2024-07-22T14:30:00Z'), // Yesterday for streak logic
  wantsXrUpdates: false,
  weeklyMission: {
    weekId: '2024-W30',
    lessonsTarget: 3,
    capsulesTarget: 3,
    completedLessons: 2,
    completedCapsules: 1,
    claimed: false,
  },
  lastActiveAt: new Date(),
  dailyGoalMinutes: 35,
  todayProgressMinutes: 0,
  mood: 'Positive',
  dailyUnlock: {
    date: "2024-07-23", // represents yesterday
    unlocked: true,
    requiredScore: 70,
    lastScore: 85, // This implies they passed yesterday
  },
  currentDayOffset: 5,
};

export const mockLeaderboard: Partial<User>[] = [
  { displayName: 'Chris', xp: 3200 },
  { displayName: 'Jamie', xp: 2850 },
  { displayName: 'Pat', xp: 2500 },
  { displayName: 'Taylor', xp: 2100 },
  { displayName: 'Jordan', xp: 1800 },
  mockUser,
  { displayName: 'Morgan', xp: 1200 },
  { displayName: 'Casey', xp: 950 },
  { displayName: 'Riley', xp: 700 },
  { displayName: 'Skyler', xp: 450 },
].sort((a,b) => (b.xp || 0) - (a.xp || 0));

export let mockUserStats: UserStats = {
    uid: 'user123',
    avgLessonScore: 88,
    lessonsCompleted: 3,
    capsulesCompleted: 2,
    last7DaysActive: 5,
    cognitiveLoadIndex: 65,
    affectiveFilterIndex: 78,
}

export let mockProgress: Progress[] = [
    {id: 'prog1', uid: 'user123', lessonId: 'b1_d0_vocab', completed: true, score: 100, updatedAt: new Date() },
    {id: 'prog2', uid: 'user123', lessonId: 'b1_d0_app', completed: false, score: 0, updatedAt: new Date() }
];

const cefrLevels: ("A1" | "A2" | "B1" | "B2" | "C1")[] = ["A1", "A2", "B1", "B2", "C1"];

export const mockMicroLessons: MicroLesson[] = cefrLevels.flatMap(level => 
    Array.from({ length: 14 }).flatMap((_, dayIndex) => ([
    {
        id: `${level.toLowerCase()}_d${dayIndex}_l1`,
        cefrLevel: level,
        dayOffset: dayIndex,
        lessonIndex: 1,
        type: 'vocabulary',
        title: `${level} - Day ${dayIndex+1}: Key Vocabulary`,
        estimatedMinutes: 4,
        chunks: [
            { type: 'text', content: `Welcome to Day ${dayIndex+1}. Let's learn some useful vocabulary for the ${level} level.` },
            { type: 'mcq', content: 'What does "ubiquitous" mean?', options: ['Everywhere', 'Rare', 'Complex'], answer: 'Everywhere', explanation: '"Ubiquitous" means present, appearing, or found everywhere.' },
            { type: 'mcq', content: 'What is a "prerequisite"?', options: ['A reward', 'A requirement before something else can happen', 'A summary'], answer: 'A requirement before something else can happen', explanation: 'Like a key, you need it to unlock the next step.' },
        ]
    },
    {
        id: `${level.toLowerCase()}_d${dayIndex}_l2`,
        cefrLevel: level,
        dayOffset: dayIndex,
        lessonIndex: 2,
        type: 'pronunciation',
        title: `${level} - Day ${dayIndex+1}: Pronunciation Practice`,
        estimatedMinutes: 5,
        chunks: [
            { type: 'text', content: 'Time to practice your speaking. Clear pronunciation is essential for good communication.' },
            { type: 'pronunciation', referenceText: 'The quick brown fox jumps over the lazy dog.', sttLanguageCode: "en-US" },
            { type: 'text', content: 'Great job! Let\'s try another one.' },
            { type: 'pronunciation', referenceText: 'She sells seashells by the seashore.', sttLanguageCode: "en-US" },
        ]
    },
    {
        id: `${level.toLowerCase()}_d${dayIndex}_l3`,
        cefrLevel: level,
        dayOffset: dayIndex,
        lessonIndex: 3,
        type: 'comprehension',
        title: `${level} - Day ${dayIndex+1}: Reading Comprehension`,
        estimatedMinutes: 5,
        chunks: [
            { type: 'text', content: 'Read the following short paragraph: "The CEO announced that the company\'s profits had increased by 15% in the last quarter, largely due to a successful new marketing campaign. She attributed the success to the team\'s innovative approach."' },
            { type: 'mcq', content: 'What was the main reason for the profit increase?', options: ['Lower costs', 'A new marketing campaign', 'Hiring new staff'], answer: 'A new marketing campaign', explanation: 'The text explicitly states this was the reason.' },
            { type: 'mcq', content: 'What did the CEO do?', options: ['Apologized for losses', 'Announced a profit increase', 'Resigned from her position'], answer: 'Announced a profit increase', explanation: 'The first sentence mentions her announcement.' },
        ]
    },
    {
        id: `${level.toLowerCase()}_d${dayIndex}_l4`,
        cefrLevel: level,
        dayOffset: dayIndex,
        lessonIndex: 4,
        type: 'grammar',
        title: `${level} - Day ${dayIndex+1}: Grammar Application`,
        estimatedMinutes: 4,
        chunks: [
            { type: 'text', content: 'Let\'s practice using the past perfect tense. It is used to talk about an action that happened before another action in the past.' },
            { type: 'mcq', content: 'Choose the correct sentence: "By the time I arrived, the movie ______."', options: ['started', 'had started', 'will start'], answer: 'had started', explanation: 'The movie started before the arrival, so we use the past perfect "had started".' },
            { type: 'mcq', content: 'She told me she ______ her homework.', options: ['has finished', 'had finished', 'finished'], answer: 'had finished', explanation: 'Finishing the homework happened before she told you.' },
        ]
    },
]))
);


export const mockCvProfile: CvProfile = {
  uid: 'user123',
  fullName: 'Alex Doe',
  email: 'alex.doe@email.com',
  phone: '+1-202-555-0176',
  location: 'San Francisco, CA',
  headline: 'Aspiring Marketing Professional with a passion for digital strategies.',
  summary: 'A recent marketing graduate with hands-on experience in social media management and content creation. Eager to apply academic knowledge and creative skills to a dynamic marketing team. Fluent in English.',
  skills: [
    { value: 'Social Media Marketing' }, 
    { value: 'Content Creation' }, 
    { value: 'SEO Basics' }, 
    { value: 'Google Analytics' },
    { value: 'Professional Communication' },
  ],
  education: [{ 
    school: 'University of Example', 
    degree: 'B.S. in Marketing', 
    startYear: 2020, 
    endYear: 2024 
  }],
  experience: [{ 
    company: 'Tech Solutions Inc.', 
    role: 'Marketing Intern', 
    start: 'May 2023', 
    end: 'Aug 2023',
    bullets: [
        { value: 'Managed social media accounts, increasing engagement by 15%.' },
        { value: 'Wrote and scheduled 20+ blog posts using a CMS.' },
    ]
  }],
  updatedAt: new Date(),
};

export let mockCertificates: Certificate[] = [
    {
        id: 'cert1',
        uid: 'user123',
        title: 'Foundations of General English Certificate',
        issuedAt: new Date('2023-10-20T10:00:00Z'),
        verificationCode: 'ABC-123-XYZ',
        criteria: "Completed 3 lessons and 3 cultural capsules",
    }
];

export function issueNewCertificate(uid: string, title: string): Certificate | null {
    const verificationCode = 
        Math.random().toString(36).substring(2, 6).toUpperCase() + '-' +
        Math.random().toString(36).substring(2, 6).toUpperCase() + '-' +
        Math.random().toString(36).substring(2, 6).toUpperCase();

    const newCert: Certificate = {
        id: `cert${mockCertificates.length + 1}`,
        uid: uid,
        title: title,
        issuedAt: new Date(),
        verificationCode: verificationCode,
        criteria: "Completed 3 lessons and 3 cultural capsules"
    };

    mockCertificates.push(newCert);
    return newCert;
}


export const placementTestQuestions: PlacementTestQuestion[] = [
  // A1
  {
    level: 'A1',
    question: 'My name ___ Alex.',
    options: ['is', 'are', 'am', 'be'],
    answer: 'is',
  },
  {
    level: 'A1',
    question: 'I ___ from Canada.',
    options: ['is', 'are', 'am', 'be'],
    answer: 'am',
  },
  // A2
  {
    level: 'A2',
    question: 'I ___ television last night.',
    options: ['watch', 'watched', 'am watching', 'watches'],
    answer: 'watched',
  },
  {
    level: 'A2',
    question: 'There isn\'t ___ milk in the fridge.',
    options: ['some', 'a', 'any', 'many'],
    answer: 'any',
  },
  {
    level: 'A2',
    question: 'She is ___ than her brother.',
    options: ['tall', 'taller', 'tallest', 'more tall'],
    answer: 'taller',
  },
  // B1
  {
    level: 'B1',
    question: 'I have never ___ to Japan.',
    options: ['be', 'been', 'was', 'went'],
    answer: 'been',
  },
  {
    level: 'B1',
    question: 'If I ___ more money, I would buy a new car.',
    options: ['have', 'had', 'will have', 'having'],
    answer: 'had',
  },
  {
    level: 'B1',
    question: 'This book was written ___ Jane Austen.',
    options: ['by', 'from', 'with', 'of'],
    answer: 'by',
  },
  // B2
  {
    level: 'B2',
    question: 'By the time you arrive, I ___ my homework.',
    options: ['will finish', 'am finishing', 'will have finished', 'finished'],
    answer: 'will have finished',
  },
  {
    level: 'B2',
    question: 'He admitted ___ the mistake.',
    options: ['to make', 'making', 'to have made', 'made'],
    answer: 'making',
  },
   // C1
  {
    level: 'C1',
    question: 'Not until I saw him with my own eyes ___ that he was safe.',
    options: ['I believed', 'did I believe', 'I did believe', 'I believe'],
    answer: 'did I believe',
  },
  {
    level: 'C1',
    question: 'She has a ___ for detail.',
    options: ['sight', 'sense', 'view', 'keen eye'],
    answer: 'keen eye',
  },
];

export const mockDailyPaths: DailyPath[] = [
    {
        uid: 'user123',
        date: new Date().toISOString().split('T')[0],
        cefrLevel: 'B1',
        dayOffset: 0,
        microLessonIds: ['b1_d0_l1', 'b1_d0_l2', 'b1_d0_l3', 'b1_d0_l4'],
        status: 'unlocked',
        currentLessonIndex: 0,
        createdAt: new Date(),
    }
];

export const mockDailyResults: DailyResult[] = [
    {
        uid: 'user123',
        date: '2024-07-22', // Yesterday
        quizScore: 80,
        passed: true,
        attempts: [{ attemptNumber: 1, quizScore: 80, completedAt: new Date('2024-07-22T15:00:00Z') }],
        bestScore: 80,
        attemptsRemaining: 1,
    }
];
