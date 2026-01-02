'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2, ArrowLeft, ArrowRight, Lightbulb } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { checkGrammarWithAI } from '@/app/actions/grammar';
import type { GrammarCorrectionOutput } from '@/ai/flows/grammar-correction';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  text: z.string().min(10, { message: 'Please enter at least 10 characters to check.' }),
});

type FormValues = z.infer<typeof formSchema>;

export default function GrammarCheckerPage() {
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<GrammarCorrectionOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { text: '' },
  });

  async function onSubmit(values: FormValues) {
    setIsChecking(true);
    setResult(null);

    const response = await checkGrammarWithAI(values);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: 'Grammar Checked!',
        description: 'Review the AI feedback below.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error Checking Grammar',
        description: response.error || 'The AI could not process your text. Please try again.',
      });
    }
    setIsChecking(false);
  }

  function handleReset() {
    setResult(null);
    form.reset();
  }

  return (
    <div className="space-y-6">
      <div>
        <Button variant="ghost" asChild>
          <Link href="/dashboard/learn">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to LinguaEase
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline mt-2">AI Grammar Checker</h1>
        <p className="text-muted-foreground">Write a sentence or paragraph and get instant corrections and explanations.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Check Your Writing</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Text</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I is going to the store for buy milk.'"
                        rows={6}
                        {...field}
                        disabled={!!result}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {!result ? (
                <Button type="submit" disabled={isChecking}>
                  {isChecking && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  <Wand2 className="mr-2 h-4 w-4" />
                  {isChecking ? 'Checking...' : 'Check Grammar'}
                </Button>
              ) : (
                <Button type="button" onClick={handleReset} variant="secondary">
                  Check New Text
                </Button>
              )}
            </form>
          </Form>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">AI Feedback</CardTitle>
            <CardDescription>Here are the corrections for your text.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Corrected Text:</h3>
              <p className="p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-md text-green-800 dark:text-green-200">
                {result.correctedText}
              </p>
            </div>

            {result.corrections.length > 0 ? (
                <div>
                    <h3 className="font-semibold mb-2">Explanations:</h3>
                    <div className="space-y-4">
                    {result.corrections.map((correction, index) => (
                        <div key={index} className="p-4 border rounded-lg">
                        <div className="flex flex-col md:flex-row gap-2 md:items-center">
                            <Badge variant="destructive" className="w-fit">{correction.originalFragment}</Badge>
                            <ArrowRight className="h-4 w-4 text-muted-foreground" />
                            <Badge variant="secondary" className="bg-green-100 text-green-800 w-fit">{correction.correctedFragment}</Badge>
                        </div>
                        <Separator className="my-3" />
                        <Alert className="border-blue-300 dark:border-blue-800">
                            <Lightbulb className="h-4 w-4 text-blue-500" />
                            <AlertTitle>Explanation</AlertTitle>
                            <AlertDescription>{correction.explanation}</AlertDescription>
                        </Alert>
                        </div>
                    ))}
                    </div>
                </div>
            ) : (
                 <Alert>
                    <AlertTitle>No Errors Found!</AlertTitle>
                    <AlertDescription>
                        Great job! The AI didn't find any grammatical errors in your text.
                    </AlertDescription>
                </Alert>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
