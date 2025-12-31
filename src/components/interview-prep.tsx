'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ArrowRight, Mic, CheckCircle } from 'lucide-react';
import { getInterviewQuestions, getInterviewFeedback } from '@/app/actions/interview';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';
import type { InterviewQuestion } from '@/lib/types';
import type { InterviewAnswerFeedbackOutput } from '@/ai/flows/interview-feedback';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';


const formSchema = z.object({
  jobTitle: z.string().min(2, { message: 'Job title must be at least 2 characters.' }),
  field: z.string().min(2, { message: 'Field must be at least 2 characters.' }),
});

type FormValues = z.infer<typeof formSchema>;

function AnswerRecorder({
  question,
  jobTitle,
  onAnalysisComplete,
}: {
  question: InterviewQuestion;
  jobTitle: string;
  onAnalysisComplete: (feedback: InterviewAnswerFeedbackOutput) => void;
}) {
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();

  const handleStartRecording = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        handleAnalyze(audioBlob);
        stream.getTracks().forEach((track) => track.stop());
      };
      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      toast({
        variant: 'destructive',
        title: 'Microphone Access Denied',
        description: 'Please enable microphone access in your browser settings.',
      });
    }
  };

  const handleAnalyze = async (audioBlob: Blob) => {
    setIsAnalyzing(true);
    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = async () => {
      const base64Audio = reader.result as string;
      const result = await getInterviewFeedback({
        jobTitle,
        interviewQuestion: question.question,
        audioDataUri: base64Audio,
      });

      if (result.success && result.data) {
        onAnalysisComplete(result.data);
      } else {
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: result.error || 'Could not get feedback from the AI model.',
        });
      }
      setIsAnalyzing(false);
    };
  };

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4">
       <Button
        size="icon"
        className={cn('h-24 w-24 rounded-full', isRecording && 'bg-red-500 hover:bg-red-600 animate-pulse')}
        onClick={handleStartRecording}
        disabled={isAnalyzing}
        >
        {isAnalyzing ? (
            <Loader2 className="h-10 w-10 animate-spin" />
        ) : (
            <Mic className="h-10 w-10" />
        )}
        </Button>
        <p className="text-sm text-muted-foreground">
        {isAnalyzing ? 'Analyzing your answer...' : (isRecording ? 'Tap to stop recording' : 'Tap to record your answer')}
        </p>
    </div>
  );
}


export function InterviewPrep() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formValues, setFormValues] = useState<FormValues | null>(null);
  const [currentFeedback, setCurrentFeedback] = useState<InterviewAnswerFeedbackOutput | null>(null);

  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { jobTitle: '', field: '' },
  });

  async function onSubmit(values: FormValues) {
    setIsGenerating(true);
    setQuestions([]);
    setFormValues(values);

    const result = await getInterviewQuestions(values);
    if (result.success && result.data?.questions.length) {
      setQuestions(result.data.questions);
      setIsSimulating(true);
      setCurrentQuestionIndex(0);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error Generating Questions',
        description: result.error || 'The AI could not generate questions. Please try again.',
      });
    }
    setIsGenerating(false);
  }
  
  const handleNext = () => {
    setCurrentFeedback(null); // Clear feedback for the next question
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsSimulating(false);
      toast({ title: 'Simulation Complete!', description: 'You have completed all the practice questions.' });
    }
  }

  function handleEndSimulation() {
    setIsSimulating(false);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setCurrentFeedback(null);
  }

  if (isSimulating && formValues) {
    const question = questions[currentQuestionIndex];
    return (
      <div className="space-y-6">
        <Card className="min-h-[150px] flex flex-col justify-center items-center text-center p-6 bg-secondary/50">
          <Badge variant="outline" className="mb-4">{question.type}</Badge>
          <p className="text-xl font-semibold">{question.question}</p>
        </Card>
        
        {!currentFeedback ? (
             <AnswerRecorder 
                question={question}
                jobTitle={formValues.jobTitle}
                onAnalysisComplete={(feedback) => setCurrentFeedback(feedback)}
             />
        ) : (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg flex items-center justify-between">
                        Your Feedback
                        <Badge className={cn(currentFeedback.score > 70 ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800')}>Score: {currentFeedback.score}/100</Badge>
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-sm">Your Answer:</h4>
                        <p className="text-muted-foreground text-sm italic">"{currentFeedback.transcript}"</p>
                    </div>
                     <div>
                        <h4 className="font-semibold text-sm">AI Coach Feedback:</h4>
                        <p className="text-muted-foreground text-sm">{currentFeedback.feedback}</p>
                    </div>
                    {currentFeedback.score < 70 && (
                        <Alert variant="destructive">
                             <AlertTitle>Area for Improvement</AlertTitle>
                             <AlertDescription>Your answer could be stronger. Review the feedback and try again, or move to the next question.</AlertDescription>
                        </Alert>
                    )}
                </CardContent>
            </Card>
        )}
        
        <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {questions.length}</p>
            <div className="flex gap-2">
                <Button variant="outline" onClick={handleEndSimulation}>End Simulation</Button>
                {currentFeedback && (
                    <Button onClick={handleNext}>
                        {currentQuestionIndex === questions.length - 1 ? "Finish" : "Next Question"}
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </div>
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="jobTitle"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Target Job Title</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Software Engineer" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="field"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Industry / Field</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Financial Technology" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button type="submit" disabled={isGenerating}>
          {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isGenerating ? 'Generating Questions...' : 'Start Simulation'}
        </Button>
      </form>
    </Form>
  );
}
