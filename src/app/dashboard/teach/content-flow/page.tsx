'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2, BookOpen, Check, X, Save, ArrowLeft, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createLessonFromContent } from '@/app/actions/lessons';
import type { LessonChunkGenerationOutput } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  rawContent: z.string().min(50, { message: 'Content must be at least 50 characters long to be analyzed.' }),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContentFlowPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLesson, setGeneratedLesson] = useState<LessonChunkGenerationOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { rawContent: '' },
  });

  async function onSubmit(values: FormValues) {
    setIsGenerating(true);
    setGeneratedLesson(null);

    const result = await createLessonFromContent(values);

    if (result.success && result.data) {
      setGeneratedLesson(result.data);
      toast({
        title: 'Lesson Flow Generated!',
        description: 'Review your new lesson chunks below.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error Generating Lesson',
        description: result.error || 'The AI could not process the content. Please try again.',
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
          <CardTitle className="font-headline">Generated Lesson Flow</CardTitle>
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
                   {chunk.explanation && (
                    <p className="text-xs italic text-muted-foreground mt-2 p-2 bg-accent/20 rounded">
                      <strong>Explanation:</strong> {chunk.explanation}
                    </p>
                  )}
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
           <Button variant="secondary" onClick={() => setGeneratedLesson(null)}>
            Start Over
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
            <h1 className="text-3xl font-bold font-headline mt-2 flex items-center gap-2"><FileText /> AI Content-to-Lesson Converter</h1>
            <p className="text-muted-foreground">Paste your own lesson text and let the AI build a structured, interactive lesson from it.</p>
        </div>

      {!generatedLesson && (
        <Card>
            <CardHeader>
                <CardTitle>Paste your Content</CardTitle>
                <CardDescription>Provide the raw text from your lesson material. The AI will analyze it and break it into chunks with comprehension questions.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="rawContent"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Your Lesson Text</FormLabel>
                            <FormControl>
                            <Textarea
                                placeholder="Paste your full lesson text here. For example, a chapter from a textbook, an article, or your own notes..."
                                rows={15}
                                {...field}
                            />
                            </FormControl>
                            <FormDescription>
                                The AI will create a lesson flow based on this content.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <Button type="submit" disabled={isGenerating}>
                    {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    <Wand2 className="mr-2 h-4 w-4" />
                    {isGenerating ? 'Converting Content...' : 'Convert with AI'}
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
