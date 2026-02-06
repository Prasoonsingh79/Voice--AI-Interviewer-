import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Settings
            </h1>
            <Card className="bg-card/50 backdrop-blur-sm border-white/5">
                <CardHeader>
                    <CardTitle>Profile Settings</CardTitle>
                    <CardDescription>Manage your account details and preferences.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input placeholder="Your Name" />
                    </div>
                    <div className="space-y-2">
                        <Label>Email</Label>
                        <Input placeholder="your@email.com" disabled />
                    </div>
                    <Button className="mt-4">Save Changes</Button>
                </CardContent>
            </Card>
        </div>
    );
}
