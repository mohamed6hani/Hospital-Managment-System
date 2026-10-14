#!/usr/bin/env bash
set -e
mkdir -p "$(dirname "$0")"
cd "$(dirname "$0")"
if [ ! -f localhost.key ]; then
  openssl req -x509 -nodes -days 365 -newkey rsa:2048     -subj "/CN=localhost"     -keyout localhost.key -out localhost.crt
  echo "Self-signed certs created."
else
  echo "Certs already exist."
fi
