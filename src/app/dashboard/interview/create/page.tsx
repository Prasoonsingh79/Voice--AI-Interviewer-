'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, Briefcase, FileText, Clock, Code, Users, Award } from 'lucide-react';

const INTERVIEW_TYPES = [
    { value: 'Technical', label: 'Technical', icon: Code },
    { value: 'Behavioral', label: 'Behavioral', icon: Users },
    { value: 'Experience', label: 'Experience', icon: Award }
];

const DURATIONS = [
    { label: '15 minutes', value: '5' },
    { label: '30 minutes', value: '10' },
    { label: '45 minutes', value: '15' },
    { label: '60 minutes', value: '20' }
];

export default function CreateInterviewPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [jobPosition, setJobPosition] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const [duration, setDuration] = useState('');
    const [interviewType, setInterviewType] = useState('');

    const handleGenerateInterview = async () => {
        if (!jobPosition || !jobDescription || !duration || !interviewType) {
            alert('Please fill in all required fields');
            return;
        }

        setLoading(true);
        try {
            console.log('🚀 Generating interview with:', {
                jobPosition,
                duration,
                interviewType,
                descriptionLength: jobDescription.length
            });

            const res = await fetch('/api/interview/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    jobPosition,
                    jobDescription,
                    duration,
                    interviewType
                })
            });

            console.log('📡 API Response status:', res.status);

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({ error: 'Unknown error' }));
                console.error('❌ API Error:', errorData);
                throw new Error(errorData.error || 'Failed to create interview');
            }

            const data = await res.json();
            console.log('✅ Interview created:', data.interviewId);

            router.push(`/dashboard/interview/${data.interviewId}`);
        } catch (error: any) {
            console.error('❌ Generation Error:', error);
            alert(`Error: ${error.message || 'Failed to generate interview. Please check console for details.'}`);
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-80px)] p-6">
            <Card className="w-full max-w-2xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl border-white/10 shadow-2xl">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-3xl font-bold flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                            <Sparkles className="text-white size-6" />
                        </div>
                        Create Interview Setup
                    </CardTitle>
                    <CardDescription className="text-base">
                        AI will generate questions based on your job description
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Job Position */}
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2 text-sm font-semibold">
                            <Briefcase className="size-4 text-blue-500" />
                            Job Position
                            <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            placeholder="e.g., Full Stack Developer, Data Scientist, Product Manager..."
                            value={jobPosition}
                            onChange={(e) => setJobPosition(e.target.value)}
                            className="bg-background/50 border-white/20 focus:border-blue-500 transition-colors"
                        />
                    </div>

                    {/* Job Description */}
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2 text-sm font-semibold">
                            <FileText className="size-4 text-purple-500" />
                            Job Description
                            <span className="text-red-500">*</span>
                        </Label>
                        <Textarea
                            placeholder="Paste job description with required skills...&#10;&#10;Example:&#10;Looking for Full Stack Developer with:&#10;- React, TypeScript, Node.js&#10;- MongoDB, PostgreSQL&#10;- AWS, Docker, CI/CD&#10;- REST APIs, GraphQL&#10;- Agile methodology"
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            className="bg-background/50 border-white/20 focus:border-purple-500 transition-colors min-h-[200px] resize-y"
                        />
                        <p className="text-xs text-muted-foreground">
                            💡 Include specific technologies and skills for better questions
                        </p>
                    </div>

                    {/* Interview Duration */}
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2 text-sm font-semibold">
                            <Clock className="size-4 text-green-500" />
                            Interview Duration
                            <span className="text-red-500">*</span>
                        </Label>
                        <Select onValueChange={setDuration} value={duration}>
                            <SelectTrigger className="bg-background/50 border-white/20 focus:border-green-500">
                                <SelectValue placeholder="Select interview duration" />
                            </SelectTrigger>
                            <SelectContent>
                                {DURATIONS.map((d) => (
                                    <SelectItem key={d.value} value={d.value}>
                                        {d.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Interview Type */}
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2 text-sm font-semibold">
                            <Sparkles className="size-4 text-pink-500" />
                            Interview Type
                            <span className="text-red-500">*</span>
                        </Label>
                        <div className="grid grid-cols-3 gap-3">
                            {INTERVIEW_TYPES.map((type) => {
                                const Icon = type.icon;
                                const isSelected = interviewType === type.value;
                                return (
                                    <button
                                        key={type.value}
                                        onClick={() => setInterviewType(type.value)}
                                        className={`p-4 rounded-xl border-2 transition-all hover:scale-105 ${isSelected
                                                ? 'border-blue-500 bg-blue-500/20 shadow-lg shadow-blue-500/20'
                                                : 'border-white/10 bg-background/30 hover:border-white/30'
                                            }`}
                                    >
                                        <Icon className={`size-6 mx-auto mb-2 ${isSelected ? 'text-blue-500' : 'text-muted-foreground'}`} />
                                        <p className={`text-sm font-medium ${isSelected ? 'text-blue-500' : 'text-foreground'}`}>
                                            {type.label}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Generate Button */}
                    <Button
                        onClick={handleGenerateInterview}
                        className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:opacity-90 transition-all text-lg py-6 font-bold shadow-lg shadow-purple-500/30"
                        disabled={loading || !jobPosition || !jobDescription || !duration || !interviewType}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Generating Interview Questions...
                            </>
                        ) : (
                            <>
                                <Sparkles className="mr-2 h-5 w-5" />
                                Generate Interview
                            </>
                        )}
                    </Button>

                    {/* Info Box */}
                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                        <p className="text-sm text-blue-200">
                            <strong>💡 How it works:</strong><br />
                            AI will analyze your job description and automatically generate relevant interview questions based on the skills and requirements mentioned.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
