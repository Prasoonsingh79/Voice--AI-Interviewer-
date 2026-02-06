import { auth } from '@/auth';
import connectToDatabase from '@/lib/mongodb';
import Interview from '@/models/Interview';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default async function AllInterviewsPage() {
    const session = await auth();
    const user = session?.user;

    await connectToDatabase();
    // Fetch ALL interviews
    const interviews = await Interview.find({ userId: user?.email })
        .sort({ createdAt: -1 });

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                All Interviews
            </h1>
            <Card className="bg-card/50 backdrop-blur-sm border-white/5">
                <CardHeader>
                    <CardTitle>Interview History</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Score</TableHead>
                                <TableHead className="text-right">Created At</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {interviews.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                                        No interviews found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                interviews.map((interview: any) => (
                                    <TableRow key={interview._id}>
                                        <TableCell className="font-medium">
                                            <Link href={interview.status === 'Completed' ? `/dashboard/interview/${interview._id}/feedback` : `/dashboard/interview/${interview._id}`} className="hover:underline hover:text-primary">
                                                {interview.title}
                                            </Link>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={interview.status === 'Completed' ? 'default' : 'secondary'} className={interview.status === 'Completed' ? "bg-green-500/15 text-green-500 hover:bg-green-500/25 border-green-500/20" : ""}>
                                                {interview.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {interview.status === 'Completed' ? `${interview.score}/10` : '-'}
                                        </TableCell>
                                        <TableCell className="text-right text-muted-foreground">
                                            {new Date(interview.createdAt).toLocaleDateString()}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
