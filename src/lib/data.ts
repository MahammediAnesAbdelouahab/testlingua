import type { User, Lesson, CulturalCapsule, CvProfile, Progress } from './types';

export const mockUser: User = {
  uid: 'user123',
  displayName: 'Alex',
  email: 'alex@example.com',
  role: 'student',
  xp: 1450,
  streak: 12,
  createdAt: new Date('2023-01-15T09:00:00Z'),
  learningGoals: "To improve my English for career advancement.",
  pastActivity: "Completed several business English lessons, focusing on vocabulary and formal communication."
};

export const mockLessons: Lesson[] = [
  {
    id: 'english-101',
    track: 'general',
    level: 'A1',
    title: 'Common English Greetings',
    description: 'Learn the most common ways to greet people and introduce yourself in English.',
    chunks: [
      {
        type: 'text',
        content: '"Hello!" is the most common greeting in English. You can use it at any time of day. To introduce yourself, you can say "My name is..." followed by your name.',
      },
      {
        type: 'mcq',
        content: 'How do you say "Hello" in English?',
        options: ['Goodbye', 'Thank you', 'Hello', 'Please'],
        answer: 'Hello',
      },
      {
        type: 'text',
        content: 'To say goodbye, you can use "Goodbye". For a more informal "see you later", you can say "See you later".',
      },
    ],
  },
  {
    id: 'business-english-1',
    track: 'business',
    level: 'B1',
    title: 'Email Etiquette',
    description: 'Master the art of writing professional emails in English for a business context.',
    chunks: [
      {
        type: 'text',
        content: 'When writing a business email, always start with a clear subject line and a formal salutation, such as "Dear Mr. Smith,".',
      },
       {
        type: 'mcq',
        content: 'Which of these is a formal salutation?',
        options: ['Hey John,', 'Hi there,', 'Dear Ms. Davis,', 'What\'s up,'],
        answer: 'Dear Ms. Davis,',
      },
    ],
  },
  {
    id: 'medical-english-1',
    track: 'medical',
    level: 'B2',
    title: 'Patient Consultation',
    description: 'Learn key phrases for conducting a patient consultation in English.',
    chunks: [
      {
        type: 'text',
        content: 'To ask a patient "Where does it hurt?", you can say just that. This is a fundamental question in any medical examination.',
      },
       {
        type: 'mcq',
        content: 'What is a common way to ask about pain intensity?',
        options: ['"Is it big or small?"', '"On a scale of 1 to 10, how bad is the pain?"', '"Does it feel good?"', '"Is the pain new?"'],
        answer: '"On a scale of 1 to 10, how bad is the pain?"',
      },
    ],
  },
   {
    id: 'english-102',
    track: 'general',
    level: 'A2',
    title: 'Ordering Food',
    description: 'Learn how to order food and drinks at a restaurant in English.',
    chunks: [
      {
        type: 'text',
        content: 'To order, you can say "I would like..." or "Can I have...". For example, "I would like a coffee, please."',
      },
       {
        type: 'mcq',
        content: 'What does "The check, please" mean?',
        options: ['Another beer, please', 'I want to pay the bill', 'Where is the bathroom?', 'I would like to order'],
        answer: 'I want to pay the bill',
      },
    ],
  },
];

export const mockCulturalCapsules: CulturalCapsule[] = [
  {
    id: 'uk-tea',
    title: 'The British Tea Culture',
    region: 'United Kingdom',
    shortText: 'Discover the importance of tea and its associated rituals in British daily life.',
    mediaUrl: 'https://picsum.photos/seed/101/600/400',
    imageHint: 'british tea'
  },
  {
    id: 'usa-bbq',
    title: 'The Heart of American BBQ',
    region: 'USA',
    shortText: 'Explore the regional diversity and cultural significance of barbecue in the United States.',
    mediaUrl: 'https://picsum.photos/seed/102/600/400',
    imageHint: 'american barbecue'
  },
  {
    id: 'aus-beach-life',
    title: 'Australian Beach Culture',
    region: 'Australia',
    shortText: 'Experience the vibrant, sun-soaked lifestyle of Australia\'s famous beaches.',
    mediaUrl: 'https://picsum.photos/seed/103/600/400',
    imageHint: 'australian beach'
  },
];

export const mockCvProfile: CvProfile = {
  uid: 'user123',
  fullName: 'Alex Doe',
  headline: 'Aspiring Marketing Professional with a passion for digital strategies.',
  summary: 'A recent marketing graduate with hands-on experience in social media management and content creation. Eager to apply academic knowledge and creative skills to a dynamic marketing team. Fluent in English.',
  skills: ['Social Media Marketing', 'Content Creation', 'SEO Basics', 'Google Analytics', 'Professional Communication'],
  education: ['B.S. in Marketing, University of Example (2020-2024)'],
  experience: ['Marketing Intern, Tech Solutions Inc. (Summer 2023)'],
  updatedAt: new Date(),
};

export const mockProgress: Progress[] = [
    {
        id: 'progress1',
        uid: 'user123',
        lessonId: 'english-101',
        completed: true,
        score: 95,
        updatedAt: new Date('2023-10-01T10:00:00Z'),
    },
    {
        id: 'progress2',
        uid: 'user123',
        lessonId: 'business-english-1',
        completed: false,
        score: 50,
        updatedAt: new Date('2023-10-05T14:30:00Z'),
    }
];
