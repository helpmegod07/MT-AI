import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { AlertCircle, Check, Eye, EyeOff, Trash2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface GitHubCredential {
  id: number;
  username?: string;
  isEncrypted: boolean;
  createdAt: Date;
}

export default function GitHubCredentialsManager() {
  const [patToken, setPatToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [credentials, setCredentials] = useState<GitHubCredential | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSaveCredentials = async () => {
    if (!patToken.trim()) {
      setMessage({ type: 'error', text: 'Please enter a GitHub PAT' });
      return;
    }

    setIsLoading(true);
    try {
      // TODO: Call tRPC endpoint to save credentials
      // await trpc.github.storeCredentials.mutate({ patToken });
      setMessage({ type: 'success', text: 'GitHub credentials saved successfully' });
      setPatToken('');
      // Fetch updated credentials
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save credentials' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCredentials = async () => {
    if (!credentials) return;
    setIsLoading(true);
    try {
      // TODO: Call tRPC endpoint to delete credentials
      // await trpc.github.deleteCredentials.mutate({ id: credentials.id });
      setMessage({ type: 'success', text: 'GitHub credentials deleted' });
      setCredentials(null);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete credentials' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">GitHub PAT Management</h2>

        {message && (
          <Alert className={message.type === 'error' ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}>
            <AlertCircle className={`h-4 w-4 ${message.type === 'error' ? 'text-red-600' : 'text-green-600'}`} />
            <AlertDescription className={message.type === 'error' ? 'text-red-800' : 'text-green-800'}>
              {message.text}
            </AlertDescription>
          </Alert>
        )}

        {!credentials ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">GitHub Personal Access Token</label>
              <div className="relative">
                <Input
                  type={showToken ? 'text' : 'password'}
                  placeholder="ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  value={patToken}
                  onChange={(e) => setPatToken(e.target.value)}
                  disabled={isLoading}
                  className="pr-10"
                />
                <button
                  onClick={() => setShowToken(!showToken)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                >
                  {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Create a PAT at <a href="https://github.com/settings/tokens" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">github.com/settings/tokens</a> with repo access
              </p>
            </div>

            <Button onClick={handleSaveCredentials} disabled={isLoading || !patToken.trim()} className="w-full">
              {isLoading ? 'Saving...' : 'Save GitHub Credentials'}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Check className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-900">GitHub Connected</span>
              </div>
              {credentials.username && (
                <p className="text-sm text-green-800">Username: <span className="font-mono">{credentials.username}</span></p>
              )}
              <p className="text-xs text-green-700 mt-2">
                Connected on {new Date(credentials.createdAt).toLocaleDateString()}
              </p>
            </div>

            <Button
              onClick={handleDeleteCredentials}
              disabled={isLoading}
              variant="destructive"
              className="w-full"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Remove GitHub Credentials
            </Button>
          </div>
        )}
      </Card>

      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">About GitHub PAT</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Required to access and modify GitHub repositories</li>
          <li>• Enables the AI to read code, create branches, and commit changes</li>
          <li>• Your PAT is encrypted and stored securely</li>
          <li>• You can revoke access anytime from GitHub settings</li>
        </ul>
      </Card>
    </div>
  );
}
