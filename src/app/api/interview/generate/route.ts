import { NextRequest, NextResponse } from 'next/server';
import { generateInterviewQuestions } from '@/lib/gemini';
import { auth } from '@/auth';
import connectToDatabase from '@/lib/mongodb';
import Interview from '@/models/Interview';

export async function POST(req: NextRequest) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { jobPosition, jobDescription, duration, interviewType, skills } = await req.json();

        if (!jobPosition || !jobDescription || !duration || !interviewType) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        console.log('🎯 Generating questions for:', jobPosition);
        console.log('📝 Skills provided:', skills ? skills.length : 'None - will extract from description');

        // Generate Questions - AI will extract skills from description if not provided
        const questions = await generateInterviewQuestions(
            interviewType,
            jobPosition,
            jobDescription,
            duration,
            skills || [] // Pass empty array if no skills provided
        );

        // Save to DB
        await connectToDatabase();

        const interview = await Interview.create({
            userId: session.user.email,
            title: `${jobPosition} - ${interviewType} Interview`,
            type: interviewType,
            jobPosition,
            jobDescription,
            difficulty: 'Auto-detected from job description',
            questions: questions.map((q: any) => ({
                question: q.questionText,
                answer: q.modelAnswer,
                userAnswer: '',
                score: 0,
                feedback: ''
            })),
            status: 'Pending',
            createdAt: new Date(),
        });

        console.log('✅ Interview created with', questions.length, 'questions');

        return NextResponse.json({ interviewId: interview._id });

    } catch (error) {
        console.error('Error generating interview:', error);
        return NextResponse.json(
            { error: 'Failed to generate interview' },
            { status: 500 }
        );
    }
}
