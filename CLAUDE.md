# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Rocket.Chat.Electron is the official desktop client for Rocket.Chat, built with Electron, TypeScript, and React. It supports macOS, Windows, and Linux.

## Commands

```bash
# Install dependencies
yarn install

# Development (build + watch with live Electron restart)
yarn start

# Build once
yarn build

# Lint (ESLint + TypeScript type check)
yarn lint
yarn lint-fix          # Auto-fix ESLint issues

# Run all tests
yarn test

# Run a single test file
yarn test -- src/path/to/file.spec.ts

# Build workspaces (including desktop-release-action)
yarn workspaces:build

# Platform builds (builds app first, then packages)
yarn build-mac
yarn build-win         # Includes x64, ia32, arm64
yarn build-linux
```

**Never run `yarn build` directly in workspace directories** — always use root commands.

## Architecture

### Three-Process Electron Model

The app runs three process types, each built by Rollup as a separate entry point:

1. **Main Process** (`src/main.ts` → `app/main.js`): Orchestrates the application — creates windows, manages servers, handles downloads, runs Redux store with `forwardToRenderers` middleware.

2. **Renderer Process** (`src/rootWindow.ts` → `app/rootWindow.js`): React UI running in the main BrowserWindow. Creates its own Redux store with `forwardToMain` middleware that syncs state back to main.

3. **Preload Script** (`src/preload.ts` → `app/preload.js`): Runs in webview context with elevated privileges. Exposes `RocketChatDesktop` and `JitsiMeetElectron` APIs via `contextBridge`. Each server connection gets its own webview with this preload.

Additional entry points: `src/injected.ts` (browser-injected IIFE) and `src/videoCallWindow/` (video call renderer + preload).

### Redux State Synchronization

State flows bidirectionally between main and renderer via IPC middleware:

- **Main → Renderer**: `forwardToRenderers` middleware broadcasts actions to all (or specific) renderer windows
- **Renderer → Main**: `forwardToMain` middleware sends actions to the main process
- **Initial State**: Renderer fetches state from main via `redux/get-initial-state` IPC channel on startup
- **Action Scoping**: Actions can be locally-scoped (no forwarding), single-scoped (one target), or broadcast

Key store utilities in `src/store/index.ts`: `dispatch()`, `select()`, `watch()` (subscribe to selector changes), `listen()` (subscribe to action types), `request()` (request/response promise pattern).

### IPC System

Strongly-typed channels in `src/ipc/channels.ts` with two implementations:
- `src/ipc/main.ts` — main process handlers (`invoke`/`handle`)
- `src/ipc/renderer.ts` — renderer process handlers with `invokeWithRetry()` (exponential backoff, 3 attempts, 1000ms delay)

### Feature Service Pattern

Features extend the abstract `Service` class from `src/store/index.ts`:
- Override `initialize()` for setup, `destroy()` for cleanup
- Use `watch()` and `listen()` for reactive state/action subscriptions
- Called via `setUp()` / `tearDown()` in `src/main.ts`

### Server Management

Each connected Rocket.Chat server gets its own webview managed in `src/servers/`. The app supports multiple simultaneous server connections. Default servers are configured via `servers.json` at the root. Version compatibility checking lives in `src/servers/supportedVersions/`.

## Testing

Tests use `@kayahr/jest-electron-runner` with two Jest projects:

| Project | File Pattern | Runner | Context |
|---------|-------------|--------|---------|
| Renderer | `src/*/!(main)/**/*.spec.ts`, `**/*renderer.spec.ts` | `jest-electron-runner` | jsdom-like |
| Main | `src/*/main/**/*.spec.ts`, `**/*main.spec.ts` | `jest-electron-runner/main` | node |

Tests run single-threaded (`--maxWorkers=1`) under `xvfb-maybe` for headless Linux CI.

### Cross-Platform Test Compatibility

Tests run on Windows, macOS, and Linux CI. Use defensive coding for Linux-only APIs:

```typescript
// Preferred: works on all platforms without mocks
const uid = process.getuid?.() ?? 1000;
```

Only mock `process.platform` when defensive coding isn't possible.

## Code Conventions

- **UI**: Use `@rocket.chat/fuselage` components exclusively. Check `Theme.d.ts` for valid color tokens. Only create custom components when Fuselage doesn't provide what's needed.
- **Actions**: Follow FSA (Flux Standard Action) pattern. Type guards in `src/store/fsa.ts`.
- **Linting**: ESLint extends `@rocket.chat/eslint-config`. Prettier uses `@rocket.chat/prettier-config/fuselage` with `trailingComma: "es5"`.
- **File naming**: camelCase for utility files, PascalCase for React components.

## Build & Release

- **Windows signing**: Google Cloud KMS via jsign. Build packages first without signing, then sign separately (prevents MSI build failures from KMS CNG provider conflicts).
- **Windows architectures**: Always include `--x64 --ia32 --arm64`.
- **Workspace build artifact**: After `yarn workspaces:build`, remove `workspaces/desktop-release-action/dist/dist` (ncc bundler artifact).

## Git Workflow

- **Never commit directly to master**. Create a branch and PR.
- **Never make git write operations** unless explicitly requested.
- **Agents should use worktrees** in `../Rocket.Chat.Electron-worktrees/` to avoid disrupting the user's working directory. Branch from master.

## Writing Guidelines

- Never invent metrics, time estimates, or user counts. Use only verifiable data from code, logs, or issues.
- Describe changes factually without subjective quality judgments. Focus on "what" and "how".
- Use simple, direct language in PRs and documentation.
