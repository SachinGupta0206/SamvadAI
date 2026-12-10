#!/bin/bash
# Build script for Render deployment

echo "📦 Installing dependencies..."
npm install --prefix server
npm install --prefix client

echo "🔨 Building backend..."
npm run build --prefix server

echo "🎨 Building frontend..."
npm run build --prefix client

echo "📁 Copying frontend to server/public..."
mkdir -p server/public
cp -r client/dist/* server/public/

echo "✅ Build complete!"
