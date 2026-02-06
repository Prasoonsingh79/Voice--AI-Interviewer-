import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Sparkles, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="size-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Bot className="size-5 text-primary" />
            </div>
            <span>Velora AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
            <Link href="#about" className="hover:text-foreground transition-colors">About</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Sign In</Button>
            </Link>
            <Link href="/dashboard">
              <Button>Get Started <ArrowRight className="ml-2 size-4" /></Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-24 pb-32 md:pt-32">
          {/* Background Elements */}
          <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 opacity-20 bg-primary rounded-full blur-[100px]"></div>

          <div className="container flex flex-col items-center text-center px-4 md:px-6">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
              <Sparkles className="mr-2 size-3.5" />
              <span>AI-Powered Interview Practice</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-6 max-w-4xl">
              Master Your Next Interview with AI Confidence
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10">
              Practice real-world questions, get instant AI-driven feedback, and improve your communication skills to land your dream job.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="/dashboard">
                <Button size="lg" className="h-12 px-8 text-base">Start Practicing Now</Button>
              </Link>
              <Link href="#demo">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">How it works</Button>
              </Link>
            </div>

            {/* Stats/Social Proof */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">10k+</span>
                <span className="text-sm">Interviews Conducted</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">50+</span>
                <span className="text-sm">Tech Stacks</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">95%</span>
                <span className="text-sm">Success Rate</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">24/7</span>
                <span className="text-sm">Availability</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-white/5 border-y border-white/5">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Everything you need to succeed</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive tools designed to simulate real interview environments and provide actionable feedback.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard
                icon={Bot}
                title="AI Interviewer"
                description="Experience realistic conversations with our adaptive AI that tailors questions to your responses."
              />
              <FeatureCard
                icon={Zap}
                title="Instant Feedback"
                description="Get immediate, detailed analysis of your answers, including technical accuracy and soft skills."
              />
              <FeatureCard
                icon={Sparkles}
                title="Custom Scenarios"
                description="Practice for specific roles, companies, or difficulty levels to target your preparation."
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-background">
        <div className="container px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Bot className="size-6 text-primary" />
            <span>Velora AI</span>
          </div>
          <p className="text-sm text-muted-foreground text-center md:text-right">
            © 2025 Velora AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: any) {
  return (
    <div className="p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/20 transition-colors">
      <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
        <Icon className="size-6 text-primary" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
