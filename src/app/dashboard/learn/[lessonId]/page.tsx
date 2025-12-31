

'use client';

import { useState } from 'react';
import { notFound, useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockMicroLessons, mockUser, mockDailyPaths } from '@/lib/data';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { DailyPath } from '@/lib/types';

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
  const searchParams = useSearchParams();
  const lessonId = params.lessonId as string;
  const pathDate = searchParams.get('path');

  // Find the daily path and the current lesson's index within it
  const dailyPath: DailyPath | undefined = mockDailyPaths.find(p => p.uid === mockUser.uid && p.date === pathDate);
  const pathLessonIndex = dailyPath ? dailyPath.microLessonIds.indexOf(lessonId) : -1;
  const lesson = mockMicroLessons.find((l) => l.id === lessonId);

  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [hasRetried, setHasRetried] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);

  if (!lesson || !dailyPath || pathLessonIndex === -1) {
    notFound();
  }

  const chunk = lesson.chunks[currentChunkIndex];
  const chunkProgress = ((currentChunkIndex + 1) / lesson.chunks.length) * 100;
  const isLastChunk = currentChunkIndex === lesson.chunks.length - 1;
  const isLastLessonInPath = pathLessonIndex === dailyPath.microLessonIds.length - 1;
  const nextLessonId = isLastLessonInPath ? null : dailyPath.microLessonIds[pathLessonIndex + 1];

  const handleNext = () => {
    setSelectedOption(null);
    setIsCorrect(null);
    setHasRetried(false);

    if (isLastChunk) {
        if(isLastLessonInPath) {
            // This would navigate to the quiz screen
            setLessonCompleted(true); // For now, just show a completion message for the whole path
        } else {
            // Navigate to the next lesson in the path
            window.location.href = `/dashboard/learn/${nextLessonId}?path=${pathDate}`;
        }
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
     return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Daily Path Complete!</CardTitle>
                    <CardDescription>You finished all lessons for today.</CardDescription>
                </CardHeader>
                <CardContent>
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <p className="text-lg">Next up: a quick quiz to test your knowledge.</p>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">
                       Start Quiz
                    </Button>
                </CardFooter>
            </Card>
        </div>
     );
  }

  return (
    <div className="flex flex-col items-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-4 space-y-3">
           <div className="space-y-1">
             <div className="flex justify-between text-sm font-medium text-muted-foreground">
                <span>Daily Path Progress</span>
                <span>Lesson {pathLessonIndex + 1} of {dailyPath.microLessonIds.length}</span>
            </div>
            <Progress value={((pathLessonIndex + 1) / dailyPath.microLessonIds.length) * 100} />
           </div>

            <div>
                <Link href="/dashboard/learn" className="text-sm text-muted-foreground hover:text-primary flex items-center">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Daily Path
                </Link>
                <h1 className="text-3xl font-bold font-headline mt-2">{lesson.title}</h1>
                <Progress value={chunkProgress} className="mt-2 h-2" />
            </div>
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
              {isLastChunk ? (isLastLessonInPath ? 'Finish & Start Quiz' : 'Next Lesson') : 'Next Step'} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
