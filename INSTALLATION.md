# MT-AI Installation Guide

Complete step-by-step guide to install and run MT-AI locally or in production.

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Local Development Setup](#local-development-setup)
3. [Production Deployment](#production-deployment)
4. [Docker Setup](#docker-setup)
5. [Troubleshooting](#troubleshooting)

## System Requirements

### Minimum Requirements
- **OS**: Linux, macOS, or Windows (WSL2)
- **Node.js**: 18.0.0 or higher (recommended: 22.x)
- **pnpm**: 10.0.0 or higher
- **Database**: MySQL 8.0+ or TiDB 5.0+
- **RAM**: 2GB minimum (4GB recommended)
- **Disk Space**: 2GB for dependencies + database

### Optional
- **Docker**: For containerized deployment
- **GitHub Account**: For repository integration
- **Manus Account**: For LLM and authentication services

## Local Development Setup

### Step 1: Clone the Repository
```bash
git clone https://github.com/helpmegod07/MT-AI.git
cd MT-AI
```

### Step 2: Install Dependencies
```bash
pnpm install
```

This will install all required packages including:
- React 19 and UI components
- Express and tRPC
- Drizzle ORM
- Testing frameworks

### Step 3: Set Up Environment Variables

Create `.env.local` in the project root:

```env
# Database Configuration
DATABASE_URL=mysql://root:password@localhost:3306/mt_ai

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars

# Manus OAuth (Get from Manus dashboard)
VITE_APP_ID=your_manus_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://manus.im/login

# Manus Built-in APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_forge_api_key
VITE_FRONTEND_FORGE_API_KEY=your_frontend_api_key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im

# Optional: Owner Information
OWNER_NAME=Your Name
OWNER_OPEN_ID=your_manus_open_id
```

### Step 4: Set Up Database

#### Option A: Local MySQL
```bash
# Install MySQL (macOS with Homebrew)
brew install mysql
brew services start mysql

# Create database
mysql -u root -p
CREATE DATABASE mt_ai CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

#### Option B: Docker MySQL
```bash
docker run -d \
  --name mt-ai-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=mt_ai \
  -p 3306:3306 \
  mysql:8.0
```

#### Option C: TiDB Cloud
1. Create a TiDB cluster at https://tidbcloud.com
2. Copy the connection string to `DATABASE_URL`

### Step 5: Run Database Migrations
```bash
# Generate migration files
pnpm drizzle-kit generate

# Apply migrations to database
pnpm drizzle-kit migrate
```

### Step 6: Start Development Server
```bash
pnpm dev
```

The application will start at `http://localhost:3000`

### Step 7: Access the Application
1. Open browser to `http://localhost:3000`
2. Click "Login" to authenticate with Manus OAuth
3. Navigate to the dashboard

## Production Deployment

### Build for Production
```bash
# Build frontend and backend
pnpm build

# Start production server
pnpm start
```

### Environment Variables for Production
```env
NODE_ENV=production
DATABASE_URL=mysql://user:pass@prod-db.example.com:3306/mt_ai
JWT_SECRET=very_long_random_secret_key_for_production
# ... other variables as above
```

### Deployment Options

#### Option 1: Manus Platform (Recommended)
1. Push code to GitHub
2. Connect to Manus
3. Click "Publish" button
4. Configure custom domain (optional)

#### Option 2: Heroku
```bash
# Create Heroku app
heroku create mt-ai

# Set environment variables
heroku config:set DATABASE_URL=mysql://...
heroku config:set JWT_SECRET=...

# Deploy
git push heroku main
```

#### Option 3: Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway up
```

#### Option 4: Self-Hosted (VPS/Dedicated Server)
```bash
# SSH into server
ssh user@your-server.com

# Clone and setup
git clone https://github.com/helpmegod07/MT-AI.git
cd MT-AI
pnpm install

# Setup systemd service
sudo nano /etc/systemd/system/mt-ai.service
```

Create `/etc/systemd/system/mt-ai.service`:
```ini
[Unit]
Description=MT-AI Service
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/home/user/MT-AI
Environment="NODE_ENV=production"
EnvironmentFile=/home/user/MT-AI/.env.production
ExecStart=/usr/local/bin/node /home/user/MT-AI/dist/index.js
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Then:
```bash
sudo systemctl daemon-reload
sudo systemctl enable mt-ai
sudo systemctl start mt-ai
```

## Docker Setup

### Build Docker Image
```bash
docker build -t mt-ai:latest .
```

### Run with Docker Compose
Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: password
      MYSQL_DATABASE: mt_ai
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: mysql://root:password@mysql:3306/mt_ai
      JWT_SECRET: your_secret_here
      NODE_ENV: production
    depends_on:
      - mysql

volumes:
  mysql_data:
```

Run:
```bash
docker-compose up -d
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Database Connection Error
```bash
# Test connection
mysql -h localhost -u root -p -e "SELECT 1"

# Check DATABASE_URL format
# Should be: mysql://user:password@host:port/database
```

### Dependencies Not Installing
```bash
# Clear pnpm cache
pnpm store prune

# Reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Migration Errors
```bash
# Check migration status
pnpm drizzle-kit status

# Manually run SQL
mysql -u root -p mt_ai < drizzle/0001_*.sql
```

### Build Failures
```bash
# Check TypeScript errors
pnpm check

# Clear build cache
rm -rf dist

# Rebuild
pnpm build
```

### OAuth Login Not Working
1. Verify `VITE_APP_ID` is correct
2. Check `OAUTH_SERVER_URL` is accessible
3. Ensure redirect URL is registered in Manus dashboard

## Verification Checklist

After installation, verify:

- [ ] Node.js version: `node --version` (should be 18+)
- [ ] pnpm installed: `pnpm --version`
- [ ] Dependencies installed: `pnpm list | head -20`
- [ ] Database connected: Check logs for "Database connected"
- [ ] Server running: `curl http://localhost:3000`
- [ ] Frontend loads: Open `http://localhost:3000` in browser
- [ ] Tests pass: `pnpm test`

## Next Steps

1. **Configure GitHub Integration**
   - Create GitHub PAT at https://github.com/settings/tokens
   - Add to MT-AI settings page

2. **Customize Settings**
   - Update app title and logo
   - Configure notification preferences
   - Set up learning thresholds

3. **Deploy to Production**
   - Choose deployment platform
   - Set up custom domain
   - Configure SSL/TLS

4. **Monitor Performance**
   - Check dashboard analytics
   - Review error logs
   - Monitor database performance

## Support

For issues:
1. Check logs: `pnpm dev` shows detailed output
2. Review error messages in browser console
3. Check database connection
4. Verify environment variables
5. Open GitHub issue with error details

---

**Happy coding with MT-AI! 🚀**
