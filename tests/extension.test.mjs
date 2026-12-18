import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(
  await readFile(resolve(repositoryRoot, "gemini-extension.json"), "utf8"),
);
const skill = await readFile(
  resolve(repositoryRoot, "skills/context-dev/SKILL.md"),
  "utf8",
);

test("declares a portable Context.dev remote MCP server", () => {
  assert.equal(manifest.name, basename(repositoryRoot));
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  assert.equal(typeof manifest.description, "string");
  assert.ok(manifest.description.length > 0);

  assert.deepEqual(manifest.mcpServers, {
    context: {
      url: "https://mcp.context.dev/mcp",
      type: "http",
      description: "Live web search, page reads and research with Context.dev",
      authProviderType: "dynamic_discovery",
    },
  });
});

test("does not embed credentials or bypass Gemini confirmations", () => {
  const serializedManifest = JSON.stringify(manifest);
  assert.doesNotMatch(serializedManifest, /api[_-]?key|token|secret/i);
  assert.equal("trust" in manifest.mcpServers.context, false);
  assert.equal("headers" in manifest.mcpServers.context, false);
  assert.equal("command" in manifest.mcpServers.context, false);
  assert.equal("httpUrl" in manifest.mcpServers.context, false);
});

test("routes through the standard v2 tools and explains recovery", () => {
  assert.match(skill, /^---\nname: context-dev\ndescription: .+\n---\n/);
  for (const name of ["search", "scrape", "enrich", "usage", "map", "answer", "feedback"]) {
    assert.ok(skill.includes(`\`${name}\``), `Missing ${name} instructions`);
  }
  for (const index of ["news", "scholar", "people", "companies"]) {
    assert.ok(skill.includes(`\`${index}\``), `Missing ${index} index`);
  }
  assert.ok(skill.includes("/mcp auth context"));
  assert.ok(skill.includes("MCP_UPGRADE_REQUIRED"));
  assert.ok(skill.includes("approval_token"));
  assert.ok(skill.includes("For drafts, respond in chat"));
  assert.doesNotMatch(
    skill,
    /`(?:web-[\w-]+|get-news-search|parse-document|get-brand|submit-batch|create-monitor|get-usage|submit-feedback|brand|crawl|logs|webhooks|interact|retry_webhook)`/,
  );
});
