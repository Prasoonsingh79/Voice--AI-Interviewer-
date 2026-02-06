import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AssessmentPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                AI Skill Assessment
            </h1>
            <Card className="bg-card/50 backdrop-blur-sm border-white/5">
                <CardHeader>
                    <CardTitle>Technical Skill Verification</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Take short quizzes to verify your skills and earn badges. Coming soon!</p>
                </CardContent>
            </Card>
        </div>
    );
}
