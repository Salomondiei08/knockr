#!/bin/bash
set -e

echo "⏳ Waiting for PostgreSQL..."
until PGPASSWORD=$POSTGRES_PASSWORD psql -h postgres -U knockr -d knockr_db -c '\q' 2>/dev/null; do
  echo "PostgreSQL is unavailable - sleeping..."
  sleep 1
done
echo "✓ PostgreSQL is ready"

echo "⏳ Waiting for Redis..."
until redis-cli -h redis ping >/dev/null 2>&1; do
  echo "Redis is unavailable - sleeping..."
  sleep 1
done
echo "✓ Redis is ready"

echo "🗄️ Initializing database..."
PGPASSWORD=$POSTGRES_PASSWORD psql -h postgres -U knockr -d knockr_db < /app/apps/api/src/db/schema.sql || true
echo "✓ Database initialized"

echo "🚀 Starting application..."
cd /app/apps/api
npm start
