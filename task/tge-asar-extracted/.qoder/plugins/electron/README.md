# Electron Skill Plugin

Qoder plugin providing Electron framework knowledge for building cross-platform desktop applications.

## Source

Converted from [claude-dev-suite/claude-dev-suite](https://github.com/claude-dev-suite/claude-dev-suite/tree/main/skills/desktop/electron).

## Included Skills

- **electron** — Core Electron knowledge covering architecture, IPC communication, security hardening, packaging/distribution, auto-updates, and backend integration patterns.

## Support Files

| File                         | Content                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------- |
| `references/backend.md`      | Backend integration patterns (Express, SQLite, API, offline-first, WebSocket) |
| `references/ipc-security.md` | Type-safe IPC setup, security configuration, CSP, security checklist          |
| `references/packaging.md`    | Electron Forge, Builder configuration, auto-updates                           |

## Setup

No additional setup required. This is a knowledge-only skill with no runtime dependencies.

## Validation

- Plugin structure verified: `.qoder-plugin/plugin.json`, `skills/electron/SKILL.md`, references directory.
- All referenced support files are present.
