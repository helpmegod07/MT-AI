import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ChevronRight, ChevronDown, File, Folder, Github, Loader2 } from 'lucide-react';

interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'dir';
  children?: FileNode[];
  size?: number;
  sha?: string;
}

interface RepositoryBrowserProps {
  onFileSelect?: (path: string, content: string) => void;
}

export default function RepositoryBrowser({ onFileSelect }: RepositoryBrowserProps) {
  const [repositories, setRepositories] = useState<string[]>(['mt-os', 'MT-AI']);
  const [selectedRepo, setSelectedRepo] = useState<string>('mt-os');
  const [fileTree, setFileTree] = useState<FileNode[]>([]);
  const [expandedDirs, setExpandedDirs] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadRepository(selectedRepo);
  }, [selectedRepo]);

  const loadRepository = async (repoName: string) => {
    setIsLoading(true);
    try {
      // TODO: Call tRPC endpoint to fetch repository structure
      // const tree = await trpc.github.getRepositoryTree.query({ repo: repoName });
      // setFileTree(tree);

      // Mock data for now
      const mockTree: FileNode[] = [
        {
          name: 'src',
          path: 'src',
          type: 'dir',
          children: [
            { name: 'index.ts', path: 'src/index.ts', type: 'file', size: 1024 },
            { name: 'utils.ts', path: 'src/utils.ts', type: 'file', size: 2048 },
          ],
        },
        {
          name: 'README.md',
          path: 'README.md',
          type: 'file',
          size: 512,
        },
      ];
      setFileTree(mockTree);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDir = (path: string) => {
    const newExpanded = new Set(expandedDirs);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedDirs(newExpanded);
  };

  const handleFileClick = async (node: FileNode) => {
    if (node.type === 'file') {
      try {
        // TODO: Call tRPC endpoint to fetch file content
        // const content = await trpc.github.getFileContent.query({
        //   repo: selectedRepo,
        //   path: node.path,
        // });
        // if (onFileSelect) {
        //   onFileSelect(node.path, content);
        // }
      } catch (error) {
        console.error('Error loading file:', error);
      }
    }
  };

  const renderFileTree = (nodes: FileNode[], level = 0) => {
    return nodes.map((node) => {
      const isExpanded = expandedDirs.has(node.path);
      const isDir = node.type === 'dir';

      return (
        <div key={node.path}>
          <div
            className={`flex items-center gap-2 px-2 py-1 hover:bg-slate-100 cursor-pointer text-sm ml-${level * 4}`}
            style={{ paddingLeft: `${level * 16 + 8}px` }}
          >
            {isDir ? (
              <>
                <button
                  onClick={() => toggleDir(node.path)}
                  className="p-0 hover:bg-slate-200 rounded"
                >
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                <Folder className="w-4 h-4 text-blue-500" />
                <span className="font-medium">{node.name}</span>
              </>
            ) : (
              <>
                <div className="w-4" />
                <File className="w-4 h-4 text-slate-400" />
                <button
                  onClick={() => handleFileClick(node)}
                  className="text-slate-700 hover:text-blue-600 hover:underline flex-1 text-left"
                >
                  {node.name}
                </button>
                {node.size && (
                  <span className="text-xs text-slate-500">
                    {(node.size / 1024).toFixed(1)}KB
                  </span>
                )}
              </>
            )}
          </div>
          {isDir && isExpanded && node.children && renderFileTree(node.children, level + 1)}
        </div>
      );
    });
  };

  const filteredTree = fileTree.filter((node) => {
    if (!searchQuery) return true;
    return node.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Repository Selector */}
      <Card className="p-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-3">
            <Github className="w-5 h-5 text-slate-600" />
            <h3 className="font-semibold">Repository Browser</h3>
          </div>

          <div className="flex gap-2">
            {repositories.map((repo) => (
              <Button
                key={repo}
                onClick={() => setSelectedRepo(repo)}
                variant={selectedRepo === repo ? 'default' : 'outline'}
                size="sm"
              >
                {repo}
              </Button>
            ))}
          </div>

          <Input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="text-sm"
          />
        </div>
      </Card>

      {/* File Tree */}
      <Card className="flex-1 overflow-hidden flex flex-col">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-2">
            {filteredTree.length > 0 ? (
              renderFileTree(filteredTree)
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500">
                <p>No files found</p>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Info */}
      <Card className="p-3 bg-blue-50 border-blue-200">
        <p className="text-xs text-blue-800">
          💡 Click on files to view and edit them. The AI can analyze and modify code to improve its learning.
        </p>
      </Card>
    </div>
  );
}
