#!/bin/sh
# Install the local, offline build on a Linux desktop.
set -eu
cd "$(dirname "$0")/.."
test -f "dist/Dolce Vita.html" || { echo "Run npm run build first."; exit 1; }
browser=$(command -v chromium || command -v google-chrome || command -v chromium-browser || command -v brave-browser || command -v microsoft-edge)
desktop=$(xdg-user-dir DESKTOP 2>/dev/null || echo "$HOME/Desktop")
target="$desktop/Dolce Vita.desktop"
mkdir -p "$desktop"
cat > "$target" <<LAUNCH
[Desktop Entry]
Type=Application
Name=Dolce Vita
Comment=Open the Costa family journal
Exec="$(command -v python3)" "$PWD/scripts/launch.py" "$browser"
Icon=$PWD/assets/sun.svg
Terminal=false
Categories=Game;
LAUNCH
chmod u+x "$target"
printf '%s\n' "$target"
