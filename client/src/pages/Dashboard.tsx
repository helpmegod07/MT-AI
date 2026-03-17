import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquare, Settings, BarChart3, Code, Github, LogOut } from 'lucide-react';
import { useAuth } from '@/_core/hooks/useAuth';
import AIChatInterface from '@/components/AIChatInterface';
import CodeEditor from '@/components/CodeEditor';
import RepositoryBrowser from '@/components/RepositoryBrowser';
import GitHubCredentialsManager from '@/components/GitHubCredentialsManager';
import LearningDashboard from '@/components/LearningDashboard';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
              👻
            </div>
            <div>
              <h1 className="font-bold text-lg">MT-AI</h1>
              <p className="text-xs text-slate-500">Learning Assistant</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <NavButton
            icon={<MessageSquare className="w-5 h-5" />}
            label="AI Chat"
            active={activeTab === 'chat'}
            onClick={() => setActiveTab('chat')}
          />
          <NavButton
            icon={<Code className="w-5 h-5" />}
            label="Code Editor"
            active={activeTab === 'editor'}
            onClick={() => setActiveTab('editor')}
          />
          <NavButton
            icon={<Github className="w-5 h-5" />}
            label="Repository"
            active={activeTab === 'repository'}
            onClick={() => setActiveTab('repository')}
          />
          <NavButton
            icon={<BarChart3 className="w-5 h-5" />}
            label="Analytics"
            active={activeTab === 'analytics'}
            onClick={() => setActiveTab('analytics')}
          />
          <NavButton
            icon={<Settings className="w-5 h-5" />}
            label="Settings"
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
          />
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-slate-200 space-y-3">
          <Card className="p-3 bg-slate-50">
            <p className="text-xs text-slate-600 mb-1">Logged in as</p>
            <p className="font-medium text-sm text-slate-900">{user?.name || user?.email || 'User'}</p>
          </Card>
          <Button
            onClick={() => logout()}
            variant="outline"
            size="sm"
            className="w-full"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="h-16 bg-white border-b border-slate-200 flex items-center px-6">
          <h2 className="text-xl font-semibold text-slate-900">
            {activeTab === 'chat' && 'AI Chat Interface'}
            {activeTab === 'editor' && 'Code Editor'}
            {activeTab === 'repository' && 'Repository Browser'}
            {activeTab === 'analytics' && 'Learning Analytics'}
            {activeTab === 'settings' && 'Settings'}
          </h2>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6">
          {activeTab === 'chat' && <AIChatInterface />}
          {activeTab === 'editor' && (
            <CodeEditor
              fileName="example.js"
              language="javascript"
              initialContent="// Start coding here\nconsole.log('Hello, MT-AI!');"
            />
          )}
          {activeTab === 'repository' && <RepositoryBrowser />}
          {activeTab === 'analytics' && <LearningDashboard />}
          {activeTab === 'settings' && <GitHubCredentialsManager />}
        </div>
      </div>
    </div>
  );
}

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

function NavButton({ icon, label, active, onClick }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
        active
          ? 'bg-blue-50 text-blue-600 font-medium'
          : 'text-slate-600 hover:bg-slate-50'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
