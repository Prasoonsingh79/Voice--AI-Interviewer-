import { auth } from '@/auth';
import connectToDatabase from '@/lib/mongodb';
import Interview from '@/models/Interview';
import { redirect } from 'next/navigation';
import InterviewRoom from '@/components/interview/InterviewRoom';

export default async function InterviewPage({ params }: { params: { interviewId: string } }) {
    const session = await auth();
    if (!session) redirect('/login');

    await connectToDatabase();

    // params is a Promise in Next.js 15+, need to await it or treat it carefully 
    // depending on exact version. Next.js 14 it's just an object usually, 
    // but in newer canary versions it's a promise. 
    // Assuming 14 standard behavior based on package.json (Next 16.1.6 was in package.json! Wait).

    // In Next.js 15/16, params is a Promise.
    // Let's await it to be safe if types allow, or access directly if not.
    // If it's Next 16, we MUST await params.

    const { interviewId } = await params;

    const interview = await Interview.findById(interviewId).lean();

    if (!interview) {
        return <div>Interview not found</div>;
    }

    // Convert _id and dates to string to pass to client component
    const sanitizedInterview = {
        ...interview,
        _id: interview._id.toString(),
        createdAt: interview.createdAt?.toString(),
        updatedAt: interview.updatedAt?.toString(),
        // We need to map questions if they have _id
        questions: interview.questions.map((q: any) => ({
            ...q,
            _id: q._id ? q._id.toString() : undefined
        }))
    };

    return (
        <div className="h-full">
            <InterviewRoom interview={sanitizedInterview} userData={session.user} />
        </div>
    );
}
