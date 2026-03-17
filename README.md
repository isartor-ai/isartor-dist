# Isartor (Public Distribution)

This repository hosts **public release artifacts** (binaries + install scripts) for Isartor.

- Source repository: `isartor-ai/Isartor` (private)
- Docker image (GHCR): `ghcr.io/isartor-ai/isartor`

## Install (macOS/Linux)

```sh
curl -fsSL https://raw.githubusercontent.com/isartor-ai/isartor-dist/main/install.sh | sh
```

## Install (Windows PowerShell)

```powershell
irm https://raw.githubusercontent.com/isartor-ai/isartor-dist/main/install.ps1 | iex
```

## Docker

```sh
docker pull ghcr.io/isartor-ai/isartor:latest
docker run -p 8080:8080 ghcr.io/isartor-ai/isartor:latest
```
