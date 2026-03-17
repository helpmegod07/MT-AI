# Quick APK Build Guide (5 Minutes)

## The Easiest Way

### On Windows/Mac/Linux:

1. **Install Android Studio**
   - Download from: https://developer.android.com/studio
   - Run installer and complete setup

2. **Clone MT-AI**
   ```bash
   git clone https://github.com/helpmegod07/MT-AI.git
   cd MT-AI
   ```

3. **Run the build script**
   ```bash
   # On Mac/Linux:
   ./BUILD_APK.sh
   
   # On Windows (PowerShell):
   bash BUILD_APK.sh
   ```

4. **Find your APK**
   - Location: `android/app/build/outputs/apk/release/app-release.apk`
   - Transfer to your phone and install!

## Manual Steps (If Script Doesn't Work)

```bash
# 1. Install dependencies
pnpm install

# 2. Build web
pnpm build

# 3. Build APK
cd android
./gradlew assembleRelease

# 4. APK is ready at:
# android/app/build/outputs/apk/release/app-release.apk
```

## Install on Phone

**Method 1: USB Cable (Fastest)**
```bash
adb install -r android/app/build/outputs/apk/release/app-release.apk
```

**Method 2: Direct File**
1. Copy APK to phone
2. Open file manager
3. Tap APK file
4. Tap "Install"

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "pnpm not found" | `npm install -g pnpm` |
| "Java not found" | Install JDK 11+ from oracle.com |
| "ANDROID_HOME not set" | Install Android Studio (sets it automatically) |
| "Gradle build fails" | Run `cd android && ./gradlew clean` then retry |
| "APK won't install" | Enable "Unknown Sources" in phone Settings |

## What You Get

✅ Full MT-AI app on your phone
✅ Works offline (limited features)
✅ Voice recognition
✅ AI chat with Ghost
✅ Code editor
✅ GitHub integration

## Time Estimates

- First build: 10-15 minutes (downloads dependencies)
- Subsequent builds: 2-5 minutes
- Installation: 1 minute

---

**That's it!** Your MT-AI APK will be ready to install. 🎉📱
