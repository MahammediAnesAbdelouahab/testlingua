'use client';

import { useState, useRef, useEffect } from 'react';
import { notFound, useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, Mic, Loader2, AlertTriangle, CircleX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockMicroLessons, mockUser, mockDailyPaths } from '@/lib/data';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { DailyPath } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
// NOTE: Real AI analysis is disabled due to model access issues.
// import { analyzePronunciation } from '@/app/actions/pronunciation';

type PronunciationAnalysisOutput = {
  score: number;
  overallFeedback: string;
  transcript: string;
  words: { word: string; isCorrect: boolean }[];
};


function PronunciationChunk({ referenceText, onComplete }: { referenceText: string, onComplete: () => void }) {
    const [isRecording, setIsRecording] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<PronunciationAnalysisOutput | null>(null);
    const [error, setError] = useState<string | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const { toast } = useToast();

    // MOCK ANALYSIS
    const runMockAnalysis = () => {
        setIsProcessing(true);
        setError(null);

        setTimeout(() => {
            const words = referenceText.split(' ');
            const mockScore = 60 + Math.floor(Math.random() * 35); // Score between 60 and 95
            const mockWords = words.map(word => ({
                word,
                isCorrect: Math.random() > 0.2 // 80% chance of being correct
            }));
            const incorrectCount = mockWords.filter(w => !w.isCorrect).length;
            
            let feedback = "Great job! Your pronunciation was clear.";
            if (incorrectCount > 0) {
                feedback = `Good attempt! You had some minor errors. Keep practicing the highlighted words.`;
            }

            setAnalysisResult({
                score: mockScore,
                overallFeedback: feedback,
                transcript: referenceText.toLowerCase(), // Mock transcript
                words: mockWords
            });
            onComplete();
            setIsProcessing(false);
        }, 1500);
    }


    const handleRecordToggle = async () => {
        if (isRecording) {
            mediaRecorderRef.current?.stop();
            setIsRecording(false);
            // This is where real analysis would happen.
            // For now, we run the mock analysis.
            runMockAnalysis();
        } else {
             // Mock recording start
            setIsRecording(true);
            setError(null);
            
            // Simulate recording for 3 seconds then stop
            setTimeout(() => {
                 if(mediaRecorderRef.current?.state === "recording") {
                    mediaRecorderRef.current?.stop();
                    setIsRecording(false);
                    runMockAnalysis();
                }
            }, 3000);
            
            // The code below is for real recording, kept for future use.
            /*
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                mediaRecorderRef.current = new MediaRecorder(stream);
                audioChunksRef.current = [];

                mediaRecorderRef.current.ondataavailable = (event) => {
                    audioChunksRef.current.push(event.data);
                };

                mediaRecorderRef.current.onstop = async () => {
                    const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                    const reader = new FileReader();
                    reader.readAsDataURL(audioBlob);
                    reader.onloadend = async () => {
                        const base64Audio = reader.result as string;
                        try {
                            // const result = await analyzePronunciation(base64Audio, referenceText);
                            // setAnalysisResult(result);
                            onComplete();
                        } catch (e: any) {
                            setError(e.message || 'Failed to analyze pronunciation.');
                            toast({
                                variant: 'destructive',
                                title: 'Analysis Failed',
                                description: e.message || 'Could not get feedback from the AI.',
                            });
                        } finally {
                            setIsProcessing(false);
                        }
                    };
                };

                mediaRecorderRef.current.start();
                setIsRecording(true);

            } catch (err) {
                console.error("Error accessing microphone:", err);
                setError("Could not access microphone. Please check your browser permissions.");
                toast({
                    variant: 'destructive',
                    title: 'Microphone Error',
                    description: 'Could not access microphone. Please ensure permissions are granted.',
                });
            }
            */
        }
    };
    
    const handleRetry = () => {
        setAnalysisResult(null);
        setError(null);
    };

    if (analysisResult && analysisResult.score) {
        const scoreColor = analysisResult.score > 80 ? 'bg-green-500' : analysisResult.score > 60 ? 'bg-yellow-500' : 'bg-red-500';
        return (
            <div className="flex flex-col items-center gap-4 w-full">
                <CardTitle>Your Results</CardTitle>
                <div className='flex items-baseline gap-2'>
                    <p className='text-6xl font-bold'>{analysisResult.score}</p>
                    <p className='text-xl text-muted-foreground'>/ 100</p>
                </div>
                <Progress value={analysisResult.score} className={cn("w-full h-3", scoreColor)} />
                
                <Card className="w-full bg-secondary/50">
                    <CardHeader>
                        <CardTitle className="text-lg">Detailed Feedback</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <p className="font-semibold">Overall:</p>
                            <p className="text-sm text-muted-foreground">{analysisResult.overallFeedback}</p>
                        </div>
                        <div>
                            <p className="font-semibold">You said:</p>
                            <p className="text-sm text-muted-foreground italic">"{analysisResult.transcript}"</p>
                        </div>

                        <div className="flex flex-wrap gap-1">
                            {analysisResult.words?.map((word, index) => (
                                <Badge key={index} variant={word.isCorrect ? 'default' : 'destructive'} className="text-base font-normal">
                                    {word.word}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Button onClick={handleRetry}>Try Again</Button>
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center gap-4 text-center">
            <p className="text-lg text-muted-foreground">Practice your pronunciation:</p>
            <p className="text-2xl font-semibold font-headline">"{referenceText}"</p>
            <Button
                size="icon"
                className={cn("h-20 w-20 rounded-full transition-all duration-300", 
                    isRecording && "bg-red-500 hover:bg-red-600 scale-110",
                    isProcessing && "bg-gray-500"
                )}
                onClick={handleRecordToggle}
                disabled={isProcessing}
            >
                {isProcessing ? <Loader2 className="h-10 w-10 animate-spin" /> : <Mic className="h-10 w-10" />}
            </Button>
            <p className="text-sm text-muted-foreground">
                {isProcessing ? "Analyzing..." : (isRecording ? "Recording... tap to stop" : "Tap to start recording")}
            </p>
            {error && (
                <Alert variant="destructive" className="text-left">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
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
  const [pronunciationChunkCompleted, setPronunciationChunkCompleted] = useState(false);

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
    setPronunciationChunkCompleted(false);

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
  const canContinue = 
    (chunk.type === 'text') ||
    (chunk.type === 'mcq' && isCorrect !== null && !canRetry) ||
    (chunk.type === 'pronunciation' && pronunciationChunkCompleted);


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
              disabled={!canContinue}
            >
              {isLastChunk ? (isLastLessonInPath ? 'Finish & Start Quiz' : 'Next Lesson') : 'Next Step'} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
