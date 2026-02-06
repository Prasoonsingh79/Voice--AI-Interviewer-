import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

export default function BillingPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Billing & Subscription
            </h1>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Free Plan */}
                <Card className="bg-card/50 backdrop-blur-sm border-white/5">
                    <CardHeader>
                        <CardTitle>Free</CardTitle>
                        <CardDescription>Perfect for getting started</CardDescription>
                        <div className="text-3xl font-bold mt-4">$0 <span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2"><Check className="size-4 text-green-500" /> 3 Interviews / month</li>
                            <li className="flex items-center gap-2"><Check className="size-4 text-green-500" /> Basic Feedback</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full" disabled>Current Plan</Button>
                    </CardFooter>
                </Card>

                {/* Pro Plan */}
                <Card className="bg-gradient-to-br from-violet-600/20 to-indigo-600/20 border-violet-500/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-primary">Pro</CardTitle>
                        <CardDescription>For serious job seekers</CardDescription>
                        <div className="text-3xl font-bold mt-4">$29 <span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2"><Check className="size-4 text-primary" /> Unlimited Interviews</li>
                            <li className="flex items-center gap-2"><Check className="size-4 text-primary" /> Detailed AI Analytics</li>
                            <li className="flex items-center gap-2"><Check className="size-4 text-primary" /> Priority Support</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600">Upgrade to Pro</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
