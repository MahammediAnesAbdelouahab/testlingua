
import type { User, Lesson, CvProfile, Progress, PlacementTestQuestion, Certificate, UserStats } from './types';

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
  }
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

export const mockLessons: Lesson[] = [
  // General
  {
    id: 'general-english-1',
    track: 'general',
    level: 'A1',
    title: 'Greetings & Introductions',
    description: 'Learn common ways to greet people and introduce yourself in English.',
    chunks: [
      { type: 'text', content: 'In English, "Hello" is a universal greeting. You can use it at any time. To introduce yourself, say "My name is..." followed by your name.' },
      { type: 'pronunciation', referenceText: 'Hello, my name is Alex.' },
      { type: 'mcq', content: 'Which is a common English greeting?', options: ['Adios', 'Bonjour', 'Hello', 'Ciao'], answer: 'Hello', explanation: '"Hello" is the most standard greeting in English.' },
      { type: 'text', content: 'For goodbyes, you can say "Goodbye". A more informal way is "Bye" or "See you later".' },
      { type: 'mcq', content: 'What is your name?', options: ['I am from Canada.', 'My name is Alex.', 'I am 25 years old.', 'I am a student.'], answer: 'My name is Alex.', explanation: 'This is the standard response to "What is your name?".' },
      { type: 'text', content: 'To ask someone how they are, you can say "How are you?". A common response is "I am fine, thank you. And you?".' },
      { type: 'mcq', content: 'A friend asks "How are you?". What is a good reply?', options: ['I am fine, thanks!', 'My name is John.', 'It is 2 PM.', 'I like pizza.'], answer: 'I am fine, thanks!', explanation: '"I am fine, thanks!" is a polite and common response.' }
    ],
  },
  {
    id: 'general-english-2',
    track: 'general',
    level: 'A2',
    title: 'Ordering at a Restaurant',
    description: 'Practice vocabulary and phrases for ordering food and drinks.',
    chunks: [
      { type: 'text', content: 'When you are ready to order, you can get the waiter\'s attention by saying "Excuse me".' },
      { type: 'text', content: 'To order an item, you can say "I would like..." or "I\'ll have...". For example: "I would like the chicken sandwich, please."' },
      { type: 'pronunciation', referenceText: 'I would like the chicken sandwich, please.' },
      { type: 'mcq', content: 'Which phrase is used to order food?', options: ['Where is the library?', 'How much is this?', 'Can I have the bill, please?', 'I\'ll have the pasta.'], answer: 'I\'ll have the pasta.', explanation: '"I\'ll have..." is a common and polite way to order something.' },
      { type: 'text', content: 'After your meal, to ask for the bill, you can say "Could we have the check, please?" or "The bill, please."' },
      { type: 'mcq', content: 'What do you say when you want to pay?', options: ['The menu, please.', 'Another coffee, please.', 'The check, please.', 'This is delicious.'], answer: 'The check, please.', explanation: '"The check" or "the bill" refers to the invoice for your meal.' },
      { type: 'mcq', content: 'You want a glass of water. What do you say?', options: ['I want to pay.', 'I would like a glass of water.', 'This is my table.', 'Where is the exit?'], answer: 'I would like a glass of water.', explanation: '"I would like..." is a polite way to request something.' },
      { type: 'text', content: 'It is polite to say "Thank you" when the waiter brings your food or the check.' },
    ],
  },
  // Business
  {
    id: 'business-english-1',
    track: 'business',
    level: 'B1',
    title: 'Professional Email Writing',
    description: 'Master writing professional emails for business communication.',
    chunks: [
      { type: 'text', content: 'A professional email should always start with a clear and concise subject line.' },
      { type: 'mcq', content: 'Which is the best subject line?', options: ['hey', 'Important!!!', 'Meeting', 'Meeting Request: Marketing Strategy Discussion'], answer: 'Meeting Request: Marketing Strategy Discussion', explanation: 'A good subject line is specific and informative.' },
      { type: 'pronunciation', referenceText: 'I am writing to follow up on our meeting.'},
      { type: 'text', content: 'Use a formal salutation. For someone you don\'t know, "Dear Mr. Smith," or "Dear Ms. Jones," is appropriate. If you know them, "Hi John," can be acceptable depending on the workplace culture.' },
      { type: 'mcq', content: 'Which is a formal salutation for an email?', options: ['Hey dude,', 'What\'s up,', 'Yo,', 'Dear Hiring Manager,'], answer: 'Dear Hiring Manager,', explanation: '"Dear..." followed by a title is a standard formal salutation.' },
      { type: 'text', content: 'End your email with a professional closing, such as "Sincerely,", "Best regards,", or "Kind regards," followed by your full name and title.' },
      { type: 'mcq', content: 'Which is NOT a professional closing for an email?', options: ['Best regards,', 'Cheers,', 'Sincerely,', 'Thank you,'], answer: 'Cheers,', explanation: '"Cheers" is generally considered informal and is more common in British English.' }
    ],
  },
  // Medical
  {
    id: 'medical-english-1',
    track: 'medical',
    level: 'B2',
    title: 'Patient History Taking',
    description: 'Learn key questions for taking a patient\'s medical history.',
    chunks: [
      { type: 'text', content: 'When taking a patient\'s history, it\'s important to ask open-ended questions. Start with "What brings you in today?".' },
      { type: 'pronunciation', referenceText: 'On a scale of one to ten, how would you rate the pain?'},
      { type: 'mcq', content: 'A patient says they have a headache. What is a good follow-up question?', options: ['"Do you like headaches?"', '"Can you describe the pain?"', '"Why are you here?"', '"My head hurts too."'], answer: '"Can you describe the pain?"', explanation: 'Asking for a description helps you understand the nature of the symptom.' },
      { type: 'text', content: 'To inquire about the duration of a symptom, you can ask, "How long have you been feeling this way?".' },
      { type: 'mcq', content: 'To ask about pain intensity, a common method is:', options: ['"Is the pain big or small?"', '"On a scale of 1 to 10, how would you rate the pain?"', '"Does it feel bad?"', '"Is the pain blue?"'], answer: '"On a scale of 1 to 10, how would you rate the pain?"', explanation: 'The 1-10 pain scale is a standard clinical tool.' },
      { type: 'text', content: 'It is also crucial to ask about allergies. A simple way is, "Do you have any allergies to medications?".' },
      { type: 'mcq', content: 'The acronym "SOAP" in medical notes stands for:', options: ['Soup, Onions, Apples, Pears', 'Subjective, Objective, Assessment, Plan', 'So, Another Patient', 'Subject, Object, Act, Proceed'], answer: 'Subjective, Objective, Assessment, Plan', explanation: 'SOAP is a standard format for documenting patient encounters.' }
    ],
  },
  // Engineering
  {
    id: 'engineering-english-1',
    track: 'engineering',
    level: 'B2',
    title: 'Technical Specifications',
    description: 'Understand and use precise language for technical specs.',
    chunks: [
        { type: 'text', content: 'In engineering, precision is key. Adjectives like "approximate" should be replaced with specific measurements and tolerances.' },
        { type: 'mcq', content: 'Which statement is more precise for a technical document?', options: ['The beam is very long.', 'The beam is about 10 meters long.', 'The beam length is 10.0m ± 0.05m.', 'The beam is not short.'], answer: 'The beam length is 10.0m ± 0.05m.', explanation: 'Including a tolerance (± 0.05m) provides the most precise engineering specification.' },
        { type: 'pronunciation', referenceText: 'The component must conform to the safety standards.'},
        { type: 'text', content: 'Use the active voice for instructions (e.g., "Connect the red wire to terminal A") and the passive voice for descriptions of processes (e.g., "The sample was heated to 100°C").' },
        { type: 'mcq', content: 'Which sentence is in the active voice?', options: ['The button was pressed.', 'The circuit is completed by the switch.', 'The operator presses the button.', 'A signal is sent to the controller.'], answer: 'The operator presses the button.', explanation: 'In the active voice, the subject ("The operator") performs the action ("presses").' },
        { type: 'text', content: 'Common verbs in technical writing include "to specify," "to require," "to conform," and "to verify."' },
        { type: 'mcq', content: 'The design must ______ to the safety standards.', options: ['conform', 'confirm', 'confront', 'confine'], answer: 'conform', explanation: '"Conform to" means to comply with rules, standards, or laws.' },
    ],
  },
  // Media
  {
    id: 'media-english-1',
    track: 'media',
    level: 'B1',
    title: 'Writing a News Headline',
    description: 'Learn the basics of writing effective headlines for news articles.',
    chunks: [
        { type: 'text', content: 'News headlines use the present tense to create a sense of immediacy, even if the event happened in the past.' },
        { type: 'mcq', content: 'An earthquake happened yesterday. What is the best headline tense?', options: ['Earthquake Struck City', 'Earthquake Strikes City', 'Earthquake Will Strike City', 'City Was Struck By Earthquake'], answer: 'Earthquake Strikes City', explanation: 'Headlines use the simple present tense for recent past events to make them sound more current.' },
        { type: 'pronunciation', referenceText: 'Police arrest suspect in downtown robbery.'},
        { type: 'text', content: 'Headlines often omit articles like "a," "an," and "the" to save space and be more punchy.' },
        { type: 'mcq', content: 'Which headline is written in the correct "headlinese" style?', options: ['A Man Wins the Lottery', 'The President Gives a Speech', 'Police Arrest Suspect in Robbery', 'The Cat Was Rescued from a Tree'], answer: 'Police Arrest Suspect in Robbery', explanation: 'This headline correctly omits the article "a" and uses the present tense.' },
        { type: 'text', content: 'Using strong, active verbs makes headlines more engaging.' },
        { type: 'mcq', content: 'Which verb is stronger for a headline about a company\'s profits?', options: ['Profits Go Up', 'Profits Are Higher', 'Profits Increase', 'Profits Soar'], answer: 'Profits Soar', explanation: '"Soar" is a vivid, powerful verb that implies a dramatic increase.' },
    ],
  },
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

export let mockProgress: Progress[] = [
    {
        id: 'progress1',
        uid: 'user123',
        lessonId: 'general-english-1',
        completed: true,
        score: 95,
        updatedAt: new Date('2023-10-01T10:00:00Z'),
    },
    {
        id: 'progress2',
        uid: 'user123',
        lessonId: 'business-english-1',
        completed: true,
        score: 80,
        updatedAt: new Date('2023-10-05T14:30:00Z'),
    },
    {
        id: 'progress3',
        uid: 'user123',
        lessonId: 'medical-english-1',
        completed: true,
        score: 90,
        updatedAt: new Date('2023-10-08T11:00:00Z'),
    }
];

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
