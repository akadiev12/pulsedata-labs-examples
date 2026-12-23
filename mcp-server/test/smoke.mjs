import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const entry = path.join(__dirname, "..", "src", "index.js");

const child = spawn(process.execPath, [entry], {
  stdio: ["pipe", "pipe", "pipe"],
  env: { ...process.env, APIFY_TOKEN: "test-placeholder" },
});

let buf = "";
const responses = new Map();

child.stdout.on("data", (chunk) => {
  buf += chunk.toString("utf8");
  const lines = buf.split("\n");
  buf = lines.pop() || "";
  for (const line of lines) {
    if (!line.trim()) continue;
    try {
      const msg = JSON.parse(line);
      if (msg.id !== undefined) responses.set(msg.id, msg);
    } catch {}
  }
});

function send(obj) {
  child.stdin.write(JSON.stringify(obj) + "\n");
}

send({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "smoke-test", version: "1.0.0" },
  },
});

setTimeout(() => {
  send({ jsonrpc: "2.0", method: "notifications/initialized" });
  send({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
}, 300);

setTimeout(() => {
  const initRes = responses.get(1);
  const toolsRes = responses.get(2);
  child.kill();

  if (!initRes?.result?.serverInfo?.name) {
    console.error("FAIL: Missing initialize response");
    process.exit(1);
  }
  const tools = toolsRes?.result?.tools || [];
  console.log(`Server: ${initRes.result.serverInfo.name} v${initRes.result.serverInfo.version}`);
  console.log(`Registered MCP tools (${tools.length}):`);
  for (const t of tools) {
    console.log(`  - ${t.name} | readOnlyHint=${t.annotations?.readOnlyHint}`);
  }
  if (tools.length !== 5) {
    console.error(`FAIL: Expected 5 tools, got ${tools.length}`);
    process.exit(1);
  }
  console.log("MCP SMOKE TEST PASSED (5/5 TOOLS)!");
  process.exit(0);
}, 1200);
