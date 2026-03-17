import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, Upload, Save, Play } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

interface CodeEditorProps {
  fileName?: string;
  language?: string;
  initialContent?: string;
  onSave?: (content: string) => void;
  onExecute?: (content: string) => void;
}

export default function CodeEditor({
  fileName = 'untitled.js',
  language = 'javascript',
  initialContent = '',
  onSave,
  onExecute,
}: CodeEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [isSaving, setIsSaving] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [output, setOutput] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setContent(initialContent);
    setHasChanges(false);
  }, [initialContent]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (onSave) {
        await onSave(content);
      }
      setHasChanges(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleExecute = async () => {
    setIsExecuting(true);
    try {
      if (onExecute) {
        await onExecute(content);
      }
    } finally {
      setIsExecuting(false);
    }
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    element.setAttribute('href', `data:text/plain;charset=utf-8,${encodeURIComponent(content)}`);
    element.setAttribute('download', fileName);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setContent(text);
        setHasChanges(true);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Header */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg">{fileName}</h3>
            <p className="text-xs text-slate-500">{language}</p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleSave}
              disabled={!hasChanges || isSaving}
              size="sm"
              variant="outline"
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
            <Button
              onClick={handleExecute}
              disabled={isExecuting}
              size="sm"
              variant="outline"
            >
              <Play className="w-4 h-4 mr-2" />
              {isExecuting ? 'Running...' : 'Execute'}
            </Button>
            <Button onClick={handleDownload} size="sm" variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <label>
              <Button size="sm" variant="outline" asChild>
                <span>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </span>
              </Button>
              <input
                type="file"
                onChange={handleUpload}
                className="hidden"
                accept=".js,.ts,.py,.java,.cpp,.c,.go,.rs,.rb,.php"
              />
            </label>
          </div>
        </div>
      </Card>

      {/* Editor Area */}
      <div className="flex-1 flex gap-4 min-h-0">
        {/* Code Editor */}
        <Card className="flex-1 p-4 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-hidden">
            <Textarea
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                setHasChanges(true);
              }}
              placeholder="Enter your code here..."
              className="font-mono text-sm h-full resize-none border-0 focus:ring-0"
              style={{
                fontFamily: 'Monaco, Menlo, Ubuntu Mono, Consolas, monospace',
              }}
            />
          </div>
        </Card>

        {/* Output Panel */}
        {output && (
          <Card className="flex-1 p-4 overflow-hidden flex flex-col bg-slate-900">
            <h4 className="text-sm font-semibold text-slate-100 mb-2">Output</h4>
            <div className="flex-1 overflow-y-auto">
              <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap break-words">
                {output}
              </pre>
            </div>
          </Card>
        )}
      </div>

      {/* Status Bar */}
      <Card className="p-3 bg-slate-50">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <div>
            {hasChanges && <span className="text-orange-600">● Unsaved changes</span>}
            {!hasChanges && <span className="text-green-600">✓ All changes saved</span>}
          </div>
          <div>
            {content.split('\n').length} lines • {content.length} characters
          </div>
        </div>
      </Card>
    </div>
  );
}
