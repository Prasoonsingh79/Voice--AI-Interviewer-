'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Volume2, VolumeX } from 'lucide-react';

export default function SpeechTestPage() {
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [isSupported, setIsSupported] = useState(false);
    const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [testText, setTestText] = useState('Hello! This is a test of the speech synthesis system.');
    const [logs, setLogs] = useState<string[]>([]);

    const addLog = (message: string) => {
        setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
    };

    useEffect(() => {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            setIsSupported(true);
            const loadVoices = () => {
                const availableVoices = window.speechSynthesis.getVoices();
                setVoices(availableVoices);
                addLog(`Loaded ${availableVoices.length} voices`);

                // Auto-select first English voice
                const englishVoice = availableVoices.find(v => v.lang.startsWith('en-'));
                if (englishVoice) {
                    setSelectedVoice(englishVoice);
                    addLog(`Auto-selected voice: ${englishVoice.name}`);
                }
            };

            loadVoices();
            window.speechSynthesis.onvoiceschanged = loadVoices;

            return () => {
                window.speechSynthesis.onvoiceschanged = null;
            };
        } else {
            addLog('ERROR: Speech Synthesis not supported in this browser');
        }
    }, []);

    const speak = () => {
        if (!('speechSynthesis' in window)) {
            addLog('ERROR: Speech Synthesis not supported');
            return;
        }

        try {
            window.speechSynthesis.cancel();
            addLog('Cancelled previous speech');

            setTimeout(() => {
                const utterance = new SpeechSynthesisUtterance(testText);

                if (selectedVoice) {
                    utterance.voice = selectedVoice;
                    addLog(`Using voice: ${selectedVoice.name}`);
                }

                utterance.rate = 0.9;
                utterance.pitch = 1;
                utterance.volume = 1;

                utterance.onstart = () => {
                    setIsSpeaking(true);
                    addLog('✅ Speech STARTED');
                };

                utterance.onend = () => {
                    setIsSpeaking(false);
                    addLog('✅ Speech ENDED');
                };

                utterance.onerror = (event) => {
                    setIsSpeaking(false);
                    addLog(`❌ Speech ERROR: ${event.error}`);
                };

                addLog(`Attempting to speak: "${testText.substring(0, 50)}..."`);
                window.speechSynthesis.speak(utterance);
            }, 100);
        } catch (error) {
            addLog(`❌ Exception: ${error}`);
        }
    };

    const stopSpeaking = () => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        addLog('Stopped speaking');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8">
            <div className="max-w-4xl mx-auto space-y-6">
                <Card className="bg-card/50 backdrop-blur-sm border-white/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Volume2 className="size-6" />
                            Speech Synthesis Test
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Browser Support */}
                        <div className="p-4 rounded-lg bg-muted/50">
                            <p className="font-semibold mb-2">Browser Support:</p>
                            <p className={`text-sm ${isSupported ? 'text-green-500' : 'text-red-500'}`}>
                                {isSupported ? '✅ Speech Synthesis is supported' : '❌ Speech Synthesis is NOT supported'}
                            </p>
                        </div>

                        {/* Test Text Input */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Test Text:</label>
                            <textarea
                                value={testText}
                                onChange={(e) => setTestText(e.target.value)}
                                className="w-full p-3 rounded-lg bg-background border border-white/10 min-h-[100px]"
                                placeholder="Enter text to speak..."
                            />
                        </div>

                        {/* Voice Selection */}
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Available Voices ({voices.length}):
                            </label>
                            <select
                                value={selectedVoice?.name || ''}
                                onChange={(e) => {
                                    const voice = voices.find(v => v.name === e.target.value);
                                    setSelectedVoice(voice || null);
                                    addLog(`Selected voice: ${voice?.name}`);
                                }}
                                className="w-full p-3 rounded-lg bg-background border border-white/10"
                            >
                                <option value="">Select a voice...</option>
                                {voices.map((voice) => (
                                    <option key={voice.name} value={voice.name}>
                                        {voice.name} ({voice.lang}) {voice.default ? '(Default)' : ''}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Control Buttons */}
                        <div className="flex gap-4">
                            <Button
                                onClick={speak}
                                disabled={isSpeaking || !testText}
                                className="flex-1"
                                size="lg"
                            >
                                <Volume2 className="size-5 mr-2" />
                                {isSpeaking ? 'Speaking...' : 'Test Speech'}
                            </Button>
                            <Button
                                onClick={stopSpeaking}
                                disabled={!isSpeaking}
                                variant="destructive"
                                size="lg"
                            >
                                <VolumeX className="size-5 mr-2" />
                                Stop
                            </Button>
                        </div>

                        {/* Logs */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="block text-sm font-medium">Debug Logs:</label>
                                <Button
                                    onClick={() => setLogs([])}
                                    variant="ghost"
                                    size="sm"
                                >
                                    Clear
                                </Button>
                            </div>
                            <div className="p-4 rounded-lg bg-black/50 border border-white/10 max-h-[300px] overflow-y-auto font-mono text-xs space-y-1">
                                {logs.length === 0 ? (
                                    <p className="text-muted-foreground">No logs yet...</p>
                                ) : (
                                    logs.map((log, i) => (
                                        <div key={i} className="text-green-400">
                                            {log}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
