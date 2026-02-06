import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SchedulePage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Schedule Interview
            </h1>
            <Card className="bg-card/50 backdrop-blur-sm border-white/5">
                <CardHeader>
                    <CardTitle>Schedule a Future Session</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Detailed scheduling functionality is coming soon. For now, you can start an instant interview from the dashboard.</p>
                </CardContent>
            </Card>
        </div>
    );
}
