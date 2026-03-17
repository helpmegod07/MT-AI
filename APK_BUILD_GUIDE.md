# MT-AI Android APK Build Guide

Complete step-by-step guide to build and install the MT-AI app on your Android phone.

## Prerequisites

### Option A: Build on Windows/Mac/Linux (Recommended)
- **Java Development Kit (JDK)**: 11 or higher
- **Android SDK**: API level 31+ (Android 12+)
- **Gradle**: 7.0+ (usually comes with Android SDK)
- **Git**: For cloning the repository
- **Node.js & pnpm**: For web build (already done)

### Option B: Build on Android (Termux)
- **Termux**: Terminal emulator app
- **Java JDK**: `pkg install openjdk-17`
- **Android SDK**: Via Termux
- **Gradle**: Via Termux

## Quick Start (Windows/Mac/Linux)

### Step 1: Install Android SDK & Tools

**Windows:**
1. Download Android Studio from https://developer.android.com/studio
2. Run the installer
3. During setup, install:
   - Android SDK
   - Android SDK Platform 31+
   - Android Emulator
   - Android SDK Build-Tools

**Mac:**
```bash
# Using Homebrew
brew install --cask android-studio
```

**Linux:**
```bash
# Download from Android Studio website or use package manager
# Ubuntu/Debian:
sudo apt-get install android-studio
```

### Step 2: Set Up Environment Variables

**Windows (PowerShell):**
```powershell
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Users\YourUsername\AppData\Local\Android\Sdk", "User")
[Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Java\jdk-11.0.x", "User")
```

**Mac/Linux:**
```bash
# Add to ~/.bashrc or ~/.zshrc
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
export JAVA_HOME=/usr/libexec/java_home -v 11
```

Then reload:
```bash
source ~/.bashrc  # or ~/.zshrc
```

### Step 3: Clone and Build

```bash
# Clone the repository
git clone https://github.com/helpmegod07/MT-AI.git
cd MT-AI

# Install dependencies
pnpm install

# Build web assets
pnpm build

# Build the APK
cd android
./gradlew assembleRelease
```

### Step 4: Find Your APK

The APK will be located at:
```
android/app/build/outputs/apk/release/app-release.apk
```

### Step 5: Install on Phone

**Option A: USB Cable**
1. Connect your phone to computer via USB
2. Enable USB Debugging on phone:
   - Settings → About Phone → Tap Build Number 7 times
   - Settings → Developer Options → Enable USB Debugging
3. Run:
```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

**Option B: Direct Download**
1. Transfer the APK file to your phone
2. Open file manager on phone
3. Tap the APK file to install
4. Allow installation from unknown sources if prompted

## Build on Android (Termux)

### Step 1: Install Required Tools

```bash
# Update packages
pkg update && pkg upgrade

# Install Java
pkg install openjdk-17

# Install Node.js
pkg install nodejs

# Install pnpm
npm install -g pnpm

# Install git
pkg install git
```

### Step 2: Clone and Setup

```bash
# Clone repository
git clone https://github.com/helpmegod07/MT-AI.git
cd MT-AI

# Install dependencies
pnpm install

# Build web
pnpm build
```

### Step 3: Install Android SDK in Termux

```bash
# Install Android SDK command-line tools
pkg install android-tools

# Set up SDK
export ANDROID_SDK_ROOT=$HOME/android-sdk
mkdir -p $ANDROID_SDK_ROOT
cd $ANDROID_SDK_ROOT

# Download SDK tools (this is complex in Termux)
# Alternative: Use gradle wrapper which downloads SDK automatically
```

### Step 4: Build APK

```bash
cd ~/MT-AI/android
chmod +x gradlew
./gradlew assembleRelease
```

## Troubleshooting

### Error: "ANDROID_HOME not set"
```bash
# Set ANDROID_HOME
export ANDROID_HOME=/path/to/android/sdk
```

### Error: "Java not found"
```bash
# Install Java
# Windows: Download from oracle.com
# Mac: brew install openjdk@11
# Linux: sudo apt-get install openjdk-11-jdk
```

### Error: "Gradle build failed"
```bash
# Clean and rebuild
cd android
./gradlew clean
./gradlew assembleRelease
```

### APK Installation Fails
1. Check Android version (must be 7.0+)
2. Enable "Unknown Sources" in Settings
3. Try installing via ADB:
```bash
adb install -r app-release.apk
```

### Build Takes Too Long
- First build takes 5-10 minutes (downloads dependencies)
- Subsequent builds are faster
- Ensure you have 2GB+ free disk space

## Signing the APK (Optional)

For production releases, sign your APK:

```bash
# Create keystore (one time)
keytool -genkey -v -keystore my-release-key.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias

# Sign APK
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore my-release-key.keystore app-release-unsigned.apk my-key-alias

# Verify signature
jarsigner -verify -verbose -certs app-release-unsigned.apk
```

## What's Included in the APK

✅ Full MT-AI web application
✅ AI Chat interface with voice recognition
✅ GitHub integration
✅ Code editor
✅ Analytics dashboard
✅ All dependencies bundled

## After Installation

1. **First Launch**: App will load the web interface
2. **Login**: Use your Manus OAuth credentials
3. **Configure**: Add GitHub PAT in Settings
4. **Start Using**: Chat with Ghost AI!

## Performance Tips

- **Offline Mode**: Web app works offline (limited features)
- **Storage**: App uses ~200MB disk space
- **RAM**: Requires 2GB+ RAM for smooth operation
- **Network**: Best with WiFi or 4G connection

## Updating the App

To update to the latest version:

```bash
# Pull latest code
git pull origin main

# Rebuild
pnpm build
cd android
./gradlew assembleRelease

# Install new APK
adb install -r app-release.apk
```

## Support & Issues

If you encounter issues:

1. Check the logs:
```bash
adb logcat | grep MT-AI
```

2. Check Gradle output for specific errors

3. Open an issue on GitHub with:
   - Android version
   - Device model
   - Error message
   - Build command output

## Next Steps

1. ✅ Follow the build steps above
2. ✅ Install APK on your phone
3. ✅ Launch MT-AI app
4. ✅ Login with Manus OAuth
5. ✅ Start chatting with Ghost AI!

---

**Estimated build time**: 10-15 minutes (first time), 2-5 minutes (subsequent builds)

**Questions?** Check the troubleshooting section or open a GitHub issue.

Happy building! 🚀📱
