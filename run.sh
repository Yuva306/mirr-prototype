#!/bin/sh
# Serves the Mirr prototype at http://localhost:5180 (needs only the Python 3 that ships with macOS).
cd "$(dirname "$0")" && exec python3 -I tools/serve.py 5180
