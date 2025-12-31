
'use client';

import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockMicroLessons, mockUser } from '@/lib/data';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

function PronunciationChunk({ referenceText }: { referenceText: string }) {
    const [isRecording, setIsRecording] = useState(false);
    const { toast } = useToast();

    const handleRecord = () => {
        setIsRecording(!isRecording);
        if (!isRecording) {
            // In a real app, you would start recording audio here.
            toast({ title: "Recording Started", description: "Speak into your microphone now." });
        } else {
            // In a real app, you would stop recording and send to Speech-to-Text API.
            toast({ title: "Recording Stopped", description: "Analyzing your pronunciation..." });
            // Simulate API call and result
            setTimeout(() => {
                toast({ title: "Good job!", description: "Pronunciation score: 85%" });
            }, 2000);
        }
    };

    return (
        <div className="flex flex-col items-center gap-4 text-center">
            <p className="text-lg text-muted-foreground">Practice your pronunciation:</p>
            <p className="text-2xl font-semibold font-headline">"{referenceText}"</p>
            <Button
                size="icon"
                className={cn("h-20 w-20 rounded-full", isRecording && "bg-red-500 hover:bg-red-600")}
                onClick={handleRecord}
            >
                <Mic className="h-10 w-10" />
            </Button>
            <p className="text-sm text-muted-foreground">{isRecording ? "Tap to stop recording" : "Tap to start recording"}</p>
        </div>
    )
}


export default function LessonPage() {
  const params = useParams();
  const lessonId = params.lessonId as string;
  const lesson = mockMicroLessons.find((l) => l.id === lessonId);

  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [hasRetried, setHasRetried] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);

  if (!lesson) {
    notFound();
  }

  const chunk = lesson.chunks[currentChunkIndex];
  const progress = ((currentChunkIndex + 1) / lesson.chunks.length) * 100;
  const isLastChunk = currentChunkIndex === lesson.chunks.length - 1;

  const handleNext = () => {
    setSelectedOption(null);
    setIsCorrect(null);
    setHasRetried(false);

    if (isLastChunk) {
        setLessonCompleted(true);
        // Simulate updating user stats
        const mcqChunks = lesson.chunks.filter(c => c.type === 'mcq').length;
        const finalScore = mcqChunks > 0 ? (score / mcqChunks) * 100 : 100;
        
        console.log("Lesson Complete!");
        console.log(`Final Score: ${finalScore.toFixed(0)}%`);

        // Update XP
        const xpGained = 10 + (score * 2);
        mockUser.xp += xpGained;
        console.log(`XP Gained: ${xpGained}. New Total XP: ${mockUser.xp}`);

        // Update Streak
        const today = new Date();
        const lastCompletion = mockUser.lastCompletionAt ? new Date(mockUser.lastCompletionAt) : null;
        if (lastCompletion) {
            const yesterday = new Date();
            yesterday.setDate(today.getDate() - 1);
            if (lastCompletion.toDateString() === yesterday.toDateString()) {
                mockUser.streak += 1;
                console.log(`Streak extended to ${mockUser.streak} days!`);
            } else if (lastCompletion.toDateString() !== today.toDateString()) {
                mockUser.streak = 1;
                console.log("Streak reset to 1 day.");
            }
        } else {
            mockUser.streak = 1;
        }
        mockUser.lastCompletionAt = today;

    } else {
      setCurrentChunkIndex(currentChunkIndex + 1);
    }
  };
  
  const handleRetry = () => {
    setSelectedOption(null);
    setIsCorrect(null);
    setHasRetried(true);
  }

  const handleOptionSelect = (option: string) => {
    if (selectedOption) return; // Prevent changing answer

    setSelectedOption(option);
    const correct = option === chunk.answer;
    setIsCorrect(correct);
    if (correct && !hasRetried) {
      setScore(score + 1);
    }
  };
  
  const canRetry = isCorrect === false && !hasRetried;

  if (lessonCompleted) {
     const mcqCount = lesson.chunks.filter(c => c.type === 'mcq').length;
     const finalScore = mcqCount > 0 ? (score / mcqCount * 100).toFixed(0) : 100;
     return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Lesson Complete!</CardTitle>
                    <CardDescription>You earned {10 + (score * 2)} XP.</CardDescription>
                </CardHeader>
                <CardContent>
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <p className="text-lg">You have completed the "{lesson.title}" lesson.</p>
                    <p className="text-muted-foreground mt-2">
                        You scored {score} out of {mcqCount} MCQs correct ({finalScore}%).
                    </p>
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full">
                        <Link href="/dashboard/learn">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Lessons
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
          <Link href="/dashboard/learn" className="text-sm text-muted-foreground hover:text-primary flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to lessons
          </Link>
          <h1 className="text-3xl font-bold font-headline mt-2">{lesson.title}</h1>
          <Progress value={progress} className="mt-2" />
        </div>

        <Card>
          <CardHeader>
            <CardDescription>
              {`Step ${currentChunkIndex + 1} of ${lesson.chunks.length}`}
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[250px] flex items-center justify-center">
            {chunk.type === 'text' && <p className="text-lg leading-relaxed">{chunk.content}</p>}
            
            {chunk.type === 'pronunciation' && chunk.referenceText && <PronunciationChunk referenceText={chunk.referenceText} />}

            {chunk.type === 'mcq' && (
              <div className="w-full">
                <p className="text-lg mb-4">{chunk.content}</p>
                <div className="grid grid-cols-1 gap-2">
                  {chunk.options?.map((option, index) => {
                    const isSelected = selectedOption === option;
                    const showCorrect = isCorrect !== null && option === chunk.answer;
                    const showIncorrect = isSelected && isCorrect === false;

                    return (
                      <Button
                        key={index}
                        variant="outline"
                        size="lg"
                        className={cn(
                          'justify-start h-auto py-3 text-left',
                          showCorrect && 'border-green-500 bg-green-100 text-green-800 hover:bg-green-200',
                          showIncorrect && 'border-red-500 bg-red-100 text-red-800 hover:bg-red-200'
                        )}
                        onClick={() => handleOptionSelect(option)}
                        disabled={selectedOption !== null}
                      >
                         <span className="flex-grow">{option}</span>
                         {showCorrect && <CheckCircle className="h-5 w-5 ml-2" />}
                         {showIncorrect && <XCircle className="h-5 w-5 ml-2" />}
                      </Button>
                    );
                  })}
                </div>
                { isCorrect === true && chunk.explanation && (
                    <Alert className="mt-4 border-green-500 bg-green-50 text-green-900">
                        <CheckCircle className="h-4 w-4 !text-green-500" />
                        <AlertTitle>Well done!</AlertTitle>
                        <AlertDescription>{chunk.explanation}</AlertDescription>
                    </Alert>
                )}
                { isCorrect === false && chunk.explanation && (
                    <Alert variant="destructive" className="mt-4">
                        <XCircle className="h-4 w-4" />
                        <AlertTitle>Not quite. The correct answer is: {chunk.answer}</AlertTitle>
                        <AlertDescription>{chunk.explanation}</AlertDescription>
                    </Alert>
                )}
              </div>
            )}
          </CardContent>
          <CardFooter className="flex-col sm:flex-row gap-2">
            {canRetry && (
                <Button variant="secondary" onClick={handleRetry} className="w-full sm:w-auto">
                    Retry
                </Button>
            )}
            <Button
              className="w-full sm:flex-1"
              onClick={handleNext}
              disabled={chunk.type === 'mcq' && (selectedOption === null || canRetry)}
            >
              {isLastChunk ? 'Finish Lesson' : 'Next'} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

