'use client';

import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockLessons } from '@/lib/data';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function LessonPage() {
  const params = useParams();
  const lessonId = params.lessonId as string;
  const lesson = mockLessons.find((l) => l.id === lessonId);

  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  if (!lesson) {
    notFound();
  }

  const chunk = lesson.chunks[currentChunkIndex];
  const progress = ((currentChunkIndex + 1) / lesson.chunks.length) * 100;
  const isLastChunk = currentChunkIndex === lesson.chunks.length - 1;

  const handleNext = () => {
    setSelectedOption(null);
    setIsCorrect(null);
    if (!isLastChunk) {
      setCurrentChunkIndex(currentChunkIndex + 1);
    }
  };

  const handleOptionSelect = (option: string) => {
    if (selectedOption) return; // Prevent changing answer

    setSelectedOption(option);
    const correct = option === chunk.answer;
    setIsCorrect(correct);
    if (correct) {
      setScore(score + 1);
    }
  };

  if (isLastChunk && selectedOption) {
     return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Lesson Complete!</CardTitle>
                    <CardDescription>You did a great job.</CardDescription>
                </CardHeader>
                <CardContent>
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <p className="text-lg">You have completed the "{lesson.title}" lesson.</p>
                    <p className="text-muted-foreground mt-2">
                        You scored {score} out of {lesson.chunks.filter(c => c.type === 'mcq').length}.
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
          <CardContent className="min-h-[200px]">
            {chunk.type === 'text' && <p className="text-lg leading-relaxed">{chunk.content}</p>}

            {chunk.type === 'mcq' && (
              <div>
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
                          'justify-start h-auto py-3',
                          showCorrect && 'bg-green-100 border-green-500 text-green-800 hover:bg-green-200',
                          showIncorrect && 'bg-red-100 border-red-500 text-red-800 hover:bg-red-200'
                        )}
                        onClick={() => handleOptionSelect(option)}
                        disabled={selectedOption !== null}
                      >
                         <span className="flex-grow text-left">{option}</span>
                         {showCorrect && <CheckCircle className="h-5 w-5 ml-2" />}
                         {showIncorrect && <XCircle className="h-5 w-5 ml-2" />}
                      </Button>
                    );
                  })}
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              onClick={handleNext}
              disabled={chunk.type === 'mcq' && selectedOption === null}
            >
              {isLastChunk ? 'Finish Lesson' : 'Next'} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
