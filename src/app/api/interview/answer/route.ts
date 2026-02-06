import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import connectToDatabase from '@/lib/mongodb';
import Question from '@/models/Question';
// import { generateCheckAnswer } from '@/lib/gemini'; // Optional: Get immediate feedback

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { questionId, userAnswer } = await req.json();

        if (!questionId || !userAnswer) {
            return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
        }

        await connectToDatabase();

        // Mock AI feedback for now to speed up. In prod, call AI here.
        const feedback = {
            score: Math.floor(Math.random() * 5) + 6, // 6-10 score
            feedbackText: "Good attempt. You covered the basics, but could elaborate more on edge cases."
        };

        const question = await Question.findByIdAndUpdate(questionId, {
            userAnswer,
            aiFeedback: feedback.feedbackText,
            score: feedback.score
        }, { new: true });

        return NextResponse.json({ message: 'Answer saved', feedback });

    } catch (error) {
        console.error('Save Answer Error:', error);
        return NextResponse.json({ message: 'Error saving answer' }, { status: 500 });
    }
}
