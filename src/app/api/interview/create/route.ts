import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import connectToDatabase from '@/lib/mongodb';
import Interview from '@/models/Interview';
import Question from '@/models/Question';
import { generateInterviewQuestions } from '@/lib/gemini';
import { revalidatePath } from 'next/cache';

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const { type, difficulty, techStack } = await req.json();

        if (!type || !difficulty) {
            return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
        }

        await connectToDatabase();

        // 1. Create Interview Record
        // Note: userId is string in NextAuth default, better to store email or match ID if using Adapter.
        // We'll trust session.user.email or id.
        const interview = await Interview.create({
            userId: session.user.email, // Using email as ID for simplicity or use session.user.id if available
            title: `${type} Interview (${difficulty})`,
            type,
            difficulty,
            techStack,
            status: 'In Progress',
        });

        // 2. Generate Questions
        let skills: string[] = [];
        if (typeof techStack === 'string') {
            skills = techStack.split(',').map(s => s.trim());
        } else if (Array.isArray(techStack)) {
            skills = techStack;
        }

        // Job position approximation
        const jobPosition = skills.length > 0 ? `${skills.join(', ')} Developer` : `${difficulty} Developer`;

        const questionsData = await generateInterviewQuestions(
            type,
            jobPosition,
            '', // No job description
            '5', // Default 5 questions
            skills
        );

        // 3. Save Questions
        const questions = questionsData.map((q: any) => ({
            interviewId: interview._id,
            questionText: q.questionText,
            modelAnswer: q.modelAnswer,
        }));

        await Question.insertMany(questions);

        revalidatePath('/dashboard');

        return NextResponse.json({
            message: 'Interview created',
            interviewId: interview._id
        }, { status: 201 });

    } catch (error) {
        console.error('Create Interview Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
