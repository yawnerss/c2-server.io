
#!/usr/bin/env bash

set -e

echo "=================================="
echo "       NODE.JS SERVER RUNNER"
echo "=================================="

# Install Node.js if missing
if ! command -v node >/dev/null 2>&1; then
    echo "[!] Node.js is not installed."
    exit 1
fi

echo "[+] Node version:"
node --version
npm --version

# Clone repository
if [ ! -d "new2" ]; then
    echo "[+] Cloning repository..."
    git clone https://github.com/yawnerss/new2.git
fi

cd new2

# Install dependencies
echo "[+] Installing dependencies..."
if [ -f package-lock.json ]; then
    npm ci
elif [ -f package.json ]; then
    npm install
fi

# Start application
echo "[+] Starting Node.js application..."
if [ -f index.js ]; then
    node index.js
elif [ -f package.json ]; then
    npm start
else
    echo "[ERROR] No index.js or package.json found."
    exit 1
fi
