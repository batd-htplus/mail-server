#!/bin/bash
# Author by bzetsu92
# Fix Postfix database files after container restart

set -e

CONTAINER="mailserver-local"

if ! docker ps | grep -q "$CONTAINER"; then
    echo "❌ Container $CONTAINER is not running"
    echo "   Start it with: docker compose up -d"
    exit 1
fi

echo "🔧 Creating Postfix database files..."
docker exec "$CONTAINER" bash -c 'cp /etc/postfix/local_domains /tmp/ && cp /etc/postfix/relay_recipients /tmp/ && postmap /tmp/local_domains && postmap /tmp/relay_recipients && cp /tmp/local_domains.db /etc/postfix/ && cp /tmp/relay_recipients.db /etc/postfix/ && chown postfix:postfix /etc/postfix/*.db && rm -f /tmp/*.db && postfix reload'

echo "✅ Database files created and Postfix reloaded"

