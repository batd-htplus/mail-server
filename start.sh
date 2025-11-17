#!/bin/bash

set -e

echo "🚀 Starting mail server..."
docker compose up -d

echo "⏳ Waiting for containers to start..."
sleep 10

echo "🔧 Creating Postfix database files..."
./fix-postfix-db.sh

echo ""
echo "✅ Mail server is ready!"
docker compose ps

