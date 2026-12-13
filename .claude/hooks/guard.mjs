#!/usr/bin/env node
// Linqr guard hook for Claude Code (PreToolUse).
// Blocks three things and says why:
//   1. Reading .env files (secrets). .env.example and friends are fine.
//   2. Editing existing test files. Fix the code, not the test.
//   3. Deploy, publish and release commands. A person ships.
// No dependencies. Wired up in .claude/settings.json.

import { existsSync, readFileSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";

let input;
try {
  input = JSON.parse(readFileSync(0, "utf8") || "{}");
} catch {
  process.exit(0); // Unreadable input: don't block the session.
}

const tool = input.tool_name || "";
const args = input.tool_input || {};
const cwd = input.cwd || process.cwd();

function deny(reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: reason,
      },
    }),
  );
  process.exit(0);
}

// 1. Secrets ------------------------------------------------------------
const SAFE_ENV = /\.env\.(example|sample|template|defaults)$/i;
const ENV_FILE = /(^|\/)\.env(\.[\w-]+)?$/i;
const ENV_IN_CMD = /(^|[\s/'"=<:])\.env(\.[\w-]+)?(?=$|[\s'";|&)>])/gi;
const ENV_REASON =
  "Blocked: .env files hold live secrets and agents don't read them. " +
  "Use .env.example for the list of keys, or ask Claret for the value you need.";

function isSecretEnvPath(p) {
  if (!p) return false;
  const s = String(p);
  return ENV_FILE.test(s) && !SAFE_ENV.test(s);
}

function cmdTouchesEnv(cmd) {
  for (const m of cmd.matchAll(ENV_IN_CMD)) {
    const token = m[0].trim().replace(/^[/'"=<:]/, "");
    if (!SAFE_ENV.test(token)) return true;
  }
  return false;
}

// 2. Tests --------------------------------------------------------------
const TEST_FILE =
  /(_test\.go$|\.(test|spec)\.[cm]?[jt]sx?$|(^|\/)(__tests__|testdata)\/)/i;
const TEST_REASON =
  "Blocked: this edits an existing test. Fix the code so the test passes instead. " +
  "If the test itself is wrong, stop and explain why to Claret; they can make the change " +
  "or restart the session with LINQR_ALLOW_TEST_EDITS=1. New test files are allowed.";

function isExistingTest(p) {
  if (!p || !TEST_FILE.test(String(p))) return false;
  const abs = isAbsolute(p) ? p : resolve(cwd, p);
  return existsSync(abs);
}

// 3. Deploys ------------------------------------------------------------
const DEPLOY_PATTERNS = [
  /\brailway\s+(up|deploy|redeploy|down|restart)\b/,
  /\beas\s+(submit|update)\b/,
  /\beas\s+build\b[^\n]*--profile[=\s]+production\b/,
  /\bnpm\s+run\s+(submit:\w+|build:production)\b/,
  /\b(npm|pnpm|yarn)\s+publish\b/,
  /\bvercel\b[^\n]*(--prod\b|\bdeploy\b)/,
  /\bnetlify\s+deploy\b/,
  /\bfly(ctl)?\s+deploy\b/,
  /\bdml\b[^\n]*\bapply(-ddl)?\b(?![^\n]*--dry-run)/,
  /\bgit\s+push\b[^\n]*(\s--force\b|\s-f\b|\s--force-with-lease\b)[^\n]*\b(main|master)\b/,
  /\bgit\s+push\b[^\n]*\b(main|master)\b[^\n]*(\s--force\b|\s-f\b)/,
  /\bgit\s+push\b[^\n]*\s\+(main|master)\b/,
];
const DEPLOY_REASON =
  "Blocked: deploy, publish, release and production-migration commands are run by a person, " +
  "not an agent. Push the change and tell Claret what to ship and how to roll it back.";

const RAILWAY_MCP_DEPLOY =
  /^mcp__.*railway.*__(redeploy|create-deployment|accept-deploy|deploy-template|restart-service|delete-service|restore-.*)$/i;

// Dispatch --------------------------------------------------------------
if (RAILWAY_MCP_DEPLOY.test(tool)) deny(DEPLOY_REASON);

switch (tool) {
  case "Read":
  case "NotebookRead":
    if (isSecretEnvPath(args.file_path || args.notebook_path)) deny(ENV_REASON);
    break;
  case "Grep":
  case "Glob":
    if (isSecretEnvPath(args.path) || /(^|\/)\.env(\*|$)/.test(String(args.glob || args.pattern || "")))
      deny(ENV_REASON);
    break;
  case "Edit":
  case "MultiEdit":
  case "Write":
  case "NotebookEdit": {
    const p = args.file_path || args.notebook_path;
    if (isSecretEnvPath(p)) deny(ENV_REASON);
    if (!process.env.LINQR_ALLOW_TEST_EDITS && isExistingTest(p)) deny(TEST_REASON);
    break;
  }
  case "Bash": {
    const cmd = String(args.command || "");
    if (cmdTouchesEnv(cmd)) deny(ENV_REASON);
    if (DEPLOY_PATTERNS.some((re) => re.test(cmd))) deny(DEPLOY_REASON);
    break;
  }
}

process.exit(0);
