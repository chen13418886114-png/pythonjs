# Linux run guide

Install Python 3.10+, Chrome/Chromium, and Clash Verge Rev or mihomo first.

```bash
sudo apt update
sudo apt install -y python3 python3-venv python3-pip chromium xvfb
chmod +x run_linux.sh
./run_linux.sh
```

The code expects the Clash controller at `127.0.0.1:9097`, secret `MyClash123`, and HTTP proxy at `127.0.0.1:7897`.

Override browser and profile locations when necessary:

```bash
export BROWSER_PATH=/usr/bin/google-chrome
export VFS_BROWSER_DATA_DIR="$HOME/.local/share/vfs_clash_verge"
./run_linux.sh
```

For a Linux server without a desktop session:

```bash
xvfb-run -a ./run_linux.sh
```
