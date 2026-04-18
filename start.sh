#!/bin/bash

echo "🚀 Knockr — Starting Full Stack"
echo ""

# Check for .env.local
if [ ! -f .env.local ]; then
  echo "⚠️  .env.local not found. Creating from .env.example..."
  cp .env.example .env.local
  echo "📝 Edit .env.local with your API keys (Clerk, Seedance, etc.)"
  echo ""
fi

# Check Docker
if ! command -v docker &> /dev/null; then
  echo "❌ Docker not found. Install Docker to use Docker Compose."
  echo "   Using local Node.js instead..."
  echo ""
  echo "📌 Prerequisites: PostgreSQL running on localhost:5432, Redis on localhost:6379"
  echo ""
  npm run dev
else
  echo "🐳 Starting with Docker Compose..."
  docker-compose up
fi
