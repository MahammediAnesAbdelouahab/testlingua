'use client';

import { useState, useRef, useEffect } from 'react';
import { notFound, useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, Mic, Loader2, Wand2, Star, Shield, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockUser } from '@/lib/data';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { DailyPath, AnalyzeSpeechAndProvideFeedbackOutput, MicroLesson } from '@/lib/types';
import { analyzePronunciation } from '@/app/actions/pronunciation';
import { getCachedLesson, getCachedPath } from '@/lib/lesson-cache';


function PronunciationChunk({ referenceText, onComplete }: { referenceText: string, onComplete: () => void }) {
    const [isRecording, setIsRecording] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<AnalyzeSpeechAndProvideFeedbackOutput | null>(null);
    const [error, setError] = useState<string | null>(null);
    
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const { toast } = useToast();

    const handleStartRecording = async () => {
        if (isRecording) {
            mediaRecorderRef.current?.stop();
            setIsRecording(false);
            return;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            audioChunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };

            mediaRecorderRef.current.onstop = async () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                handleAnalyze(audioBlob);
                 // Stop all tracks to release the microphone
                stream.getTracks().forEach(track => track.stop());
            };
            
            mediaRecorderRef.current.start();
            setIsRecording(true);
            setError(null);
            setAnalysisResult(null);

        } catch (err) {
            console.error("Error accessing microphone:", err);
            setError("Microphone access was denied. Please enable it in your browser settings.");
            toast({
                variant: 'destructive',
                title: 'Microphone Access Denied',
                description: 'Please enable microphone access to use this feature.',
            });
        }
    };
    
    const handleAnalyze = async (audioBlob: Blob) => {
        setIsAnalyzing(true);
        setError(null);

        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
            const base64Audio = reader.result as string;

            const result = await analyzePronunciation({
                audioDataUri: base64Audio,
                targetSentence: referenceText,
            });

            if (result.success && result.data) {
                setAnalysisResult(result.data);
                if (result.data.score >= 60) { // Assume passing score for pronunciation is 60
                    onComplete(); 
                }
            } else {
                setError(result.error || "Sorry, we couldn't analyze your speech. Please try again.");
                toast({
                    variant: "destructive",
                    title: "Analysis Failed",
                    description: result.error || "Could not get feedback from the AI model."
                });
            }
            setIsAnalyzing(false);
        };
    };

    const renderFeedback = () => {
        if (!analysisResult) return null;
        
        const isPassingScore = analysisResult.score >= 60;
        
        return (
             <Card className="mt-4 w-full">
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Your Pronunciation Feedback</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex items-center justify-between">
                         <p className="font-semibold">Overall Score:</p>
                         <p className={cn("text-2xl font-bold", isPassingScore ? "text-green-600" : "text-red-500")}>{analysisResult.score}/100</p>
                     </div>
                     <div>
                         <p className="font-semibold">Feedback:</p>
                         <p className="text-muted-foreground">{analysisResult.overallFeedback}</p>
                     </div>
                     <div>
                         <p className="font-semibold">What you said:</p>
                         <p className="italic text-muted-foreground">"{analysisResult.transcript}"</p>
                     </div>
                     <div>
                         <p className="font-semibold">Word Analysis:</p>
                         <div className="flex flex-wrap gap-x-2 gap-y-1">
                             {analysisResult.words.map((word, index) => (
                                <span key={index} className={cn("font-medium", word.isCorrect ? "text-green-600" : "text-red-500 line-through")}>
                                    {word.word}
                                </span>
                             ))}
                         </div>
                     </div>
                     {!isPassingScore && (
                        <Alert variant="destructive">
                            <AlertTitle>Needs Improvement</AlertTitle>
                            <AlertDescription>Your score is below 60. Try recording again to improve.</AlertDescription>
                        </Alert>
                     )}
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="flex w-full flex-col items-center gap-4 text-center">
            <p className="text-lg text-muted-foreground">Tap the mic and say:</p>
            <p className="text-2xl font-semibold font-headline">"{referenceText}"</p>
            
            <Button
                size="icon"
                className={cn("rounded-full h-20 w-20 transition-all", isRecording && "bg-red-500 hover:bg-red-600 scale-110")}
                onClick={handleStartRecording}
                disabled={isAnalyzing}
            >
                {isAnalyzing ? <Loader2 className="h-8 w-8 animate-spin" /> : <Mic className="h-8 w-8" />}
                <span className="sr-only">{isRecording ? "Stop Recording" : "Start Recording"}</span>
            </Button>
            
            {error && <Alert variant="destructive" className="mt-4"><Info className="h-4 w-4" /> <AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}

            {renderFeedback()}
        </div>
    )
}


export default function LessonPage() {
  const params = useParams();
  const lessonId = params.lessonId as string;
  
  // Attempt to get lesson and path from cache
  const lesson = getCachedLesson(lessonId);
  const pathLessons = getCachedPath();

  const pathLessonIndex = pathLessons.findIndex(l => l.id === lessonId);
  const dayOffset = lesson?.dayOffset ?? 0;

  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [hasRetried, setHasRetried] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);
  const [pronunciationChunkCompleted, setPronunciationChunkCompleted] = useState(false);
  
  useEffect(() => {
    // Reset state when lesson changes
    setCurrentChunkIndex(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
    setHasRetried(false);
    setLessonCompleted(false);
    setPronunciationChunkCompleted(false);
  }, [lessonId]);

  if (!lesson || pathLessonIndex === -1) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Lesson Not Found</CardTitle>
                    <CardDescription>This lesson might be from a previous session. Please return to the learn page.</CardDescription>
                </CardHeader>
                <CardFooter>
                    <Button className="w-full" asChild>
                        <Link href="/dashboard/learn">Back to Learn</Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
  }

  const chunk = lesson.chunks[currentChunkIndex];
  const chunkProgress = ((currentChunkIndex + 1) / lesson.chunks.length) * 100;
  const isLastChunk = currentChunkIndex === lesson.chunks.length - 1;
  
  const isLastLessonInPath = pathLessonIndex === pathLessons.length - 1;
  const nextLessonId = !isLastLessonInPath ? pathLessons[pathLessonIndex + 1]?.id : null;


  const handleNext = () => {
    setSelectedOption(null);
    setIsCorrect(null);
    setHasRetried(false);
    setPronunciationChunkCompleted(false);

    if (isLastChunk) {
        setLessonCompleted(true);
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
  const canContinue = 
    (chunk.type === 'text') ||
    (chunk.type === 'mcq' && isCorrect !== null && !canRetry) ||
    (chunk.type === 'pronunciation' && pronunciationChunkCompleted);


  if (lessonCompleted) {
     const isQuizTime = isLastLessonInPath;

     return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Lesson Complete!</CardTitle>
                    <CardDescription>{isQuizTime ? "You've finished today's lessons." : "You finished this lesson."}</CardDescription>
                </CardHeader>
                <CardContent>
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <p className="text-lg">Great work! You earned 10 XP.</p>
                </CardContent>
                <CardFooter>
                   {nextLessonId ? (
                         <Button className="w-full" asChild>
                           <Link href={`/dashboard/learn/${nextLessonId}`}>
                                Next Lesson <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    ) : isQuizTime ? (
                        <Button className="w-full" disabled>
                           Start Daily Quiz (Coming Soon)
                        </Button>
                    ) : (
                        <Button className="w-full" asChild>
                           <Link href="/dashboard/learn">Back to Learn</Link>
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
     );
  }

  return (
    <div className="flex flex-col items-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-4 space-y-3">
           {pathLessons.length > 0 && (
            <div className="space-y-1">
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                    <span>Daily Path Progress (Day {dayOffset + 1})</span>
                    <span>Lesson {pathLessonIndex + 1} of {pathLessons.length}</span>
                </div>
                <Progress value={((pathLessonIndex + 1) / pathLessons.length) * 100} />
            </div>
           )}

            <div>
                <Link href="/dashboard/learn" className="text-sm text-muted-foreground hover:text-primary flex items-center">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Daily Path
                </Link>
                <h1 className="text-3xl font-bold font-headline mt-2">{lesson.title}</h1>
                <p className="text-muted-foreground capitalize">{lesson.type} Lesson</p>
                <Progress value={chunkProgress} className="mt-2 h-2" />
            </div>
        </div>


        <Card>
          <CardHeader>
            <CardDescription>
              {`Step ${currentChunkIndex + 1} of ${lesson.chunks.length}`}
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[350px] flex items-center justify-center">
            {chunk.type === 'text' && <p className="text-lg leading-relaxed">{chunk.content}</p>}
            
            {chunk.type === 'pronunciation' && chunk.referenceText && <PronunciationChunk referenceText={chunk.referenceText} onComplete={() => setPronunciationChunkCompleted(true)} />}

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
                          showCorrect && 'border-green-500 bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-200 dark:border-green-700',
                          showIncorrect && 'border-red-500 bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-200 dark:border-red-700'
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
                    <Alert className="mt-4 border-green-500 bg-green-50 text-green-900 dark:bg-green-900/30 dark:text-green-200 dark:border-green-700">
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
              disabled={!canContinue}
            >
              {isLastChunk ? 'Finish Lesson' : 'Next Step'} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
