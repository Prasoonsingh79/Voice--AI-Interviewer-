import { NextRequest, NextResponse } from 'next/server';
import { generateInterviewFeedback } from '@/lib/gemini';
import { auth } from '@/auth';
import connectToDatabase from '@/lib/mongodb';
import Interview from '@/models/Interview';

export async function POST(req: NextRequest) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await req.json();
        const { interviewId, questions: submittedQuestions } = body;

        if (!interviewId) {
            return NextResponse.json({ error: 'Interview ID is required' }, { status: 400 });
        }

        await connectToDatabase();
        const interview = await Interview.findById(interviewId);

        if (!interview) {
            return NextResponse.json({ error: 'Interview not found' }, { status: 404 });
        }

        // Ideally, we might pass the answers here if they were sent in this request,
        // but for now assuming we update answers incrementally or interview already has them (if we implemented that).
        // Since we didn't implement incremental save yet, let's assume this endpoint is where we trigger full analysis 
        // on whatever is in the DB. Wait, we need to save answers first.

        // Let's assume the client might send answers in this call for simplicity if not saved yet, 
        // OR we just analyze the 'questions' array if we updated it step-by-step.
        // My InterviewRoom only moves next, doesn't save yet.
        // So let's allow passing 'answers' array { questionId, userAnswer } here? 
        // OR better: The client sends the full updated questions array or similar.

        // For this iteration: Expect 'questions' array with userAnswers in the body.
        if (submittedQuestions) {
            // Update the interview object with answers
            interview.questions = submittedQuestions;
            await interview.save();
        }

        // Now generate feedback for the USER ANSWERS
        // Generate actual feedback using Gemini
        const feedback = await generateInterviewFeedback(interview.questions);

        // Map detailed feedback back to questions array
        if (feedback.detailedFeedback && Array.isArray(feedback.detailedFeedback)) {
            interview.questions = interview.questions.map((q: any, i: number) => {
                // Try to find matching feedback by index or question text, usually index aligns if arrays are same length
                const detail = feedback.detailedFeedback[i] || {};
                return {
                    ...q,
                    score: detail.score || 0,
                    feedback: detail.feedback || ''
                };
            });
        }

        // Update DB with feedback
        interview.score = feedback.overallScore;
        interview.feedback = feedback;
        interview.status = 'Completed';
        await interview.save();

        return NextResponse.json(feedback);

    } catch (error) {
        console.error('Error generating feedback:', error);
        return NextResponse.json(
            { error: 'Failed to generate feedback' },
            { status: 500 }
        );
    }
}
