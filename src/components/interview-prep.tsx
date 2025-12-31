'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, ArrowRight } from 'lucide-react';
import { generateInterviewQuestions } from '@/ai/flows/interview-question-generation';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';
import type { InterviewQuestion } from '@/lib/types';


const formSchema = z.object({
  jobTitle: z.string().min(2, { message: 'Job title must be at least 2 characters.' }),
  field: z.string().min(2, { message: 'Field must be at least 2 characters.' }),
});

export function InterviewPrep() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobTitle: '',
      field: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsGenerating(true);
    setQuestions([]);
    try {
      const result = await generateInterviewQuestions(values);
      if (result.questions && result.questions.length > 0) {
        setQuestions(result.questions);
        setIsSimulating(true);
        setCurrentQuestionIndex(0);
      } else {
        toast({
          variant: 'destructive',
          title: 'No Questions Generated',
          description: 'The AI could not generate questions for this role. Please try again.',
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Questions',
        description: 'An unexpected error occurred. Please try again later.',
      });
    } finally {
      setIsGenerating(false);
    }
  }

  function handleNextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // End of simulation
      setIsSimulating(false);
      toast({
        title: 'Simulation Complete!',
        description: 'You have completed all the practice questions.',
      });
    }
  }

  function handleEndSimulation() {
    setIsSimulating(false);
    setQuestions([]);
    setCurrentQuestionIndex(0);
  }

  if (isSimulating) {
    const question = questions[currentQuestionIndex];
    return (
      <div className="space-y-6">
        <Card className="min-h-[250px] flex flex-col justify-center items-center text-center p-6 bg-secondary">
          <Badge variant="outline" className="mb-4">{question.type}</Badge>
          <p className="text-xl font-semibold">{question.question}</p>
        </Card>
        <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {questions.length}</p>
            <div className="flex gap-2">
                <Button variant="outline" onClick={handleEndSimulation}>End Simulation</Button>
                <Button onClick={handleNextQuestion}>
                    Next Question <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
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
          {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          {isGenerating ? 'Generating Questions...' : 'Start Simulation'}
        </Button>
      </form>
    </Form>
  );
}
