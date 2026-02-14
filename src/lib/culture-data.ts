import type { CulturalCapsule, CultureProgress, XRScenario } from './types';

export let mockCulturalCapsules: CulturalCapsule[] = [
  {
    id: 'uk-tea',
    title: 'The Art of British Queuing',
    region: 'UK',
    shortText: 'Understand the unspoken rules of forming an orderly line, a cornerstone of British social etiquette.',
    longText: `
        <p>In the United Kingdom, queuing (lining up) is more than just waiting; it's a demonstration of fairness and social order. Whether at a bus stop, a shop checkout, or a cafe, people are expected to form a single-file line and wait their turn patiently.</p>
        <p><strong>Key Norms:</strong></p>
        <ul>
            <li><strong>No Cutting In:</strong> Pushing ahead in a queue is considered extremely rude.</li>
            <li><strong>Respect Personal Space:</strong> Leave a comfortable distance between yourself and the person in front of you.</li>
            <li><strong>'Sorry' is Key:</strong> If you accidentally bump into someone, a quick 'Sorry' is expected.</li>
        </ul>
        <p>This contrasts with cultures where a more loosely organized crowd might form. In a business context, this respect for order translates to patiently waiting your turn to speak in meetings.</p>
    `,
    tags: ['etiquette', 'social norms', 'daily life'],
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/culture-queue/600/400',
    imageHint: 'people queuing'
  },
  {
    id: 'usa-nyc-food',
    title: 'Video: New York Street Food Culture',
    region: 'USA',
    shortText: 'From hot dog stands to halal carts, experience the fast-paced culinary world of NYC.',
    longText: `
        <p>New York City is a melting pot of cultures, and nowhere is this more evident than in its street food. For many New Yorkers, grabbing a quick bite from a sidewalk vendor is a daily ritual.</p>
        <p><strong>What to watch for:</strong></p>
        <ul>
            <li><strong>The Hustle:</strong> Notice how quickly transactions happen. Efficiency is valued!</li>
            <li><strong>Variety:</strong> You can find food from almost every corner of the globe on a single block.</li>
            <li><strong>The "Regular":</strong> Many vendors have daily customers, showing a sense of community amidst the chaos.</li>
        </ul>
    `,
    tags: ['food', 'daily life', 'video', 'USA'],
    mediaType: 'video',
    imageUrl: 'https://img.youtube.com/vi/Hi7tDtxZC7Y/hqdefault.jpg',
    videoId: 'Hi7tDtxZC7Y',
    imageHint: 'new york street'
  },
  {
    id: 'uk-tea-etiquette',
    title: 'Video: British Afternoon Tea Etiquette',
    region: 'UK',
    shortText: 'Learn the "dos and don’ts" of one of Britain\'s most famous and formal traditions.',
    longText: `
        <p>Afternoon tea is a tradition dating back to the 1840s. While usually a treat for special occasions today, the etiquette remains a fascinating glimpse into British social history.</p>
        <p><strong>Key Etiquette Tips:</strong></p>
        <ul>
            <li><strong>The Scone Debate:</strong> Cream then jam, or jam then cream? (It depends on who you ask!)</li>
            <li><strong>Stirring:</strong> Never circle the spoon; move it back and forth in a 6-to-12 o'clock motion.</li>
            <li><strong>Pinkies Down:</strong> Contrary to popular belief, sticking your pinky finger out is actually considered "nouveau riche" and incorrect.</li>
        </ul>
    `,
    tags: ['etiquette', 'tradition', 'video', 'UK'],
    mediaType: 'video',
    imageUrl: 'https://img.youtube.com/vi/LCBYBW_H0SY/hqdefault.jpg',
    videoId: 'LCBYBW_H0SY',
    imageHint: 'afternoon tea'
  },
  {
    id: 'can-nature',
    title: 'Video: Canada’s Relationship with Nature',
    region: 'Canada',
    shortText: 'Explore how the vast wilderness shapes Canadian identity and daily outdoor life.',
    longText: `
        <p>Canada is the second-largest country in the world, and much of it is untouched wilderness. This proximity to nature deeply influences Canadian culture, from weekend camping trips to environmental stewardship.</p>
        <p><strong>Cultural Observations:</strong></p>
        <ul>
            <li><strong>The "Great Outdoors":</strong> Hiking, canoeing, and skiing are not just hobbies; they are central to the Canadian lifestyle.</li>
            <li><strong>Respect for Wildlife:</strong> Canadians generally have a high awareness of living alongside bears, moose, and other animals.</li>
            <li><strong>Seasonal Living:</strong> Embracing the extreme changes in weather is a point of national pride.</li>
        </ul>
    `,
    tags: ['nature', 'identity', 'video', 'Canada'],
    mediaType: 'video',
    imageUrl: 'https://img.youtube.com/vi/AclynZ4SGi0/hqdefault.jpg',
    videoId: 'AclynZ4SGi0',
    imageHint: 'canadian landscape'
  },
  {
    id: 'global-business',
    title: 'Video: Global Business Etiquette',
    region: 'Global',
    shortText: 'A guide to navigating international professional environments using English as a bridge.',
    longText: `
        <p>When working in international teams, English often serves as the "lingua franca." However, cultural expectations around business can still vary wildly.</p>
        <p><strong>Key Concepts:</strong></p>
        <ul>
            <li><strong>Directness vs. Indirectness:</strong> Some cultures value getting straight to the point, while others prioritize building relationships first.</li>
            <li><strong>Hierarchy:</strong> The level of formality used with superiors differs significantly between countries like the US and more traditional corporate cultures.</li>
            <li><strong>Time Perception:</strong> "On time" means different things in different places!</li>
        </ul>
    `,
    tags: ['business', 'global', 'video', 'professional'],
    mediaType: 'video',
    imageUrl: 'https://img.youtube.com/vi/EU7sKbH-nZc/hqdefault.jpg',
    videoId: 'EU7sKbH-nZc',
    imageHint: 'business meeting'
  },
  {
    id: 'usa-small-talk',
    title: 'American Small Talk',
    region: 'USA',
    shortText: 'Learn the basics of "small talk," a common and friendly way Americans start conversations.',
    longText: `
        <p>Small talk is a polite conversation about unimportant matters. In the US, it's very common with strangers in places like elevators, checkout lines, or before meetings. It's a way to be friendly and acknowledge others.</p>
        <p><strong>Common Topics:</strong></p>
        <ul>
            <li><strong>The Weather:</strong> "Nice day, isn't it?" is a classic opener.</li>
            <li><strong>Current Surroundings:</strong> "This coffee is great," or "It's busy in here today."</li>
            <li><strong>General, Positive Questions:</strong> "Got any fun plans for the weekend?"</li>
        </ul>
        <p>The key is to keep it light and brief. It's not an invitation for a deep, personal conversation. The standard response to "How are you?" is often a simple "Good, thanks! How about you?" without going into detail.</p>
    `,
    tags: ['communication', 'social norms', 'friendliness'],
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/culture-talk/600/400',
    imageHint: 'people talking'
  },
  {
    id: 'can-punctuality',
    title: 'Punctuality in Canada',
    region: 'Canada',
    shortText: 'Explore Canadian attitudes towards being on time for social and professional appointments.',
    longText: `
        <p>Punctuality is highly valued in Canada, especially in professional settings. For business meetings, job interviews, or appointments, you should always aim to arrive a few minutes early.</p>
        <p><strong>General Rules:</strong></p>
        <ul>
            <li><strong>Business:</strong> Arrive 5-10 minutes early. Being late can be seen as disrespectful and unprofessional.</li>
            <li><strong>Social Gatherings (e.g., dinner party):</strong> Arriving "on time" or up to 15 minutes after the stated time is usually acceptable. Arriving early might be inconvenient for the host.</li>
            <li><strong>Communication is Crucial:</strong> If you are going to be late, it is essential to call or text the person you are meeting to let them know.</li>
        </ul>
    `,
    tags: ['punctuality', 'etiquette', 'workplace'],
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/culture-clock/600/400',
    imageHint: 'clock tower'
  },
  {
    id: 'aus-greetings',
    title: 'Video: Understanding Aussie Slang',
    region: 'Australia',
    shortText: 'Discover the informal and friendly nature of Australian greetings and slang with this fun video guide.',
    longText: `
        <p>Australian culture is generally relaxed and informal, and this is reflected in their language. While a handshake is common in business, friendly, casual greetings are the norm. This video dives into common slang you might hear.</p>
        <p><strong>Common Greetings to Know:</strong></p>
        <ul>
            <li><strong>"G'day, mate":</strong> A classic, friendly greeting, though used more often by men. "Mate" is a common term for a friend or even a stranger.</li>
            <li><strong>"How're you going?":</strong> This is a very common way to say "How are you?" The expected answer is usually "Good, thanks" or "Not bad."</li>
        </ul>
        <p>This informality creates a friendly and egalitarian atmosphere, but remember to be more formal in very traditional business settings until you are invited to be more casual.</p>
    `,
    tags: ['greetings', 'slang', 'language', 'video'],
    mediaType: 'video',
    imageUrl: 'https://img.youtube.com/vi/146LrIJ84Jk/hqdefault.jpg',
    videoId: '146LrIJ84Jk',
    imageHint: 'australian landscape'
  },
  {
    id: 'global-email-etiquette',
    title: 'Global English: Email Etiquette',
    region: 'Global',
    shortText: 'Tips for writing clear and polite emails in international business contexts.',
    longText: `
        <p>When writing emails to people from different cultural backgrounds, clarity and politeness are paramount. Avoid using slang, idioms, or complex humor that might not translate well.</p>
        <p><strong>Best Practices:</strong></p>
        <ul>
            <li><strong>Start with a polite greeting:</strong> "Dear [Name]," or "Hi [Name]," are safe bets. "Hello [Name]," is also very neutral and friendly.</li>
            <li><strong>Be direct but polite:</strong> State your purpose clearly in the first paragraph. For example, "I am writing to inquire about..."</li>
            <li><strong>Use simple sentence structures:</strong> Avoid long, complicated sentences. This helps non-native speakers understand your message more easily.</li>
            <li><strong>End with a clear call to action or closing:</strong> "I look forward to your reply." followed by "Best regards," or "Sincerely," are professional closings.</li>
        </ul>
    `,
    tags: ['business', 'communication', 'email', 'etiquette'],
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/culture-email/600/400',
    imageHint: 'person writing email'
  },
  {
    id: 'uk-pub-culture',
    title: 'Video: Inside a British Pub',
    region: 'UK',
    shortText: 'The pub is a central part of British life. Watch this short video to understand the etiquette and atmosphere.',
    longText: '<p>In the UK, a "pub" (public house) is more than just a bar. It\'s a social center where people meet for drinks, food, and conversation. This video explains some of the unwritten rules, like ordering at the bar and the concept of "buying a round."</p>',
    tags: ['social', 'daily life', 'video'],
    mediaType: 'video',
    imageUrl: 'https://img.youtube.com/vi/_TP1j5ncu7k/hqdefault.jpg',
    videoId: '_TP1j5ncu7k',
    imageHint: 'british pub interior'
  },
  {
    id: 'usa-tipping',
    title: 'Tipping in the USA',
    region: 'USA',
    shortText: 'Tipping is a standard and expected practice in the service industry.',
    longText: '<p>In the United States, tipping is expected for many services, especially at restaurants. A standard tip for good service at a sit-down restaurant is 15-20% of the pre-tax bill. This is because servers often receive a lower base wage, with tips making up a significant portion of their income.</p>',
    tags: ['etiquette', 'money', 'restaurants'],
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/culture-tip/600/400',
    imageHint: 'dollar bills'
  },
  {
    id: 'can-hockey',
    title: 'Hockey in Canadian Culture',
    region: 'Canada',
    shortText: 'Hockey is more than a sport in Canada; it\'s a national passion.',
    longText: '<p>Ice hockey is Canada\'s official winter sport and a fundamental part of its identity. Conversations about local or NHL teams are common, and it\'s a way for people to connect. Understanding a little about hockey can be a great way to start a conversation with a Canadian.</p>',
    tags: ['sports', 'social', 'conversation'],
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/culture-hockey/600/400',
    imageHint: 'ice hockey'
  },
  {
    id: 'aus-bbq',
    title: 'The Aussie "Barbie"',
    region: 'Australia',
    shortText: 'A barbecue, or "barbie," is a popular social gathering in Australia.',
    longText: '<p>Having a barbecue is a quintessential Australian social event, often held in a backyard or a public park. It\'s a casual affair where guests often bring a dish to share (salads, desserts) or their own drinks. It\'s a symbol of the relaxed, outdoor lifestyle valued in Australia.</p>',
    tags: ['social', 'food', 'daily life'],
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/culture-bbq/600/400',
    imageHint: 'barbecue grill'
  },
  {
    id: 'global-first-names',
    title: 'Using First Names',
    region: 'Global',
    shortText: 'In many English-speaking workplaces, using first names is the norm.',
    longText: '<p>In countries like the US, UK, Canada, and Australia, it is very common to address colleagues and even superiors by their first name. This promotes a feeling of equality and open communication. Unless you are in a very formal environment, it is usually safe to use someone\'s first name after you have been introduced.</p>',
    tags: ['workplace', 'etiquette', 'communication'],
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/culture-name/600/400',
    imageHint: 'office meeting'
  }
];

export let mockCultureProgress: CultureProgress[] = [
  {
    uid: 'user123',
    capsuleId: 'uk-tea',
    status: 'completed',
    reflection: 'In my country, we also have a strong tea culture, but it is more ceremonial and less of a daily social habit like in the UK.',
    updatedAt: new Date('2024-07-20T10:00:00Z'),
  },
  {
    uid: 'user123',
    capsuleId: 'usa-small-talk',
    status: 'saved',
    updatedAt: new Date('2024-07-21T11:30:00Z'),
  },
];

export const mockXRScenarios: XRScenario[] = [
  {
    id: 'restaurant-en-vr',
    title: 'Learn English in VR - Restaurant Lesson',
    description: 'Practice ordering food, asking for the bill, and interacting with a waiter in this immersive virtual restaurant experience.',
    level: 'Beginner',
    badgeText: 'VR / 360° Video',
    videoId: 'bpU8Oczc_OA',
    imageUrl: 'https://img.youtube.com/vi/bpU8Oczc_OA/hqdefault.jpg',
    imageHint: 'virtual restaurant',
    disabled: false,
  },
  {
    id: 'london-coffee-order',
    title: 'Ordering Coffee in London',
    description: 'Navigate the busy environment of a London coffee shop and practice your ordering skills.',
    level: 'Intermediate',
    badgeText: 'VR / 360° Video',
    videoId: 'some-other-id',
    imageUrl: 'https://picsum.photos/seed/xr-coffee/600/400',
    imageHint: 'london coffee shop',
    disabled: true,
  },
  {
    id: 'nyc-business-meeting',
    title: 'Business Meeting in New York',
    description: 'Participate in a simulated business meeting, practice professional language, and learn corporate etiquette.',
    level: 'Advanced',
    badgeText: 'VR / 360° Video',
    videoId: 'another-id',
    imageUrl: 'https://picsum.photos/seed/xr-meeting/600/400',
    imageHint: 'new york meeting',
    disabled: true,
  },
];


/**
 * Adds a new cultural capsule to the mock data array.
 * This is a simulation for client-side interactivity. In a real app,
 * this would be a database operation.
 * @param capsule The new capsule to add.
 */
export function addMockCapsule(capsule: CulturalCapsule) {
    // Prevent duplicates
    if (!mockCulturalCapsules.find(c => c.id === capsule.id)) {
        mockCulturalCapsules.unshift(capsule); // Add to the beginning of the list
    }
}
