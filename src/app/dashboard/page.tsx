import { auth } from '@/auth';
import connectToDatabase from '@/lib/mongodb';
import Interview from '@/models/Interview';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Mic, FileText, BrainCircuit, ArrowRight, Sparkles, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
    const session = await auth();

    if (!session?.user) {
        redirect('/login');
    }

    const user = session.user;

    // Fetch recent interviews
    await connectToDatabase();
    const interviews = await Interview.find({ userId: user.email })
        .sort({ createdAt: -1 })
        .limit(5);

    const completedCount = await Interview.countDocuments({ userId: user.email, status: 'Completed' });
    const pendingCount = await Interview.countDocuments({ userId: user.email, status: 'Pending' });
    const totalCount = await Interview.countDocuments({ userId: user.email });

    const time = new Date().getHours();
    let greeting = 'Good Morning';
    if (time >= 12 && time < 17) greeting = 'Good Afternoon';
    else if (time >= 17) greeting = 'Good Evening';

    return (
        <div className="space-y-8 p-6">
            {/* Welcome Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-950 via-rose-950 to-slate-950 p-8 shadow-2xl border border-white/10">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-red-500/20 blur-[100px]"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-64 w-64 rounded-full bg-rose-500/20 blur-[100px]"></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <Sparkles className="h-8 w-8 text-rose-400 animate-pulse" />
                        <h1 className="text-4xl font-bold text-white md:text-5xl">
                            {greeting}, {user.name?.split(' ')[0] || 'Interviewer'}!
                        </h1>
                    </div>
                    <p className="mt-2 text-rose-200 text-lg max-w-2xl">
                        Ready to ace your next interview? Start a new AI-driven session and practice with intelligent, skill-based questions.
                    </p>
                    <div className="mt-8 flex gap-4">
                        <Link href="/dashboard/interview/create">
                            <Button size="lg" className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold shadow-xl shadow-red-900/20 border-0 transition-all hover:scale-105">
                                <Plus className="mr-2 h-5 w-5" />
                                Start Mock Interview
                            </Button>
                        </Link>
                        <Link href="/dashboard/interviews">
                            <Button size="lg" variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10 font-semibold backdrop-blur-sm">
                                View All Interviews
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-6 md:grid-cols-3">
                <StatsCard
                    title="Total Interviews"
                    value={totalCount}
                    icon={FileText}
                    color="from-red-400 to-rose-400"
                    iconBg="bg-red-500/10"
                    iconColor="text-red-400"
                />
                <StatsCard
                    title="Completed"
                    value={completedCount}
                    icon={CheckCircle2}
                    color="from-emerald-400 to-green-400"
                    iconBg="bg-emerald-500/10"
                    iconColor="text-emerald-400"
                />
                <StatsCard
                    title="In Progress"
                    value={pendingCount}
                    icon={Clock}
                    color="from-orange-400 to-amber-400"
                    iconBg="bg-orange-500/10"
                    iconColor="text-orange-400"
                />
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="text-2xl font-bold tracking-tight mb-6 flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-purple-500" />
                    Quick Actions
                </h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <QuickActionCard
                        title="New Interview"
                        description="Start a custom mock interview"
                        icon={Plus}
                        href="/dashboard/interview/create"
                        gradient="from-red-900 to-rose-900"
                    />
                    <QuickActionCard
                        title="Phone Screening"
                        description="AI-driven voice screening"
                        icon={Mic}
                        href="#"
                        gradient="from-rose-900 to-pink-900"
                        comingSoon
                    />
                    <QuickActionCard
                        title="Resume Interview"
                        description="Get questions from your resume"
                        icon={FileText}
                        href="/dashboard/resume"
                        gradient="from-orange-900 to-red-900"
                    />
                    <QuickActionCard
                        title="Skill Assessment"
                        description="Test specific technical skills"
                        icon={BrainCircuit}
                        href="/dashboard/assessment"
                        gradient="from-amber-900 to-orange-900"
                    />
                </div>
            </div>

            {/* Recent Interviews */}
            <div>
                <h2 className="text-2xl font-bold tracking-tight mb-6 flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-blue-500" />
                    Recently Created Interviews
                </h2>
                <Card className="shadow-lg border-border/50">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-xl">Interview History</CardTitle>
                            <Link href="/dashboard/interviews">
                                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 hover:bg-primary/10">
                                    View All
                                    <ArrowRight className="ml-2 size-4" />
                                </Button>
                            </Link>
                        </div>
                        <CardDescription>Your latest mock interview sessions</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow className="hover:bg-muted/50">
                                    <TableHead>Title</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Created At</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {interviews.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} className="h-32 text-center">
                                            <div className="flex flex-col items-center justify-center gap-4">
                                                <FileText className="h-12 w-12 text-gray-600" />
                                                <p className="text-muted-foreground">No interviews found. Create your first one!</p>
                                                <Link href="/dashboard/interview/create">
                                                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90">
                                                        <Plus className="mr-2 h-4 w-4" />
                                                        Create Interview
                                                    </Button>
                                                </Link>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    interviews.map((interview: any) => (
                                        <TableRow key={interview._id} className="hover:bg-muted/50 transition-colors">
                                            <TableCell className="font-medium">
                                                <Link
                                                    href={interview.status === 'Completed' ? `/dashboard/interview/${interview._id}/feedback` : `/dashboard/interview/${interview._id}`}
                                                    className="hover:text-primary transition-colors flex items-center gap-2 group"
                                                >
                                                    <FileText className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                                                    {interview.title}
                                                </Link>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className="border-blue-500/30 text-blue-400 bg-blue-500/10">
                                                    {interview.type}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={interview.status === 'Completed' ? 'default' : 'secondary'}
                                                    className={interview.status === 'Completed'
                                                        ? "bg-green-500/20 text-green-400 hover:bg-green-500/30 border-green-500/30"
                                                        : "bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 border-purple-500/30"
                                                    }
                                                >
                                                    {interview.status === 'Completed' && <CheckCircle2 className="mr-1 h-3 w-3" />}
                                                    {interview.status === 'Pending' && <Clock className="mr-1 h-3 w-3" />}
                                                    {interview.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right text-muted-foreground">
                                                {new Date(interview.createdAt).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function StatsCard({ title, value, icon: Icon, color, iconBg, iconColor }: any) {
    return (
        <Card className="hover:shadow-lg transition-all hover:scale-105 border-border/50 shadow-md">
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">{title}</p>
                        <h3 className={`text-4xl font-bold mt-2 bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                            {value}
                        </h3>
                    </div>
                    <div className={`p-4 rounded-2xl ${iconBg}`}>
                        <Icon className={`h-8 w-8 ${iconColor}`} />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function QuickActionCard({ title, description, icon: Icon, href, gradient, comingSoon }: any) {
    return (
        <Link href={href} className={comingSoon ? 'pointer-events-none' : ''}>
            <Card className="relative overflow-hidden hover:shadow-lg transition-all cursor-pointer h-full group border-border/50 hover:border-primary/50 hover:scale-105">
                {comingSoon && (
                    <div className="absolute top-0 right-0 bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 text-xs font-bold px-3 py-1.5 rounded-bl-xl border-l border-b border-yellow-500/30 backdrop-blur-sm">
                        COMING SOON
                    </div>
                )}
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                        {title}
                    </CardTitle>
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} opacity-80 group-hover:opacity-100 transition-opacity shadow-lg`}>
                        <Icon className="h-5 w-5 text-white" />
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground group-hover:text-gray-300 transition-colors">
                        {description}
                    </p>
                </CardContent>
            </Card>
        </Link>
    );
}
