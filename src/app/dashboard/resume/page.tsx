import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';

export default function ResumePage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Resume Upload
            </h1>
            <Card className="bg-card/50 backdrop-blur-sm border-white/5">
                <CardHeader>
                    <CardTitle>Upload Your CV</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-white/10 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                    <Upload className="size-12 text-muted-foreground mb-4" />
                    <p className="text-lg font-medium">Drag & Drop or Click to Upload</p>
                    <p className="text-sm text-muted-foreground mt-2">PDF, DOCX up to 5MB</p>
                    <Button variant="secondary" className="mt-6">Select File</Button>
                </CardContent>
            </Card>
        </div>
    );
}
