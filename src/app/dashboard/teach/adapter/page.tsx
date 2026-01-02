'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2, BookOpen, Check, X, Save, ArrowLeft } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { createLessonWithAI } from '@/app/actions/lessons';
import type { LessonChunkGenerationOutput } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  topic: z.string().min(3, { message: 'Topic must be at least 3 characters.' }),
  level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1']),
  chunkCount: z.coerce.number().min(2).max(8).default(4),
});

type FormValues = z.infer<typeof formSchema>;

export default function LessonAdapterPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLesson, setGeneratedLesson] = useState<LessonChunkGenerationOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { topic: '', level: 'B1', chunkCount: 4 },
  });

  async function onSubmit(values: FormValues) {
    setIsGenerating(true);
    setGeneratedLesson(null);

    const result = await createLessonWithAI(values);

    if (result.success && result.data) {
      setGeneratedLesson(result.data);
      toast({
        title: 'Lesson Generated!',
        description: 'Review your new lesson chunks below.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error Generating Lesson',
        description: result.error || 'The AI could not generate the lesson. Please try again.',
      });
    }
    setIsGenerating(false);
  }

  function handleSaveLesson() {
    // In a real app, this would save the lesson to Firestore
    toast({
      title: 'Lesson Saved (Simulated)',
      description: 'Your new lesson has been added to the library.',
    });
    setGeneratedLesson(null);
    form.reset();
  }
  
  function renderGeneratedChunks() {
    if (!generatedLesson) return null;

    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generated Lesson: {form.getValues('topic')}</CardTitle>
          <CardDescription>Review the AI-generated chunks. You can regenerate or save the lesson.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {generatedLesson.chunks.map((chunk, index) => (
            <div key={index} className="p-4 border rounded-lg bg-background/50">
              <div className="flex items-center justify-between mb-2">
                 <h4 className="font-semibold capitalize flex items-center gap-2">
                    {chunk.type === 'mcq' ? <Check className="h-4 w-4 text-blue-500" /> : <BookOpen className="h-4 w-4 text-blue-500" />}
                    Step {index + 1}: {chunk.type}
                </h4>
                <Button variant="ghost" size="icon" className="h-6 w-6"><X className="h-4 w-4"/></Button>
              </div>
              <Separator className="mb-2"/>

              <p className="text-muted-foreground mb-2">{chunk.content}</p>

              {chunk.type === 'mcq' && chunk.options && (
                <div className="space-y-2">
                  {chunk.options.map((option, optIndex) => (
                    <div
                      key={optIndex}
                      className={`text-sm p-2 rounded-md flex items-center gap-2 ${
                        option === chunk.answer
                          ? 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200'
                          : 'bg-red-100/50 dark:bg-red-900/20'
                      }`}
                    >
                      {option === chunk.answer ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                      <span>{option}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </CardContent>
        <CardFooter className="gap-2">
          <Button onClick={handleSaveLesson}><Save className="mr-2 h-4 w-4" /> Save Lesson</Button>
          <Button variant="outline" onClick={() => form.handleSubmit(onSubmit)()}>
            {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Regenerate
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
        <div>
            <Button variant="ghost" asChild>
                <Link href="/dashboard/teach">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to LinguaTeach Suite
                </Link>
            </Button>
            <h1 className="text-3xl font-bold font-headline mt-2">AI Lesson Adapter</h1>
            <p className="text-muted-foreground">A tool for subject-matter experts to adapt their material into English lessons.</p>
        </div>

      {!generatedLesson && (
        <Card>
            <CardHeader>
                <CardTitle>Create a new English-based Lesson</CardTitle>
                <CardDescription>This tool will help you break down a topic from your field into simple, level-appropriate English chunks for your students.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                        control={form.control}
                        name="topic"
                        render={({ field }) => (
                        <FormItem className="md:col-span-2">
                            <FormLabel>Your Subject Topic</FormLabel>
                            <FormControl>
                            <Input placeholder="e.g., 'Introduction to Photosynthesis' or 'Principles of Microeconomics'" {...field} />
                            </FormControl>
                            <FormDescription>
                                Enter a topic from your field of expertise (e.g., science, history, art).
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="level"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Student English Level</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Select a level" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                {['A1', 'A2', 'B1', 'B2', 'C1'].map(lvl => (
                                <SelectItem key={lvl} value={lvl}>{lvl}</SelectItem>
                                ))}
                            </SelectContent>
                            </Select>
                            <FormDescription>
                                CEFR level of the students.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    </div>
                    <Button type="submit" disabled={isGenerating}>
                    {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    <Wand2 className="mr-2 h-4 w-4" />
                    {isGenerating ? 'Adapting Material...' : 'Adapt Material with AI'}
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>
      )}

      {renderGeneratedChunks()}
    </div>
  );
}
