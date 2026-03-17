#!/bin/sh

REPO="${ISARTOR_REPO:-isartor-ai/isartor-dist}"
INSTALL_DIR="${ISARTOR_INSTALL_DIR:-/usr/local/bin}"
BIN_NAME="isartor"

have() { command -v "$1" >/dev/null 2>&1; }

echo "Installing $BIN_NAME from $REPO..."

OS="$(uname -s)"
ARCH="$(uname -m)"

case "$OS" in
  Linux*)
    case "$ARCH" in
      x86_64)        TARGET="x86_64-unknown-linux-musl" ;;
      aarch64|arm64) TARGET="aarch64-unknown-linux-musl" ;;
      *) echo "Unsupported architecture: $ARCH"; exit 1 ;;
    esac
    EXT="tar.gz"
    ;;
  Darwin*)
    case "$ARCH" in
      x86_64)        TARGET="x86_64-apple-darwin" ;;
      aarch64|arm64) TARGET="aarch64-apple-darwin" ;;
      *) echo "Unsupported architecture: $ARCH"; exit 1 ;;
    esac
    EXT="tar.gz"
    ;;
  *) echo "Unsupported OS: $OS"; exit 1 ;;
esac

if ! have curl; then
  echo "curl is required"; exit 1
fi

TAG=""
LATEST_JSON="$(curl -fsSL -H "Accept: application/vnd.github+json" "https://api.github.com/repos/$REPO/releases/latest" 2>/dev/null || true)"
if [ -n "$LATEST_JSON" ]; then
  if have jq; then
    TAG="$(echo "$LATEST_JSON" | jq -r .tag_name 2>/dev/null || true)"
  else
    TAG="$(echo "$LATEST_JSON" | grep '"tag_name"' | head -1 | cut -d '"' -f 4 || true)"
  fi
fi

if [ -z "$TAG" ]; then
  echo "❌ Could not determine latest release tag for $REPO"; exit 1
fi

ARCHIVE="${BIN_NAME}-${TAG}-${TARGET}.${EXT}"
URL="https://github.com/$REPO/releases/download/$TAG/$ARCHIVE"

TMP_DIR="$(mktemp -d 2>/dev/null || mktemp -d -t isartor)"
trap 'rm -rf "$TMP_DIR"' EXIT

echo "Downloading $URL ..."
curl -fsSL "$URL" -o "$TMP_DIR/$ARCHIVE"

mkdir -p "$INSTALL_DIR"

echo "Extracting..."
if [ "$EXT" = "tar.gz" ]; then
  tar -xzf "$TMP_DIR/$ARCHIVE" -C "$TMP_DIR"
else
  echo "Unsupported archive type: $EXT"; exit 1
fi

if [ ! -f "$TMP_DIR/$BIN_NAME" ]; then
  echo "❌ Archive did not contain expected binary: $BIN_NAME"; exit 1
fi

chmod +x "$TMP_DIR/$BIN_NAME"

DEST="$INSTALL_DIR/$BIN_NAME"
if [ -w "$INSTALL_DIR" ]; then
  mv "$TMP_DIR/$BIN_NAME" "$DEST"
else
  echo "No permission to write to $INSTALL_DIR, trying sudo..."
  sudo mv "$TMP_DIR/$BIN_NAME" "$DEST"
fi

echo "✅ Installed $BIN_NAME $TAG to $DEST"
echo "Run: $BIN_NAME"
