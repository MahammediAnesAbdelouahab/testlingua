'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/weekly-mission-personalization.ts';
import '@/ai/flows/lesson-chunk-generation.ts';
import '@/ai/flows/cv-headline-suggestion.ts';
import '@/ai/flows/pronunciation-analysis.ts';
import '@/ai/flows/interview-question-generation.ts';
import '@/ai/flows/interview-feedback.ts';
import '@/ai/flows/esp-content-generation.ts';
import '@/ai/flows/content-to-lesson-flow.ts';
import '@/ai/flows/grammar-correction.ts';
