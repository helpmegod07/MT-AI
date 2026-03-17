import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Code2, Brain, Zap, GitBranch, BarChart3, Mic } from "lucide-react";

export default function Home() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return null; // Redirect to dashboard happens in App.tsx
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="border-b border-slate-700 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">👻</div>
            <h1 className="text-2xl font-bold">MT-AI</h1>
          </div>
          <Button onClick={() => window.location.href = getLoginUrl()} className="bg-blue-600 hover:bg-blue-700">
            Login
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="mb-8">
          <h2 className="text-5xl font-bold mb-4">AI-Powered Development Learning</h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Ghost, your intelligent coding assistant, learns from every interaction, analyzes errors, and continuously improves through reinforcement learning.
          </p>
        </div>
        <Button
          onClick={() => window.location.href = getLoginUrl()}
          size="lg"
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          Get Started with MT-AI
        </Button>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-12 text-center">Powerful Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Brain className="w-8 h-8" />}
            title="AI Learning System"
            description="Ghost learns from every interaction, analyzing mistakes and improving code generation accuracy through reinforcement learning."
          />
          <FeatureCard
            icon={<Code2 className="w-8 h-8" />}
            title="Code Editor & Execution"
            description="Write, edit, and execute code with real-time feedback. The AI learns from execution results and error patterns."
          />
          <FeatureCard
            icon={<GitBranch className="w-8 h-8" />}
            title="GitHub Integration"
            description="Securely connect your GitHub PAT to enable the AI to read, analyze, and commit code to repositories."
          />
          <FeatureCard
            icon={<Mic className="w-8 h-8" />}
            title="Voice Commands"
            description="Control the AI with natural voice input. Hands-free development with voice-to-code conversion."
          />
          <FeatureCard
            icon={<BarChart3 className="w-8 h-8" />}
            title="Learning Analytics"
            description="Track AI progress with detailed metrics, error pattern analysis, and improvement trends over time."
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8" />}
            title="Real-time Notifications"
            description="Receive alerts for learning milestones, successful commits, and critical errors."
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-12 text-center">How It Works</h3>
        <div className="space-y-6">
          <StepCard
            number="1"
            title="Connect Your GitHub"
            description="Securely store your GitHub PAT to enable the AI to access and modify repositories."
          />
          <StepCard
            number="2"
            title="Chat with Ghost"
            description="Interact with the AI through text or voice. Ask questions, request code generation, or discuss solutions."
          />
          <StepCard
            number="3"
            title="Execute & Learn"
            description="The AI writes code, executes it, and learns from the results. Errors become learning opportunities."
          />
          <StepCard
            number="4"
            title="Improve Continuously"
            description="Ghost analyzes error patterns, tracks success rates, and improves its code generation over time."
          />
          <StepCard
            number="5"
            title="Commit & Deploy"
            description="When ready, the AI can commit changes to your repository with detailed commit messages."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <Card className="p-12 bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-blue-500/20">
          <h3 className="text-3xl font-bold mb-4">Ready to Learn with Ghost?</h3>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Start your journey with MT-AI and watch your code quality improve every day.
          </p>
          <Button
            onClick={() => window.location.href = getLoginUrl()}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            Login to MT-AI
          </Button>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 mt-20 py-8 text-center text-slate-400">
        <p>© 2026 MT-AI. Powered by Ghost, your intelligent coding assistant.</p>
      </footer>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="p-6 bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-colors">
      <div className="text-blue-400 mb-4">{icon}</div>
      <h4 className="text-lg font-semibold mb-2">{title}</h4>
      <p className="text-slate-400 text-sm">{description}</p>
    </Card>
  );
}

interface StepCardProps {
  number: string;
  title: string;
  description: string;
}

function StepCard({ number, title, description }: StepCardProps) {
  return (
    <div className="flex gap-6 items-start">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center font-bold text-lg">
        {number}
      </div>
      <div>
        <h4 className="text-xl font-semibold mb-2">{title}</h4>
        <p className="text-slate-400">{description}</p>
      </div>
    </div>
  );
}
