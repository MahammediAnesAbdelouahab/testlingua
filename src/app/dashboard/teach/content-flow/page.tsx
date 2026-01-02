
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2, BookOpen, Check, X, Save, ArrowLeft, FileText, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createLessonFromContent } from '@/app/actions/lessons';
import type { ContentFlowGenerationOutput } from '@/ai/flows/content-to-lesson-flow';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  rawContent: z.string().min(50, { message: 'Content must be at least 50 characters long to be analyzed.' }),
  learningObjective: z.string().min(10, { message: 'Please provide a clear learning objective.' }),
  audienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  interactivityLevel: z.enum(['Low', 'Medium', 'High']),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContentFlowPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<ContentFlowGenerationOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rawContent: '',
      learningObjective: '',
      audienceLevel: 'Intermediate',
      interactivityLevel: 'Medium',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsGenerating(true);
    setGeneratedPlan(null);

    const result = await createLessonFromContent(values);

    if (result.success && result.data) {
      setGeneratedPlan(result.data);
      toast({
        title: 'Lesson Plan Generated!',
        description: 'Review your new lesson plan below.',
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
    setGeneratedPlan(null);
    form.reset();
  }
  
  function renderGeneratedPlan() {
    if (!generatedPlan) return null;
    
    const totalTime = generatedPlan.sections.reduce((sum, section) => sum + section.estimatedMinutes, 0);

    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">{generatedPlan.title}</CardTitle>
          <CardDescription>
            Review the AI-generated lesson plan. Total estimated time: {totalTime} minutes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
            {generatedPlan.sections.map((section, sectionIndex) => (
              <AccordionItem key={sectionIndex} value={`item-${sectionIndex}`}>
                <AccordionTrigger>
                  <div className="flex items-center gap-4">
                    <h3 className="text-lg font-semibold">{section.title}</h3>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {section.estimatedMinutes} min
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pl-2">
                  {section.chunks.map((chunk, chunkIndex) => (
                    <div key={chunkIndex} className="p-4 border rounded-lg bg-background/50">
                        <h4 className="font-semibold capitalize flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                            {chunk.type === 'mcq' ? <Check className="h-4 w-4 text-blue-500" /> : <BookOpen className="h-4 w-4 text-blue-500" />}
                            {chunk.type}
                        </h4>
                        <Separator className="mb-2"/>
                        <p className="text-muted-foreground mb-2">{chunk.content}</p>
                        {chunk.type === 'mcq' && chunk.options && (
                            <div className="space-y-2">
                            {chunk.options.map((option, optIndex) => (
                                <div key={optIndex} className={`text-sm p-2 rounded-md flex items-center gap-2 ${ option === chunk.answer ? 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200' : '' }`}>
                                {option === chunk.answer && <Check className="h-4 w-4" />}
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
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
        <CardFooter className="gap-2">
          <Button onClick={handleSaveLesson}><Save className="mr-2 h-4 w-4" /> Save Lesson</Button>
          <Button variant="outline" onClick={() => form.handleSubmit(onSubmit)()}>
            {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Regenerate
          </Button>
          <Button variant="secondary" onClick={() => setGeneratedPlan(null)}>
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
            <p className="text-muted-foreground">Paste your own lesson text and let the AI build a structured, interactive lesson plan from it.</p>
        </div>

      {!generatedPlan && (
        <Card>
            <CardHeader>
                <CardTitle>Generate a Lesson Plan</CardTitle>
                <CardDescription>Provide your lesson text and guide the AI to create the perfect T-Flow for your class.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="learningObjective"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Learning Objective</FormLabel>
                            <FormControl>
                            <Input placeholder="e.g., 'Students will be able to identify three causes of the Cold War.'" {...field} />
                            </FormControl>
                            <FormDescription>What is the main goal of this lesson?</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <FormField
                            control={form.control}
                            name="audienceLevel"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Student English Level</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger><SelectValue placeholder="Select student level" /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="Beginner">Beginner (A1-A2)</SelectItem>
                                    <SelectItem value="Intermediate">Intermediate (B1-B2)</SelectItem>
                                    <SelectItem value="Advanced">Advanced (C1-C2)</SelectItem>
                                </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="interactivityLevel"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Desired Interactivity</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger><SelectValue placeholder="Select interactivity level" /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="Low">Low (Mostly lecture)</SelectItem>
                                    <SelectItem value="Medium">Medium (Balanced lecture & activities)</SelectItem>
                                    <SelectItem value="High">High (Mostly activities & discussion)</SelectItem>
                                </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                    </div>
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
                                The AI will create a lesson plan based on this content.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <Button type="submit" disabled={isGenerating}>
                    {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    <Wand2 className="mr-2 h-4 w-4" />
                    {isGenerating ? 'Converting Content...' : 'Generate Lesson Plan'}
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>
      )}

      {renderGeneratedPlan()}
    </div>
  );
}
