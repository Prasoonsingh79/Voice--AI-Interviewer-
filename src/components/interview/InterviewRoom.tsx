'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, MicOff, Volume2, Video, VideoOff, Settings, PhoneOff, User, Sparkles, Clock, AlertCircle } from 'lucide-react';
import useSpeechToText from '@/hooks/useSpeechToText';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function InterviewRoom({ interview, userData }: { interview: any, userData?: any }) {
    const questions = interview?.questions || [];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);
    const [answer, setAnswer] = useState('');
    const [userAnswers, setUserAnswers] = useState<{ question: string, userAnswer: string }[]>([]);
    const [loading, setLoading] = useState(false);
    const [timer, setTimer] = useState(0);
    const [isCameraOn, setIsCameraOn] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const router = useRouter();

    const currentQuestion = questions[currentIndex];
    const { isListening, transcript, startListening, stopListening, resetTranscript } = useSpeechToText();

    // Timer logic
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (hasStarted) {
            interval = setInterval(() => {
                setTimer((prev) => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [hasStarted]);

    // Load speech synthesis voices on mount
    useEffect(() => {
        if ('speechSynthesis' in window) {
            // Load voices
            const loadVoices = () => {
                const voices = window.speechSynthesis.getVoices();
                console.log('Voices loaded:', voices.length);
            };

            // Voices might load asynchronously
            loadVoices();
            window.speechSynthesis.onvoiceschanged = loadVoices;

            return () => {
                window.speechSynthesis.onvoiceschanged = null;
            };
        }
    }, []);

    // Format timer
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    // Speech synthesis with error handling and debugging
    const speakQuestion = (text: string) => {
        if (!('speechSynthesis' in window)) {
            console.error('Speech Synthesis not supported in this browser');
            toast.error('Text-to-speech is not supported in your browser');
            return;
        }

        try {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();

            // Wait a bit for cancel to complete
            setTimeout(() => {
                const utterance = new SpeechSynthesisUtterance(text);

                // Get available voices
                const voices = window.speechSynthesis.getVoices();
                console.log('Available voices:', voices.length);

                // Try to find an English voice
                const englishVoice = voices.find(voice =>
                    voice.lang.startsWith('en-') && !voice.name.includes('Google')
                ) || voices.find(voice => voice.lang.startsWith('en-')) || voices[0];

                if (englishVoice) {
                    utterance.voice = englishVoice;
                    console.log('Using voice:', englishVoice.name);
                }

                utterance.rate = 0.9; // Slightly slower for clarity
                utterance.pitch = 1;
                utterance.volume = 1;

                // Event handlers for debugging
                utterance.onstart = () => {
                    console.log('Speech started');
                };

                utterance.onend = () => {
                    console.log('Speech ended');
                };

                utterance.onerror = (event) => {
                    console.error('Speech error:', event.error);
                    toast.error(`Speech error: ${event.error}`);
                };

                console.log('Speaking:', text.substring(0, 50) + '...');
                window.speechSynthesis.speak(utterance);
            }, 100);
        } catch (error) {
            console.error('Error in speakQuestion:', error);
            toast.error('Failed to speak question');
        }
    };

    // Sync transcript to answer
    useEffect(() => {
        if (transcript) {
            setAnswer(prev => prev + (prev && !prev.endsWith(' ') ? ' ' : '') + transcript);
        }
    }, [transcript]);

    const handleStartInterview = () => {
        setHasStarted(true);
        // Delay speaking slightly to allow UI transition
        setTimeout(() => {
            if (currentQuestion) {
                speakQuestion(currentQuestion.questionText || currentQuestion.question);
            }
        }, 1000);
    };

    const handleNext = async () => {
        if (!answer.trim() && !isListening) {
            // Allow skipping if they really want, but maybe warn?
        }

        setLoading(true);
        window.speechSynthesis.cancel();
        stopListening();

        const currentAnswerState = {
            question: currentQuestion.questionText || currentQuestion.question,
            userAnswer: answer
        };

        const updatedAnswers = [...userAnswers, currentAnswerState];
        setUserAnswers(updatedAnswers);

        if (currentIndex < questions.length - 1) {
            // Next question
            setTimeout(() => {
                setCurrentIndex(currentIndex + 1);
                setAnswer('');
                resetTranscript();
                setLoading(false);
                // Speak next question automatically
                const nextQ = questions[currentIndex + 1];
                if (nextQ) {
                    speakQuestion(nextQ.questionText || nextQ.question);
                }
            }, 500);
        } else {
            // Finish
            await submitInterview(updatedAnswers);
        }
    };

    const submitInterview = async (answers: any[]) => {
        try {
            const questionsWithAnswers = questions.map((q: any, index: number) => ({
                ...q,
                userAnswer: answers[index]?.userAnswer || ''
            }));

            const res = await fetch('/api/interview/feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    interviewId: interview._id,
                    questions: questionsWithAnswers
                })
            });

            if (res.ok) {
                toast.success('Interview completed!');
                router.push(`/dashboard/interview/${interview._id}/feedback`);
            } else {
                toast.error('Failed to submit interview');
                setLoading(false);
            }
        } catch (error) {
            console.error(error);
            toast.error('Something went wrong');
            setLoading(false);
        }
    };

    const toggleRecording = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-80px)] p-6 gap-6 bg-transparent">
            {/* Header */}
            <div className="flex items-center justify-between bg-card/50 backdrop-blur-sm p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10 border border-primary/20">
                        <AvatarImage src="/ai-avatar.png" />
                        <AvatarFallback className="bg-primary/10 text-primary">AI</AvatarFallback>
                    </Avatar>
                    <div>
                        <h2 className="font-bold text-lg flex items-center gap-2">
                            AI Interview Session
                            <Badge variant="outline" className="text-xs font-normal border-primary/20 text-primary bg-primary/5">
                                {interview?.jobRole || 'Developer'}
                            </Badge>
                        </h2>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><Sparkles className="size-3" /> {interview?.jobExperience || 'Mid Level'}</span>
                            <span>•</span>
                            <span>Tech Stack: {interview?.jobTechStack || 'General'}</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className={`px-4 py-2 rounded-full font-mono text-sm font-medium border ${hasStarted ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-muted text-muted-foreground border-white/5'}`}>
                        {hasStarted ? (
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                {formatTime(timer)}
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Clock className="size-4" />
                                00:00
                            </div>
                        )}
                    </div>
                    <Button variant="destructive" size="sm" className="gap-2" onClick={() => router.back()}>
                        <PhoneOff className="size-4" />
                        End Call
                    </Button>
                </div>
            </div>

            {/* Main Video Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-h-0">
                {/* AI Recruiter Card */}
                <div className="relative rounded-3xl overflow-hidden border border-indigo-500/20 bg-gradient-to-br from-slate-900 to-slate-950 flex flex-col justify-center items-center shadow-2xl group">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-900/0 to-slate-900/0" />

                    {/* Active Speaker Indicator */}
                    {hasStarted && !isListening && (
                        <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-medium animate-pulse">
                            <Volume2 className="size-3" />
                            Speaking...
                        </div>
                    )}

                    <div className="relative z-10 flex flex-col items-center gap-6 p-8 max-w-md text-center">
                        <div className="relative">
                            <div className={`absolute inset-0 bg-indigo-500/30 blur-2xl rounded-full ${hasStarted && !isListening ? 'animate-pulse' : ''}`} />
                            <div className="h-32 w-32 rounded-full bg-gradient-to-b from-indigo-500 to-indigo-700 flex items-center justify-center border-4 border-indigo-400/20 shadow-xl relative z-10">
                                <Sparkles className="size-16 text-white" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold text-white">AI Recruiter</h3>
                            <p className="text-indigo-200/60 font-medium">
                                {hasStarted ? 'Listening to your answer...' : 'Ready for Interview'}
                            </p>
                        </div>

                        {!hasStarted ? (
                            <Button
                                size="lg"
                                className="bg-white text-indigo-950 hover:bg-indigo-50 font-bold px-8 py-6 rounded-full shadow-lg shadow-indigo-900/20 transition-all hover:scale-105"
                                onClick={handleStartInterview}
                            >
                                Start AI Interview
                            </Button>
                        ) : (
                            <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/5 w-full mt-4">
                                <p className="text-indigo-100 text-sm leading-relaxed">
                                    {currentQuestion?.questionText || currentQuestion?.question}
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                        <div className={`h-2.5 w-2.5 rounded-full ${hasStarted ? 'bg-green-500' : 'bg-amber-500'}`} />
                        <span className="text-xs font-medium text-white/50 uppercase tracking-wider">
                            {hasStarted ? 'Connected' : 'Waiting to start'}
                        </span>
                    </div>
                </div>

                {/* User Card */}
                <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 flex flex-col justify-center items-center shadow-2xl">
                    {!isCameraOn && (
                        <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center z-20">
                            <div className="h-32 w-32 rounded-full bg-zinc-800 flex items-center justify-center">
                                <span className="text-4xl font-bold text-zinc-600">{userData?.name?.[0] || 'U'}</span>
                            </div>
                        </div>
                    )}

                    {/* Placeholder for real webcam feed would go here */}
                    {isCameraOn && (
                        <div className="absolute inset-0 bg-zinc-800/50 flex items-center justify-center">
                            {/* This is just a simulation since we can't easily access webcam in this env */}
                            <div className="h-32 w-32 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg">
                                <span className="text-4xl font-bold text-white">{userData?.name?.[0] || 'Me'}</span>
                            </div>
                            <p className="absolute bottom-1/3 text-zinc-500 text-sm">(Camera Preview Simulation)</p>
                        </div>
                    )}

                    <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black/80 to-transparent z-10" />

                    <div className="absolute bottom-6 left-6 z-20">
                        <h3 className="font-bold text-white text-lg">{userData?.name || 'Candidate'}</h3>
                        <p className="text-white/50 text-sm">You</p>
                    </div>

                    <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
                        <div className={`p-2 rounded-full ${isListening ? 'bg-red-500/20 text-red-500' : 'bg-black/40 text-white/50'} backdrop-blur-md`}>
                            {isListening ? <Mic className="size-4 animate-pulse" /> : <MicOff className="size-4" />}
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls & Answer Area (Only visible when started) */}
            {hasStarted && (
                <div className="flex flex-col gap-4">
                    {/* Text Answer Input (Fallback/Supplement) */}
                    <div className="bg-card/50 backdrop-blur-md border border-white/10 rounded-xl p-4 flex gap-4 items-center">
                        <div className="flex-1">
                            <input
                                type="text"
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/30"
                                placeholder="Type your answer here if you prefer..."
                            />
                        </div>
                        <Button
                            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-6"
                            onClick={handleNext}
                            disabled={loading}
                        >
                            {loading ? 'Submitting...' : currentIndex === questions.length - 1 ? 'Finish Interview' : 'Next Answer'}
                        </Button>
                    </div>
                </div>
            )}

            {/* Bottom Control Bar */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/80 backdrop-blur-xl border border-white/10 p-3 rounded-full shadow-2xl z-50">
                <Button
                    variant="ghost"
                    size="icon"
                    className={`rounded-full h-12 w-12 ${!isMuted ? 'bg-zinc-800 text-white hover:bg-zinc-700' : 'bg-red-500/20 text-red-500 hover:bg-red-500/30'}`}
                    onClick={() => setIsMuted(!isMuted)}
                >
                    {isMuted ? <MicOff className="size-5" /> : <Mic className="size-5" />}
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    className={`rounded-full h-12 w-12 ${isCameraOn ? 'bg-zinc-800 text-white hover:bg-zinc-700' : 'bg-red-500/20 text-red-500 hover:bg-red-500/30'}`}
                    onClick={() => setIsCameraOn(!isCameraOn)}
                >
                    {isCameraOn ? <Video className="size-5" /> : <VideoOff className="size-5" />}
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    className={`rounded-full h-14 w-14 ${isListening ? 'bg-red-500 animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.5)]' : 'bg-indigo-600 hover:bg-indigo-700'} text-white border-4 border-black`}
                    onClick={toggleRecording}
                    disabled={!hasStarted}
                >
                    <Mic className="size-6" />
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full h-12 w-12 bg-zinc-800 text-white hover:bg-zinc-700"
                >
                    <Settings className="size-5" />
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full h-12 w-12 bg-red-600 text-white hover:bg-red-700 ml-2"
                    onClick={() => router.push('/dashboard')}
                >
                    <PhoneOff className="size-5" />
                </Button>
            </div>
        </div>
    );
}
