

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
  todayProgressMinutes: 26,
  mood: 'Positive',
  dailyUnlock: {
    date: "2024-07-23",
    unlocked: true,
    requiredScore: 70,
    lastScore: 85,
  },
  currentDayOffset: 0,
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

export const mockMicroLessons: MicroLesson[] = [
    // B1, Day 0
    {
        id: 'b1_d0_vocab',
        cefrLevel: 'B1',
        dayOffset: 0,
        type: 'vocabulary',
        title: 'Workplace Idioms',
        estimatedMinutes: 5,
        chunks: [
            { type: 'text', content: 'An idiom is a phrase whose meaning is not obvious from the individual words. Today, we\'ll learn some common workplace idioms.' },
            { type: 'mcq', content: 'What does the idiom "get the ball rolling" mean?', options: ['Start a project', 'Play a game', 'Go on vacation'], answer: 'Start a project', explanation: 'It means to begin a process or activity.' },
            { type: 'pronunciation', referenceText: 'We need to get the ball rolling on the new marketing campaign.', hints: ["Focus on the 'o' sound in 'rolling'"], sttLanguageCode: "en-US" },
        ]
    },
    {
        id: 'b1_d0_app',
        cefrLevel: 'B1',
        dayOffset: 0,
        type: 'application',
        title: 'Using "On the Same Page"',
        estimatedMinutes: 5,
        chunks: [
            { type: 'text', content: 'The idiom "on the same page" means to have a shared understanding.' },
            { type: 'mcq', content: 'Complete the sentence: "Before we continue, let\'s make sure we are all ______."', options: ['reading the book', 'on the same page', 'in the same room'], answer: 'on the same page', explanation: 'This ensures everyone agrees and understands.' }
        ]
    },
    // B1, Day 1
    {
        id: 'b1_d1_vocab',
        cefrLevel: 'B1',
        dayOffset: 1,
        type: 'vocabulary',
        title: 'Negotiation Phrases',
        estimatedMinutes: 5,
        chunks: [
            { type: 'text', content: 'Let\'s learn phrases for negotiation.' },
            { type: 'mcq', content: 'Which phrase is best for proposing a compromise?', options: ['"That\'s my final offer."', '"How about we meet in the middle?"', '"I can\'t agree to that."'], answer: '"How about we meet in the middle?"', explanation: 'This phrase suggests finding a compromise.' },
            { type: 'pronunciation', referenceText: 'Is there any room for negotiation on the price?', hints: ["'Negotiation' has 5 syllables: ne-go-ti-a-tion"], sttLanguageCode: "en-US" },
        ]
    },
    {
        id: 'b1_d1_app',
        cefrLevel: 'B1',
        dayOffset: 1,
        type: 'application',
        title: 'Using "Win-Win Situation"',
        estimatedMinutes: 5,
        chunks: [
            { type: 'text', content: 'A "win-win situation" is a deal that is beneficial to both parties involved.' },
            { type: 'mcq', content: 'If both companies profit from the merger, it is a ____.', options: ['tough break', 'win-win situation', 'zero-sum game'], answer: 'win-win situation', explanation: 'Both sides benefit, making it a "win-win".' }
        ]
    }
];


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
        microLessonIds: ['b1_d0_vocab', 'b1_d0_app'],
        status: 'unlocked',
        currentLessonIndex: 0,
        createdAt: new Date(),
    }
];

export const mockDailyResults: DailyResult[] = [
    {
        uid: 'user123',
        date: '2024-07-22', // Yesterday
        attempts: [{ attemptNumber: 1, quizScore: 80, completedAt: new Date('2024-07-22T15:00:00Z') }],
        bestScore: 80,
        passed: true,
        attemptsRemaining: 1,
    }
];
