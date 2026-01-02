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
import { Loader2, Wand2, BookOpen, Check, X, Save, ArrowLeft, Lightbulb } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createEspLessonWithAI } from '@/app/actions/esp';
import type { LessonChunkGenerationOutput } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  field: z.enum(['Business', 'Medical', 'Legal', 'Engineering', 'Hospitality']),
  topic: z.string().min(3, { message: 'Topic must be at least 3 characters.' }),
  chunkCount: z.coerce.number().min(2).max(8).default(4),
});

type FormValues = z.infer<typeof formSchema>;

export default function EspAssistantPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLesson, setGeneratedLesson] = useState<LessonChunkGenerationOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { topic: '', chunkCount: 4 },
  });

  async function onSubmit(values: FormValues) {
    setIsGenerating(true);
    setGeneratedLesson(null);

    const result = await createEspLessonWithAI(values);

    if (result.success && result.data) {
      setGeneratedLesson(result.data);
      toast({
        title: 'ESP Content Generated!',
        description: 'Review your new lesson chunks below.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error Generating Content',
        description: result.error || 'The AI could not generate the content. Please try again.',
      });
    }
    setIsGenerating(false);
  }

  function handleSaveLesson() {
    // In a real app, this would save the lesson to Firestore
    toast({
      title: 'Lesson Saved (Simulated)',
      description: 'Your new ESP lesson has been added to the library.',
    });
    setGeneratedLesson(null);
    form.reset();
  }
  
  function renderGeneratedChunks() {
    if (!generatedLesson) return null;

    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generated ESP Content: {form.getValues('topic')}</CardTitle>
          <CardDescription>Review the AI-generated chunks for your '{form.getValues('field')}' lesson.</CardDescription>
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
            <h1 className="text-3xl font-bold font-headline mt-2 flex items-center gap-2"><Lightbulb /> AI ESP Assistant</h1>
            <p className="text-muted-foreground">Generate materials for English for Specific Purposes (e.g., Business, Medical).</p>
        </div>

      {!generatedLesson && (
        <Card>
            <CardHeader>
                <CardTitle>Create ESP Content</CardTitle>
                <CardDescription>This tool will help you generate dialogues, key phrases, and questions for specific professional contexts.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <FormField
                        control={form.control}
                        name="field"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Professional Field</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a field" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Business">Business</SelectItem>
                                        <SelectItem value="Medical">Medical</SelectItem>
                                        <SelectItem value="Legal">Legal</SelectItem>
                                        <SelectItem value="Engineering">Engineering</SelectItem>
                                        <SelectItem value="Hospitality">Hospitality</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                            control={form.control}
                            name="topic"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Specific Topic</FormLabel>
                                <FormControl>
                                <Input placeholder="e.g., 'Negotiating a contract' or 'Taking a patient's history'" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                    </div>
                    <Button type="submit" disabled={isGenerating}>
                    {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    <Wand2 className="mr-2 h-4 w-4" />
                    {isGenerating ? 'Generating...' : 'Generate ESP Content'}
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
