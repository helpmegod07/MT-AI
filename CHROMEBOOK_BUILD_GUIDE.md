# Build MT-AI APK on Chromebook Using GitHub Codespaces

Complete guide to build your Android APK directly from your Chromebook using GitHub Codespaces (free!).

## What is GitHub Codespaces?

GitHub Codespaces is a cloud-based development environment that runs in your browser. You can:
- Code online without installing anything
- Run build scripts in the cloud
- Download the APK to your Chromebook
- No local installation needed!

## Step-by-Step Guide

### Step 1: Open GitHub Codespaces

1. Go to your MT-AI repository: https://github.com/helpmegod07/MT-AI
2. Click the green **"Code"** button
3. Click the **"Codespaces"** tab
4. Click **"Create codespace on main"**

Wait 1-2 minutes for the environment to load...

### Step 2: Open the Terminal

Once Codespaces loads:
1. Press **Ctrl + `** (backtick) to open the terminal
2. Or click **Terminal** menu → **New Terminal**

You should see a terminal prompt like:
```
@username ➜ /workspaces/MT-AI $
```

### Step 3: Build the APK

In the terminal, run:
```bash
./BUILD_APK.sh
```

This script will:
- ✅ Install dependencies
- ✅ Build the web app
- ✅ Build the Android APK
- ✅ Show you where the APK is located

**Wait time**: First build takes 10-15 minutes (downloads dependencies)

### Step 4: Download the APK

Once the build completes, you'll see:
```
📍 APK Location: /workspaces/MT-AI/android/app/build/outputs/apk/release/app-release.apk
```

To download the APK:

1. **Method A: File Explorer (Easiest)**
   - Click the **Explorer** icon (top-left)
   - Navigate to: `android` → `app` → `build` → `outputs` → `apk` → `release`
   - Right-click `app-release.apk`
   - Click **Download**

2. **Method B: Terminal Command**
   ```bash
   # This opens a download link in your browser
   echo "Your APK is ready to download"
   ```

### Step 5: Install on Your Phone

Once you have the APK on your Chromebook:

1. **Transfer to Phone**
   - Email it to yourself
   - Upload to Google Drive
   - Use a USB cable
   - Use Bluetooth file transfer

2. **Install on Phone**
   - Open file manager on your phone
   - Find the APK file
   - Tap it to install
   - If prompted, enable "Unknown Sources" in Settings

## Troubleshooting

### Build Takes Too Long
- First build: 10-15 minutes (normal)
- Subsequent builds: 2-5 minutes
- Check the terminal for progress

### "Permission denied" Error
```bash
# Make the script executable
chmod +x BUILD_APK.sh

# Try again
./BUILD_APK.sh
```

### "Out of storage" Error
- Codespaces has 32GB storage (usually enough)
- Try: `cd android && ./gradlew clean` then rebuild

### APK File Not Found
- Check the terminal output for errors
- Scroll up in terminal to see full build log
- Look for "BUILD FAILED" messages

## What's Included in Your APK

✅ Full MT-AI web application
✅ AI Chat with voice recognition
✅ Ghost AI emotional visualization
✅ GitHub integration
✅ Code editor
✅ Analytics dashboard
✅ All dependencies bundled

## After Installation

1. **Launch MT-AI** on your phone
2. **Login** with your Manus OAuth credentials
3. **Configure** GitHub PAT in Settings (optional)
4. **Start chatting** with Ghost AI!

## Tips & Tricks

### Faster Rebuilds
If you need to rebuild:
```bash
# Clean build (slower, but fresh)
cd android && ./gradlew clean && ./gradlew assembleRelease

# Quick rebuild (faster, if only code changed)
cd android && ./gradlew assembleRelease
```

### Check Build Progress
```bash
# See detailed build output
cd android && ./gradlew assembleRelease --info
```

### Multiple Codespaces
You can create multiple Codespaces for different purposes:
- One for building APK
- One for web development
- One for testing

Just click "Code" → "Codespaces" → "Create new codespace"

## Updating Your APK

When you want to update your app:

1. **Pull latest code**
   ```bash
   git pull origin main
   ```

2. **Rebuild**
   ```bash
   ./BUILD_APK.sh
   ```

3. **Download new APK** and reinstall on phone

## Codespaces Limits (Free Tier)

- **Storage**: 32GB per codespace
- **Hours**: 60 hours/month free
- **Simultaneous**: 1 codespace at a time (free tier)

This is plenty for building your APK!

## Alternative: Use Gitpod

If Codespaces doesn't work, try Gitpod:

1. Visit: https://gitpod.io/#https://github.com/helpmegod07/MT-AI
2. Click "Continue with GitHub"
3. Run: `./BUILD_APK.sh`
4. Download APK same way

## Next Steps

1. ✅ Open GitHub Codespaces
2. ✅ Run `./BUILD_APK.sh`
3. ✅ Download the APK
4. ✅ Install on your phone
5. ✅ Launch MT-AI and start chatting!

---

**That's it!** No installation needed, everything runs in the cloud. 🚀☁️

Questions? Check the troubleshooting section or open an issue on GitHub.
