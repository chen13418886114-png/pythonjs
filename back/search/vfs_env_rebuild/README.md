# VFS minimal environment runtime

This directory contains a minimal Node `vm` browser environment and a Python bridge for locally extracted business closures that expose a global `generate(input)` function.

The runtime models the Chrome properties observed on the VFS login page, records accessed properties, keeps CommonJS globals outside the target context, and disables network access by default. It does not execute the full Angular bundle or the Cloudflare iframe.

Run the included fixture:

```powershell
python .\vfs_env_rebuild\vfs_env_bridge.py
node .\vfs_env_rebuild\pure-env-runtime.cjs .\vfs_env_rebuild\env-fixture.js eyJ1c2VyIjoibG9jYWxAZXhhbXBsZS50ZXN0In0=
```

Python integration:

```python
from vfs_env_rebuild.vfs_env_bridge import VfsEnvironment

env = VfsEnvironment()
token, cf_cookie, proxy, clientsource = env.get_token_info_fixture(
    proxy={"http": "http://127.0.0.1:8080"},
    country_code="deu",
    user_name="local@example.test",
)
```

For an extracted closure, place it beside the runtime, define `function generate(input)`, then call `env.run("your-closure.js", payload)`.
