#!/bin/bash
cd "$(dirname "$0")"
[ -d node_modules ] || npm install
npm run publish
read -n 1 -s -r -p "Press any key to close"
