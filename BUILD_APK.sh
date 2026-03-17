#!/bin/bash

# MT-AI APK Build Script
# This script automates the APK build process

set -e

echo "🚀 MT-AI APK Build Script"
echo "=========================="
echo ""

# Check if we're in the right directory
if [ ! -f "capacitor.config.ts" ]; then
    echo "❌ Error: capacitor.config.ts not found"
    echo "Please run this script from the MT-AI root directory"
    exit 1
fi

# Check for required tools
echo "📋 Checking for required tools..."

if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm not found. Install it with: npm install -g pnpm"
    exit 1
fi

if ! command -v java &> /dev/null; then
    echo "❌ Java not found. Please install Java 11 or higher"
    exit 1
fi

if [ -z "$ANDROID_HOME" ]; then
    echo "⚠️  ANDROID_HOME not set. Gradle will attempt to download SDK..."
fi

echo "✅ Tools check complete"
echo ""

# Step 1: Install dependencies
echo "📦 Step 1: Installing dependencies..."
pnpm install
echo "✅ Dependencies installed"
echo ""

# Step 2: Build web assets
echo "🏗️  Step 2: Building web assets..."
pnpm build
echo "✅ Web assets built"
echo ""

# Step 3: Sync Capacitor
echo "🔄 Step 3: Syncing Capacitor..."
npx cap sync android
echo "✅ Capacitor synced"
echo ""

# Step 4: Build APK
echo "📱 Step 4: Building APK (this may take 5-10 minutes)..."
cd android

if [ ! -f "gradlew" ]; then
    echo "❌ gradlew not found. Running: npx cap add android"
    cd ..
    npx cap add android
    cd android
fi

chmod +x gradlew

echo "Building release APK..."
./gradlew assembleRelease

echo "✅ APK build complete!"
echo ""

# Step 5: Show APK location
APK_PATH="app/build/outputs/apk/release/app-release.apk"
if [ -f "$APK_PATH" ]; then
    echo "📍 APK Location: $(pwd)/$APK_PATH"
    echo ""
    echo "✅ Build successful!"
    echo ""
    echo "Next steps:"
    echo "1. Transfer the APK to your phone"
    echo "2. Enable 'Unknown Sources' in Settings"
    echo "3. Tap the APK file to install"
    echo ""
    echo "Or use ADB to install:"
    echo "  adb install -r $APK_PATH"
else
    echo "❌ APK not found. Build may have failed."
    exit 1
fi
