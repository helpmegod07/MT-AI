# MT-AI: AI-Powered Development Learning Assistant

An intelligent coding assistant platform that learns from every interaction, analyzes errors, and continuously improves through reinforcement learning. Inspired by the mt-os Ghost AI architecture.

## 🎯 Overview

MT-AI is a comprehensive web application that enables AI to learn coding by:
- Interacting with users through voice and text chat
- Analyzing code execution results and error patterns
- Improving code generation accuracy over time
- Integrating with GitHub for repository management
- Tracking learning progress through detailed analytics

## ✨ Key Features

### 1. **AI Chat Interface**
- Voice recognition using Web Speech API
- Natural language conversations with Ghost AI
- Emotional state visualization (idle, listening, thinking, talking)
- Message history and conversation context

### 2. **GitHub Integration**
- Secure PAT (Personal Access Token) storage
- Repository browser for mt-os and MT-AI repos
- File viewing and editing capabilities
- Commit and push functionality

### 3. **Code Editor**
- Syntax highlighting for multiple languages
- File upload/download functionality
- Real-time code execution feedback
- Error capture and logging

### 4. **Learning Analytics Dashboard**
- Real-time progress metrics
- Error pattern analysis
- Weekly accuracy tracking
- Learning event timeline
- Success rate visualization

### 5. **Reinforcement Learning Pipeline**
- Error pattern detection and analysis
- Historical data-driven code generation
- Automatic improvement tracking
- Learning milestone notifications

### 6. **Database-Backed Learning System**
- 8 specialized tables for tracking:
  - AI interactions and conversations
  - GitHub credentials (encrypted)
  - Code files and repositories
  - Learning events and milestones
  - Execution results and errors
  - Error patterns and trends
  - Improvement metrics
  - Commit history

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 19 + Tailwind CSS 4 + TypeScript
- **Backend**: Express 4 + tRPC 11 + Node.js
- **Database**: MySQL/TiDB with Drizzle ORM
- **LLM Integration**: Manus built-in API
- **Voice**: Web Speech API
- **Package Manager**: pnpm

### Project Structure
```
MT-AI/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/           # Utilities and helpers
│   └── public/            # Static assets
├── server/                # Express backend
│   ├── routers.ts         # tRPC procedure definitions
│   ├── db.ts              # Database query helpers
│   ├── _core/             # Core infrastructure
│   └── *.test.ts          # Unit tests
├── drizzle/               # Database schema and migrations
├── shared/                # Shared types and constants
└── package.json           # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (recommended 22+)
- pnpm 10+
- MySQL 8.0+ or TiDB
- GitHub PAT (for GitHub integration)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/helpmegod07/MT-AI.git
cd MT-AI
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**
Create a `.env.local` file with:
```env
DATABASE_URL=mysql://user:password@localhost:3306/mt_ai
JWT_SECRET=your_jwt_secret_here
VITE_APP_ID=your_manus_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://manus.im/login
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_forge_api_key
VITE_FRONTEND_FORGE_API_KEY=your_frontend_api_key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
```

4. **Set up database**
```bash
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

5. **Run development server**
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## 📊 Database Schema

### Core Tables
- **users**: User accounts and authentication
- **github_credentials**: Encrypted GitHub PATs
- **ai_interactions**: Chat messages and responses
- **code_files**: Repository files and content
- **learning_events**: Mistakes, improvements, milestones
- **execution_results**: Code execution outcomes
- **error_patterns**: Detected error types and frequencies
- **improvement_metrics**: Learning progress and statistics
- **commit_history**: GitHub commit tracking

## 🧪 Testing

Run the test suite:
```bash
pnpm test
```

Current test coverage:
- ✅ 21 tests passing
- AI chat endpoint tests
- GitHub integration tests
- Learning event logging tests
- Execution result recording tests

## 🔌 API Endpoints

### AI Chat
```
POST /api/trpc/ai.chat
- Input: { message: string, conversationHistory?: Message[] }
- Output: { reply: string, emotion: string }
```

### GitHub Integration
```
POST /api/trpc/github.storeCredentials
- Input: { patToken: string, username?: string }

GET /api/trpc/github.getCredentials
- Output: { hasCredentials: boolean, username?: string }
```

### Learning System
```
POST /api/trpc/learning.logEvent
- Input: { eventType, description, severity, errorDetails?, resolution? }

POST /api/trpc/learning.recordExecution
- Input: { status, output?, errorMessage?, errorType?, executionTime? }
```

## 🎓 How the AI Learns

1. **Interaction**: User asks the AI to generate or fix code
2. **Generation**: AI uses LLM to create code based on conversation context
3. **Execution**: Code is executed and results are captured
4. **Analysis**: Errors and successes are logged to the database
5. **Learning**: AI analyzes error patterns and improves future generations
6. **Feedback**: User receives insights about learning progress

## 🔐 Security

- GitHub PATs are encrypted before storage
- All API calls require authentication
- Database connections use TLS
- Environment variables for sensitive data
- Input validation on all endpoints

## 📈 Performance Metrics

The dashboard tracks:
- Code quality score (0-100%)
- Success rate (% of successful executions)
- Error reduction (% improvement over time)
- Learning speed (accuracy improvement per week)
- Error pattern frequency
- Resolution success rates

## 🛠️ Development

### Build for production
```bash
pnpm build
pnpm start
```

### Type checking
```bash
pnpm check
```

### Format code
```bash
pnpm format
```

## 📝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review test files for usage examples

## 🎯 Roadmap

- [ ] Real-time code execution sandbox
- [ ] GitHub repository sync and auto-commit
- [ ] Advanced ML model fine-tuning
- [ ] Mobile app (React Native)
- [ ] Team collaboration features
- [ ] Custom AI model training
- [ ] Integration with more code platforms

## 👻 About Ghost AI

Ghost is the intelligent AI assistant at the heart of MT-AI, inspired by the mt-os project's sophisticated AI architecture. Ghost learns continuously, analyzes mistakes, and improves its coding abilities over time.

---

**Built with ❤️ for developers who want to learn with AI**
