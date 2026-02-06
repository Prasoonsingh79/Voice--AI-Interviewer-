import { auth } from '@/auth';
import connectToDatabase from '@/lib/mongodb';
import Interview from '@/models/Interview';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default async function FeedbackPage({ params }: { params: { interviewId: string } }) {
    const session = await auth();
    if (!session) redirect('/login');

    await connectToDatabase();
    const { interviewId } = await params;
    const interview = await Interview.findById(interviewId).lean();

    if (!interview) {
        return <div>Interview not found</div>;
    }

    const { score, feedback, questions } = interview;

    const totalQuestions = questions?.length || 0;
    const correctAnswers = questions?.filter((q: any) => (q.score || 0) >= 5).length || 0;

    return (
        <div className="p-8 max-w-5xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                    Interview Feedback
                </h1>
                <Link href="/dashboard">
                    <Button>Back to Dashboard</Button>
                </Link>
            </div>

            <Card className="bg-card/50 border-white/10 backdrop-blur-xl">
                <CardHeader>
                    <CardTitle>Result Summary</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row items-center justify-around gap-8">
                    <div className="text-center p-8 bg-primary/10 rounded-full aspect-square flex flex-col items-center justify-center border-4 border-primary/20 w-48 h-48 shadow-[0_0_30px_rgba(124,58,237,0.3)]">
                        <div className="text-5xl font-black text-primary">{correctAnswers} / {totalQuestions}</div>
                        <p className="text-sm font-medium text-muted-foreground mt-2">Correct Answers</p>
                    </div>

                    <div className="space-y-4 flex-1">
                        <div className="flex items-center gap-4 p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                            <CheckCircle2 className="size-8 text-green-500" />
                            <div>
                                <h3 className="font-bold text-lg text-green-400">Correct: {correctAnswers}</h3>
                                <p className="text-muted-foreground text-sm">Questions answered satisfactorily.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                            <XCircle className="size-8 text-red-500" />
                            <div>
                                <h3 className="font-bold text-lg text-red-400">Improvement Needed: {totalQuestions - correctAnswers}</h3>
                                <p className="text-muted-foreground text-sm">Questions requiring more study.</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Question by Question Feedback */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold">Detailed Analysis</h2>
                {questions?.map((q: any, index: number) => (
                    <Card key={index} className="bg-card/50 border-white/5 overflow-hidden">
                        <CardHeader className="bg-white/5 pb-2">
                            <CardTitle className="text-base flex items-start justify-between gap-4">
                                <span>Q{index + 1}: {q.question}</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                                    <p className="text-xs text-red-400 font-bold mb-1">Your Answer:</p>
                                    <p className="text-sm text-gray-300">{q.userAnswer || 'No answer provided'}</p>
                                </div>
                                <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                                    <p className="text-xs text-green-400 font-bold mb-1">Expected Answer:</p>
                                    <p className="text-sm text-gray-300">{q.answer}</p>
                                </div>
                            </div>

                            <div className="bg-blue-500/10 p-3 rounded-lg border border-blue-500/20">
                                <p className="text-xs text-blue-400 font-bold mb-1">Review:</p>
                                <p className="text-sm text-gray-300">
                                    {/* Feedback per question if available, else generic */}
                                    {q.feedback || "Answer analysis pending..."}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
