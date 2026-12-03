import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const cli = path.join(rootDir, "bin", "cli.js");

let workdir = "";

function run(...args) {
  return execFileSync("node", [cli, ...args], { cwd: workdir, encoding: "utf8", timeout: 30000 });
}

describe("bigbullui CLI end-to-end", () => {
  before(() => {
    workdir = fs.mkdtempSync(path.join(os.tmpdir(), "bigbullui-cli-"));
  });

  after(() => {
    if (workdir) {
      fs.rmSync(workdir, { recursive: true, force: true });
    }
  });

  it("list shows available components", () => {
    const out = run("list");
    assert.ok(out.includes("button"), "list output should contain button");
    assert.ok(out.includes("ticket-card"), "list output should contain ticket-card");
  });

  it("list filters by query", () => {
    const out = run("list", "chart");
    assert.ok(out.includes("chart"), "filtered list should mention chart");
  });

  it("init creates utils and tokens", () => {
    run("init");
    const files = [];
    const walk = (dir) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else files.push(path.relative(workdir, p));
      }
    };
    walk(workdir);
    assert.ok(files.some((f) => f.endsWith("utils.ts")), `utils.ts created, got: ${files.join(",")}`);
    assert.ok(files.includes("bigbullui.css"), "bigbullui.css copied to root");
  });

  it("add copies a component file", () => {
    run("add", "badge", "--dir", "./components/ui");
    const target = path.join(workdir, "components", "ui", "badge.tsx");
    assert.ok(fs.existsSync(target), "badge.tsx copied");
    const src = fs.readFileSync(target, "utf8");
    assert.ok(src.includes("export"), "copied file exports a component");
  });

  it("add is idempotent without --force", () => {
    const out = run("add", "badge", "--dir", "./components/ui");
    assert.ok(/kipped|already exists/i.test(out), "second add skips existing file");
  });

  it("update reports installed components as current", () => {
    const out = run("update", "--dir", "./components/ui");
    assert.ok(/up to date|Checking 1 installed/i.test(out), "update checks installed set");
  });

  it("update detects a stale file", () => {
    const target = path.join(workdir, "components", "ui", "badge.tsx");
    fs.appendFileSync(target, "\n// local tweak\n");
    const out = run("update", "--dir", "./components/ui");
    assert.ok(/has updates/i.test(out), "stale badge detected");
    const fixed = run("update", "--dir", "./components/ui", "-f");
    assert.ok(/Updated.*badge/i.test(fixed), "force update applies");
    const clean = run("update", "--dir", "./components/ui");
    assert.ok(/up to date/i.test(clean), "clean after force update");
  });

  it("add auto-installs lib helper dependencies (hooks)", () => {
    run("add", "coupon", "--dir", "./components/ui");
    const hooksPath = path.join(workdir, "components", "ui", "lib", "hooks.ts");
    assert.ok(fs.existsSync(hooksPath), "lib/hooks.ts must be auto-installed with coupon");
    assert.match(fs.readFileSync(hooksPath, "utf8"), /useCopy/, "copied hooks export useCopy");
  });

  it("add icon-* installs and update refreshes icon files", () => {
    const idx = JSON.parse(fs.readFileSync(path.join(rootDir, "public", "icons.json"), "utf8"));
    assert.ok(Array.isArray(idx.icons) && idx.icons.length > 0, "icons.json index must exist (run prebuild)");
    const name = idx.icons[0];
    const iconFile = path.join(workdir, "components", "ui", `icon-${name}.tsx`);
    run("add", `icon-${name}`, "--dir", "./components/ui");
    fs.writeFileSync(iconFile, "// stale icon copy\n", "utf8");
    const out = run("update", "--dir", "./components/ui", "-f");
    assert.match(out, /Updated.*icon-/, "update must refresh icon files");
    assert.ok(!/offline/i.test(out), "icon update must not blame offline while sources resolve");
    assert.ok(!fs.readFileSync(iconFile, "utf8").includes("// stale icon copy"), "icon content restored from registry");
  });

  it("rejects --dir without a value", () => {
    const res = spawnSync("node", [cli, "add", "button", "--dir"], { cwd: workdir, encoding: "utf8", timeout: 30000 });
    assert.equal(res.status, 1, "missing --dir value must exit non-zero");
    assert.match(res.stderr + res.stdout, /--dir/);
  });

  it("doctor runs and reports checks", () => {
    let out = "";
    try {
      out = run("doctor");
    } catch (e) {
      out = (e.stdout || "") + (e.stderr || "");
    }
    assert.ok(/Node|tailwindcss|utils/i.test(out), "doctor prints checklist");
  });

  it("rejects path-traversal slugs with a non-zero exit", () => {
    const res = spawnSync("node", [cli, "add", "../../evil"], { cwd: workdir, encoding: "utf8", timeout: 30000 });
    assert.equal(res.status, 1, "invalid slug must exit non-zero");
    assert.match(res.stderr + res.stdout, /Invalid component name/);
  });

  it("-v prints the package version", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
    assert.equal(run("-v").trim(), pkg.version);
  });

  it("npx bigbullui mcp starts the stdio MCP server", () => {
    const res = spawnSync(
      "node",
      [cli, "mcp"],
      {
        cwd: workdir,
        encoding: "utf8",
        timeout: 30000,
        input:
          '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05"}}\n' +
          '{"jsonrpc":"2.0","id":2,"method":"tools/list"}\n' +
          '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"list_components","arguments":{"search":"ticket"}}}\n' +
          '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_component","arguments":{"name":"..%2F..%2Fevil"}}}\n',
      }
    );
    const lines = (res.stdout || "").trim().split("\n").map((l) => JSON.parse(l));
    const byId = new Map(lines.map((m) => [m.id, m]));
    const init = byId.get(1);
    assert.ok(init && init.result, "initialize replied");
    assert.equal(init.result.serverInfo.name, "bigbullui");
    const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
    assert.equal(init.result.serverInfo.version, pkg.version, "server reports the real package version");
    const tools = byId.get(2);
    assert.ok(tools && tools.result.tools.length >= 6, "tools/list exposes all tools");
    const call = byId.get(3);
    assert.ok(call && call.result && !call.result.isError, "list_components succeeds locally");
      const bad = byId.get(4);
      assert.ok(bad && bad.result && bad.result.isError === true, "invalid name returns isError result, not protocol error");
    });

  it("MCP get_component returns bundled sibling files and registryDependencies, and flushes trailing stdin", () => {
    const res = spawnSync(
      "node",
      [cli, "mcp"],
      {
        cwd: workdir,
        encoding: "utf8",
        timeout: 30000,
        input:
          '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_component","arguments":{"name":"stat-tile"}}}\n' +
          '{"jsonrpc":"2.0","id":2,"method":"ping"}',
      }
    );
    const lines = (res.stdout || "").trim().split("\n").map((l) => JSON.parse(l));
    const byId = new Map(lines.map((m) => [m.id, m]));
    const stat = byId.get(1);
    assert.ok(stat && stat.result && !stat.result.isError, "get_component(stat-tile) succeeded");
    const payload = JSON.parse(stat.result.content[0].text);
    assert.ok(Array.isArray(payload.files) && payload.files.length >= 2, "multi-file component includes sibling files");
    assert.ok(payload.files.some((f) => f.path.endsWith("tilt-card.tsx")), "stat-tile includes tilt-card.tsx");
    assert.ok(Array.isArray(payload.registryDependencies) && payload.registryDependencies.some((d) => d.includes("utils.json")), "get_component includes registryDependencies");
    const ping = byId.get(2);
    assert.ok(ping && ping.result, "trailing JSON-RPC request without newline is flushed on stdin end");
  });

  it("doctor passes on a create-bigbull-app style project importing bigbullui/css", () => {
    const appDir = fs.mkdtempSync(path.join(os.tmpdir(), "bigbullui-doctor-"));
    try {
      fs.mkdirSync(path.join(appDir, "app"), { recursive: true });
      fs.mkdirSync(path.join(appDir, "components", "ui", "lib"), { recursive: true });
      fs.mkdirSync(path.join(appDir, "node_modules", "tailwindcss"), { recursive: true });
      fs.mkdirSync(path.join(appDir, "node_modules", "bigbullui"), { recursive: true });
      fs.writeFileSync(path.join(appDir, "app", "globals.css"), '@import "tailwindcss";\n@import "bigbullui/css";\n');
      fs.writeFileSync(path.join(appDir, "components", "ui", "lib", "utils.ts"), "export const cn = () => '';\n");
      fs.writeFileSync(path.join(appDir, "node_modules", "bigbullui", "bigbullui.css"), "/* tokens */\n");
      const res = spawnSync("node", [cli, "doctor"], { cwd: appDir, encoding: "utf8", timeout: 15000 });
      assert.equal(res.status, 0, `doctor should exit 0, got stderr=${res.stderr} stdout=${res.stdout}`);
      assert.match(res.stdout, /Healthy/);
    } finally {
      fs.rmSync(appDir, { recursive: true, force: true });
    }
  });

  it("init and tokens strip package-local @source directive from bigbullui.css", () => {
    const isolated = fs.mkdtempSync(path.join(os.tmpdir(), "bigbullui-tokens-"));
    try {
      execFileSync("node", [cli, "tokens"], { cwd: isolated, encoding: "utf8", timeout: 30000 });
      const css = fs.readFileSync(path.join(isolated, "bigbullui.css"), "utf8");
      assert.doesNotMatch(css, /^@source\s+["']\.\/dist["']/m, "copied CSS must not keep ./dist @source directive");
      assert.ok(css.includes("--background:"), "copied CSS retains design tokens");
    } finally {
      fs.rmSync(isolated, { recursive: true, force: true });
    }
  });

  it("list --blocks and list --icons print blocks and icon names offline", () => {
    const blocksOut = run("list", "--blocks");
    assert.match(blocksOut, /admin-overview|auth-login/, "list --blocks prints block slugs");
    const iconsOut = run("list", "--icons", "ticket");
    assert.ok(iconsOut.includes("ticket"), "list --icons filters icon names");
  });

  it("create-bigbull-app --help, -v, and --no-install run cleanly without DEP0190", () => {
    const createBin = path.join(rootDir, "packages", "create-app", "bin", "create.js");
    const createPkg = JSON.parse(fs.readFileSync(path.join(rootDir, "packages", "create-app", "package.json"), "utf8"));
    const helpRes = spawnSync("node", [createBin, "--help"], { encoding: "utf8", timeout: 15000 });
    assert.equal(helpRes.status, 0);
    assert.match(helpRes.stdout, /Usage:/);

    const verRes = spawnSync("node", [createBin, "-v"], { encoding: "utf8", timeout: 15000 });
    assert.equal(verRes.status, 0);
    assert.equal(verRes.stdout.trim(), createPkg.version);

    const appParent = fs.mkdtempSync(path.join(os.tmpdir(), "bigbullui-create-"));
    try {
      const scaffoldRes = spawnSync("node", [createBin, "sample-app", "--no-install"], {
        cwd: appParent,
        encoding: "utf8",
        timeout: 30000,
      });
      assert.equal(scaffoldRes.status, 0, scaffoldRes.stderr);
      assert.doesNotMatch(scaffoldRes.stderr || "", /DEP0190/, "must not emit Node DEP0190 shell deprecation warnings");
      const pkg = JSON.parse(fs.readFileSync(path.join(appParent, "sample-app", "package.json"), "utf8"));
      const rootPkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
      const rootMajor = rootPkg.version.split(".")[0];
      assert.equal(pkg.name, "sample-app");
      assert.equal(pkg.dependencies.bigbullui, `^${rootMajor}.0.0`, "starter template must target current major version of bigbullui");
      assert.ok(fs.existsSync(path.join(appParent, "sample-app", ".gitignore")));
      assert.ok(fs.existsSync(path.join(appParent, "sample-app", "tsconfig.json")));
      assert.ok(fs.existsSync(path.join(appParent, "sample-app", "next.config.ts")));
    } finally {
      fs.rmSync(appParent, { recursive: true, force: true });
    }
  });

  it("supports info, diff, add --dry-run, remove, and bigbullui.json config", () => {
    const projDir = fs.mkdtempSync(path.join(os.tmpdir(), "bigbullui-workflow-"));
    try {
      fs.writeFileSync(
        path.join(projDir, "bigbullui.json"),
        JSON.stringify({ componentsDir: "./src/ui", cssPath: "./styles/bigbullui.css" }, null, 2)
      );

      // info
      const infoOut = execFileSync("node", [cli, "info", "button"], { cwd: projDir, encoding: "utf8", timeout: 20000 });
      assert.match(infoOut, /button/i);

      // add --dry-run creates nothing
      const dryOut = execFileSync("node", [cli, "add", "button", "--dry-run"], { cwd: projDir, encoding: "utf8", timeout: 20000 });
      assert.match(dryOut, /dry run|would/i);
      assert.equal(fs.existsSync(path.join(projDir, "src", "ui", "button.tsx")), false);

      // add respects bigbullui.json componentsDir
      execFileSync("node", [cli, "add", "button"], { cwd: projDir, encoding: "utf8", timeout: 20000 });
      const btnPath = path.join(projDir, "src", "ui", "button.tsx");
      assert.ok(fs.existsSync(btnPath), "bigbullui.json componentsDir should receive button.tsx");

      // diff shows clean then changed after edit
      const cleanDiff = execFileSync("node", [cli, "diff", "button"], { cwd: projDir, encoding: "utf8", timeout: 20000 });
      assert.match(cleanDiff, /up to date|no differences|clean/i);

      fs.appendFileSync(btnPath, "\n// local modification\n");
      const dirtyDiff = execFileSync("node", [cli, "diff", "button"], { cwd: projDir, encoding: "utf8", timeout: 20000 });
      assert.match(dirtyDiff, /local modification/);

      // remove deletes file
      execFileSync("node", [cli, "remove", "button", "--yes"], { cwd: projDir, encoding: "utf8", timeout: 20000 });
      assert.equal(fs.existsSync(btnPath), false);
    } finally {
      fs.rmSync(projDir, { recursive: true, force: true });
    }
  });

  it("rejects untrusted BIGBULLUI_REGISTRY_BASE hosts via SSRF allowlist", () => {
    const isolatedDir = fs.mkdtempSync(path.join(os.tmpdir(), "bigbullui-ssrf-"));
    try {
      const isolatedCli = path.join(isolatedDir, "cli.js");
      fs.copyFileSync(cli, isolatedCli);
      const res = spawnSync("node", [isolatedCli, "add", "button", "--dir", "./components/ui"], {
        cwd: isolatedDir,
        encoding: "utf8",
        env: { ...process.env, BIGBULLUI_REGISTRY_BASE: "https://evil.example.com" },
        timeout: 15000,
      });
      assert.notEqual(res.status, 0, "untrusted registry origin must fail");
      assert.match(res.stderr + res.stdout, /allowlist|disallowed host|ssrf/i);
    } finally {
      fs.rmSync(isolatedDir, { recursive: true, force: true });
    }
  });

  it("mcp exposes get_block, get_props, resources, and prompts", () => {
    const mcp = path.join(rootDir, "bin", "mcp.js");
    const reqs = [
      { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "get_block", arguments: { name: "auth-login" } } },
      { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "get_props", arguments: { name: "button" } } },
      { jsonrpc: "2.0", id: 3, method: "resources/list" },
      { jsonrpc: "2.0", id: 4, method: "resources/read", params: { uri: "bigbullui://catalog" } },
      { jsonrpc: "2.0", id: 5, method: "prompts/list" },
      { jsonrpc: "2.0", id: 6, method: "prompts/get", params: { name: "build-page", arguments: { feature: "login form" } } },
    ]
      .map((r) => JSON.stringify(r))
      .join("\n") + "\n";

    const res = spawnSync("node", [mcp], { input: reqs, encoding: "utf8", timeout: 15000 });
    assert.equal(res.status, 0, res.stderr);
    const msgs = new Map(res.stdout.trim().split("\n").map((l) => JSON.parse(l)).map((m) => [m.id, m]));

    assert.ok(!msgs.get(1)?.result?.isError && msgs.get(1)?.result?.content?.[0]?.text?.includes("auth-login"), "get_block succeeds");
    assert.ok(!msgs.get(2)?.result?.isError && msgs.get(2)?.result?.content?.[0]?.text?.includes("variant"), "get_props returns button props");
    assert.ok(Array.isArray(msgs.get(3)?.result?.resources) && msgs.get(3).result.resources.length >= 2, "resources/list returns catalog + theme");
    assert.ok(msgs.get(4)?.result?.contents?.[0]?.text?.includes("button"), "resources/read returns catalog content");
    assert.ok(Array.isArray(msgs.get(5)?.result?.prompts) && msgs.get(5).result.prompts.length >= 1, "prompts/list returns prompts");
    assert.ok(Array.isArray(msgs.get(6)?.result?.messages) && msgs.get(6).result.messages.length >= 1, "prompts/get returns prompt messages");
  });

  it("mcp get_props works in an isolated npm-like package without src/data/docs-content.json", () => {
    const pkgDir = fs.mkdtempSync(path.join(os.tmpdir(), "bigbullui-mcp-npm-"));
    try {
      fs.mkdirSync(path.join(pkgDir, "bin"), { recursive: true });
      fs.mkdirSync(path.join(pkgDir, "public"), { recursive: true });
      fs.copyFileSync(path.join(rootDir, "package.json"), path.join(pkgDir, "package.json"));
      fs.copyFileSync(path.join(rootDir, "bin", "mcp.js"), path.join(pkgDir, "bin", "mcp.js"));
      fs.copyFileSync(path.join(rootDir, "public", "props.json"), path.join(pkgDir, "public", "props.json"));
      assert.equal(fs.existsSync(path.join(pkgDir, "src", "data", "docs-content.json")), false);

      const req = JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: "get_props", arguments: { name: "button" } },
      }) + "\n";

      const res = spawnSync("node", [path.join(pkgDir, "bin", "mcp.js")], {
        cwd: pkgDir,
        input: req,
        encoding: "utf8",
        timeout: 15000,
      });
      assert.equal(res.status, 0, res.stderr);
      const msg = JSON.parse(res.stdout.trim().split("\n")[0]);
      assert.ok(msg?.result && !msg.result.isError, `get_props failed without docs-content.json: ${res.stdout}`);
      assert.ok(msg.result.content?.[0]?.text?.includes("variant"), "get_props returns button props from public/props.json");
    } finally {
      fs.rmSync(pkgDir, { recursive: true, force: true });
    }
  });

  it("help lists mcp command and avoids emoji/em-dash in banner", () => {
    const out = run("help").replace(/\x1b\[[0-9;]*m/g, "");
    assert.match(out, /\bmcp\b/, "help output should list the mcp command");
    assert.ok(!out.includes("🎫"), "banner should not contain emoji");
    assert.ok(!out.includes("—"), "banner should not contain em-dash");
  });

  it("package.json files list ships public/props.json, SKILL.md, and DESIGN.md for npm tarball isolation", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
    for (const required of ["public/props.json", "public/components.json", "public/blocks.json", "public/icons.json", "SKILL.md", "DESIGN.md"]) {
      assert.ok(pkg.files.includes(required), `package.json "files" must include ${required}`);
      assert.ok(fs.existsSync(path.join(rootDir, required)), `${required} must exist on disk`);
    }
    const props = JSON.parse(fs.readFileSync(path.join(rootDir, "public", "props.json"), "utf8"));
    assert.ok(props && typeof props === "object" && Object.keys(props).length >= 600, "public/props.json must contain full component prop index");
    for (const slug of ["button", "collapsible", "dialog", "ticket-card"]) {
      assert.ok(Array.isArray(props[slug]) && props[slug].length > 0, `public/props.json must include props for ${slug}`);
    }
  });

  it("ecosystem manifests (smithery.yaml, glama.json, awesome-design-md) and README visual assets are valid", () => {
    const smitheryPath = path.join(rootDir, "smithery.yaml");
    assert.ok(fs.existsSync(smitheryPath), "smithery.yaml must exist at repo root");
    const smithery = fs.readFileSync(smitheryPath, "utf8");
    assert.match(smithery, /startCommand:/, "smithery.yaml must define startCommand");
    assert.match(smithery, /type:\s*stdio/, "smithery.yaml must use stdio transport");
    assert.match(smithery, /configSchema:/, "smithery.yaml must define configSchema");
    assert.match(smithery, /commandFunction:/, "smithery.yaml must define commandFunction");
    assert.match(smithery, /command:\s*["']npx["']/, "smithery.yaml must invoke npx");
    assert.match(smithery, /args:\s*\[\s*["']-y["'],\s*["']bigbullui["'],\s*["']mcp["']\s*\]/, "smithery.yaml must pass -y bigbullui mcp");

    const glamaPath = path.join(rootDir, "glama.json");
    assert.ok(fs.existsSync(glamaPath), "glama.json must exist at repo root");
    const glama = JSON.parse(fs.readFileSync(glamaPath, "utf8"));
    assert.equal(glama.$schema, "https://glama.ai/mcp/schemas/server.json");
    assert.ok(Array.isArray(glama.maintainers) && glama.maintainers.includes("F0Rextasy"), "glama.json must list F0Rextasy maintainer");

    const awesomeMdPath = path.join(rootDir, "docs", "awesome-design-md", "bigbullui.md");
    assert.ok(fs.existsSync(awesomeMdPath), "docs/awesome-design-md/bigbullui.md must exist");
    const awesomeMd = fs.readFileSync(awesomeMdPath, "utf8");
    assert.match(awesomeMd, /#f6f0e0/i, "awesome-design-md must include Warm Cream Paper token");
    assert.match(awesomeMd, /#16120b/i, "awesome-design-md must include Night Stub token");
    assert.match(awesomeMd, /Inter Tight/, "awesome-design-md must specify Inter Tight typography");
    assert.match(awesomeMd, /JetBrains Mono/, "awesome-design-md must specify JetBrains Mono typography");
    assert.match(awesomeMd, /prefers-reduced-motion/, "awesome-design-md must document reduced-motion contract");

    const gifPath = path.join(rootDir, "docs", "assets", "hero-demo.gif");
    const cmpPath = path.join(rootDir, "docs", "assets", "hero-comparison.png");
    assert.ok(fs.existsSync(gifPath), "docs/assets/hero-demo.gif must exist");
    assert.ok(fs.existsSync(cmpPath), "docs/assets/hero-comparison.png must exist");
    const gifBuf = fs.readFileSync(gifPath);
    const cmpBuf = fs.readFileSync(cmpPath);
    assert.equal(gifBuf.subarray(0, 6).toString("ascii"), "GIF89a", "hero-demo.gif must have valid GIF89a header");
    assert.ok(gifBuf.length < 3.5 * 1024 * 1024, `hero-demo.gif must be < 3.5 MB, got ${gifBuf.length}`);
    assert.equal(cmpBuf.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", "hero-comparison.png must have valid PNG header");
    assert.ok(cmpBuf.length < 1.5 * 1024 * 1024, `hero-comparison.png must be < 1.5 MB, got ${cmpBuf.length}`);

    const readme = fs.readFileSync(path.join(rootDir, "README.md"), "utf8");
    assert.ok(
      readme.includes("https://raw.githubusercontent.com/F0Rextasy/bigbullui/main/docs/assets/hero-demo.gif"),
      "README.md must embed hero-demo.gif via absolute raw GitHub URL"
    );
    assert.ok(
      readme.includes("https://raw.githubusercontent.com/F0Rextasy/bigbullui/main/docs/assets/hero-comparison.png"),
      "README.md must embed hero-comparison.png via absolute raw GitHub URL"
    );
  });

  it("docs files contain zero em-dashes (DESIGN.md, README.md, SKILL.md, awesome-design-md)", () => {
    for (const rel of ["DESIGN.md", "README.md", "SKILL.md", "docs/awesome-design-md/bigbullui.md"]) {
      const text = fs.readFileSync(path.join(rootDir, rel), "utf8");
      assert.equal(text.includes("\u2014"), false, `${rel} must not contain em-dash (U+2014)`);
    }
  });
});
