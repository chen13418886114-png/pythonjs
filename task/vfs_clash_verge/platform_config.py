import os
import platform
import shutil
from pathlib import Path


def _find(names):
    for name in names:
        if not name:
            continue
        path = name if os.path.isabs(name) else shutil.which(name)
        if path and Path(path).is_file():
            return str(Path(path).resolve())


def get_browser_path(prefer_edge=False):
    configured = os.getenv('BROWSER_PATH')
    if platform.system() == 'Windows':
        chrome = [configured, r'C:\Program Files\Google\Chrome\Application\chrome.exe']
        edge = [configured, r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe']
    else:
        chrome = [configured, 'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']
        edge = [configured, 'microsoft-edge', 'microsoft-edge-stable', *chrome]
    browser = _find(edge if prefer_edge else chrome)
    if browser:
        return browser
    raise FileNotFoundError('Install Chrome/Chromium or set BROWSER_PATH=/path/to/chrome')


def get_user_data_dir(port):
    default_root = Path.home() / '.local' / 'share' / 'vfs_clash_verge'
    root = Path(os.getenv('VFS_BROWSER_DATA_DIR', default_root)).expanduser()
    target = root / f'browser-{port}'
    target.mkdir(parents=True, exist_ok=True)
    return str(target)


def configure_chromium_options(options):
    if platform.system() == 'Linux':
        options.set_argument('--disable-dev-shm-usage')
        if hasattr(os, 'geteuid') and os.geteuid() == 0:
            options.set_argument('--no-sandbox')
            options.set_argument('--disable-setuid-sandbox')
    return options
