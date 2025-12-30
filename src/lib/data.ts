import type { User, Lesson, CulturalCapsule, CvProfile, Progress } from './types';

export const mockUser: User = {
  uid: 'user123',
  displayName: 'Alex',
  email: 'alex@example.com',
  role: 'student',
  xp: 1450,
  streak: 12,
  createdAt: new Date('2023-01-15T09:00:00Z'),
  learningGoals: "To become fluent in Spanish for a trip to South America.",
  pastActivity: "Completed several beginner Spanish lessons, focusing on vocabulary and basic grammar."
};

export const mockLessons: Lesson[] = [
  {
    id: 'spanish-101',
    track: 'general',
    level: 'A1',
    title: 'Greetings in Spanish',
    description: 'Learn the most common ways to greet people and introduce yourself in Spanish.',
    chunks: [
      {
        type: 'text',
        content: '¡Hola! is the most common greeting in Spanish. You can use it at any time of day. To introduce yourself, you can say "Me llamo..." followed by your name.',
      },
      {
        type: 'mcq',
        content: 'How do you say "Hello" in Spanish?',
        options: ['Adiós', 'Gracias', 'Hola', 'Por favor'],
        answer: 'Hola',
      },
      {
        type: 'text',
        content: 'To say goodbye, you can use "Adiós". For a more informal see you later, you can say "Hasta luego".',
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
    id: 'medical-french-2',
    track: 'medical',
    level: 'B2',
    title: 'Patient Consultation',
    description: 'Learn key phrases for conducting a patient consultation in French.',
    chunks: [
      {
        type: 'text',
        content: 'To ask a patient "Where does it hurt?", you can say "Où avez-vous mal ?". This is a fundamental question in any medical examination.',
      },
    ],
  },
   {
    id: 'spanish-102',
    track: 'general',
    level: 'A2',
    title: 'Ordering Food',
    description: 'Learn how to order food and drinks at a restaurant in Spanish.',
    chunks: [
      {
        type: 'text',
        content: 'To order, you can say "Quisiera..." which means "I would like...". For example, "Quisiera un café, por favor."',
      },
       {
        type: 'mcq',
        content: 'What does "La cuenta, por favor" mean?',
        options: ['Another beer, please', 'The check, please', 'Where is the bathroom?', 'I would like to order'],
        answer: 'The check, please',
      },
    ],
  },
];

export const mockCulturalCapsules: CulturalCapsule[] = [
  {
    id: 'japan-tea',
    title: 'The Japanese Tea Ceremony',
    region: 'Japan',
    shortText: 'Discover the art and philosophy behind Chanoyu, the traditional Japanese tea ceremony.',
    mediaUrl: 'https://picsum.photos/seed/101/600/400',
    imageHint: 'japanese tea'
  },
  {
    id: 'italian-pasta',
    title: 'The Heart of Italian Cuisine',
    region: 'Italy',
    shortText: 'Explore the regional diversity and cultural significance of pasta in Italy.',
    mediaUrl: 'https://picsum.photos/seed/102/600/400',
    imageHint: 'making pasta'
  },
  {
    id: 'brazil-carnival',
    title: 'Carnival in Brazil',
    region: 'Brazil',
    shortText: 'Experience the vibrant music, dazzling parades, and infectious energy of Brazilian Carnival.',
    mediaUrl: 'https://picsum.photos/seed/103/600/400',
    imageHint: 'brazil carnival'
  },
];

export const mockCvProfile: CvProfile = {
  uid: 'user123',
  fullName: 'Alex Doe',
  headline: 'Aspiring Marketing Professional with a passion for digital strategies.',
  summary: 'A recent marketing graduate with hands-on experience in social media management and content creation. Eager to apply academic knowledge and creative skills to a dynamic marketing team. Fluent in English and Spanish (B2).',
  skills: ['Social Media Marketing', 'Content Creation', 'SEO Basics', 'Google Analytics', 'Spanish (B2)'],
  education: ['B.S. in Marketing, University of Example (2020-2024)'],
  experience: ['Marketing Intern, Tech Solutions Inc. (Summer 2023)'],
  updatedAt: new Date(),
};

export const mockProgress: Progress[] = [
    {
        id: 'progress1',
        uid: 'user123',
        lessonId: 'spanish-101',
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
