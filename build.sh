#!/bin/bash
# Build script for Multi-Timezone Clock Chrome Extension

set -e

echo "🔨 Building Multi-Timezone Clock Extension..."

# Clean dist folder
echo "📁 Cleaning dist folder..."
rm -rf dist
mkdir -p dist

# Copy extension files to dist
echo "📋 Copying files to dist..."
cp manifest.json popup.html popup.css popup.js storage.js timezone-data.js dist/
cp -r icons dist/

# Create ZIP file
echo "📦 Creating ZIP file..."
rm -f multi-timezone-clock.zip
cd dist
zip -r ../multi-timezone-clock.zip . -x "*.DS_Store"
cd ..

# Show results
echo ""
echo "✅ Build complete!"
echo ""
echo "📊 Results:"
echo "  - dist/ folder created with all extension files"
echo "  - multi-timezone-clock.zip created ($(du -h multi-timezone-clock.zip | cut -f1))"
echo ""
echo "📝 Next steps:"
echo "  1. Load unpacked: chrome://extensions/ → Load unpacked → Select 'dist' folder"
echo "  2. Or share: multi-timezone-clock.zip"
echo ""
