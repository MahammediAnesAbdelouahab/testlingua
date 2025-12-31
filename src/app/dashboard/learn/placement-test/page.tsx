'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { placementTestQuestions } from '@/lib/data';
import type { PlacementTestQuestion } from '@/lib/types';
import { useUser } from '@/context/user-context';
import { useFirestore } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1";

export default function PlacementTestPage() {
  const { user, userData } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [testFinished, setTestFinished] = useState(false);
  const [calculatedLevel, setCalculatedLevel] = useState<CefrLevel | null>(null);
  
  const question = placementTestQuestions[currentQuestionIndex];
  const totalQuestions = placementTestQuestions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateResult();
    }
  };

  const calculateResult = async () => {
    let score = 0;
    for (let i = 0; i < totalQuestions; i++) {
      if (answers[i] === placementTestQuestions[i].answer) {
        score++;
      }
    }

    let level: CefrLevel;
    if (score <= 2) level = 'A1';
    else if (score <= 5) level = 'A2';
    else if (score <= 8) level = 'B1';
    else if (score <= 11) level = 'B2';
    else level = 'C1';

    setCalculatedLevel(level);
    setTestFinished(true);
    
    if (user) {
        const userDocRef = doc(firestore, "users", user.uid);
        try {
            await updateDoc(userDocRef, { cefrLevel: level });
            toast({
                title: "Level Updated!",
                description: `Your new CEFR level is ${level}.`,
            });
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Update Failed",
                description: "Could not save your new level.",
            });
        }
    }
  };
  
  const handleAnswerSelect = (value: string) => {
    setAnswers({ ...answers, [currentQuestionIndex]: value });
  };

  if (testFinished && calculatedLevel) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
              <GraduationCap className="h-8 w-8" />
            </div>
            <CardTitle className="font-headline text-2xl">Test Complete!</CardTitle>
            <CardDescription>We've estimated your English level.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-lg">Your estimated CEFR level is:</p>
            <p className="text-6xl font-bold font-headline my-4 text-primary">{calculatedLevel}</p>
            <p className="text-muted-foreground">
              We will now recommend lessons suitable for the {calculatedLevel} level.
            </p>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href="/dashboard/learn">
                Start Learning <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-4">
          <h1 className="text-3xl font-bold font-headline mt-2">English Placement Test</h1>
          <p className="text-muted-foreground">Answer the questions to the best of your ability.</p>
          <Progress value={progress} className="mt-4" />
        </div>

        <Card>
          <CardHeader>
            <CardDescription>
              {`Question ${currentQuestionIndex + 1} of ${totalQuestions}`}
            </CardDescription>
            <CardTitle className="font-sans text-xl pt-2">{question.question}</CardTitle>
          </CardHeader>
          <CardContent className="min-h-[200px]">
            <RadioGroup
              value={answers[currentQuestionIndex]}
              onValueChange={handleAnswerSelect}
              className="grid grid-cols-1 gap-4"
            >
              {question.options.map((option, index) => (
                <Label
                  key={index}
                  className="flex items-center gap-4 rounded-md border p-4 hover:bg-accent has-[[data-state=checked]]:border-primary"
                >
                  <RadioGroupItem value={option} id={`q${currentQuestionIndex}-o${index}`} />
                  {option}
                </Label>
              ))}
            </RadioGroup>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              onClick={handleNext}
              disabled={!answers[currentQuestionIndex]}
            >
              {currentQuestionIndex < totalQuestions - 1 ? 'Next' : 'Finish Test'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
