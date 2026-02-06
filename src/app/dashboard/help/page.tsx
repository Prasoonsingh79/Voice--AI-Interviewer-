import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function HelpPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Help & Support
            </h1>
            <Card className="bg-card/50 backdrop-blur-sm border-white/5">
                <CardHeader>
                    <CardTitle>Frequently Asked Questions</CardTitle>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible>
                        <AccordionItem value="item-1">
                            <AccordionTrigger>How does the AI interview work?</AccordionTrigger>
                            <AccordionContent>
                                Our advanced AI generates questions based on your role and tech stack. It listens to your voice answers, analyzes them, and provides detailed feedback and scoring.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>Can I upload my own resume?</AccordionTrigger>
                            <AccordionContent>
                                Yes! Use the Resume Upload section to have the AI analyze your CV and generate specific questions tailored to your experience.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger>Is my data secure?</AccordionTrigger>
                            <AccordionContent>
                                Absolutely. We use industry-standard encryption and do not share your personal interview data with third parties.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>
        </div>
    );
}
