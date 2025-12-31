'use server';

import { analyzeInterviewAnswer, InterviewAnswerFeedbackInput } from '@/ai/flows/interview-feedback';
import { generateInterviewQuestions, InterviewQuestionGenerationInput } from '@/ai/flows/interview-question-generation';


export async function getInterviewQuestions(input: InterviewQuestionGenerationInput) {
    try {
        const result = await generateInterviewQuestions(input);
        return { success: true, data: result };
    } catch (error: any) {
        console.error('Error in getInterviewQuestions server action:', error);
        return { success: false, error: error.message || 'An unknown error occurred.' };
    }
}

export async function getInterviewFeedback(input: InterviewAnswerFeedbackInput) {
     try {
        const result = await analyzeInterviewAnswer(input);
        return { success: true, data: result };
    } catch (error: any) {
        console.error('Error in getInterviewFeedback server action:', error);
        return { success: false, error: error.message || 'An unknown error occurred.' };
    }
}
