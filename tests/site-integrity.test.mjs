/**
 * The site builds, and every link in it goes somewhere.
 *
 * `src/Layout.tsx` was deleted while `src/App.tsx` still imported it, and the whole site
 * stopped building — `Cannot find module './Layout'`. Nothing here ran before a person
 * tried the build by hand, so the first report of it was a broken deploy.
 *
 * These cases are the cheap guards for that class of failure: a module that is imported
 * and not there, a route that renders a component nobody imported, and an internal link
 * that points at a path the router does not serve. Each one fails the moment the mistake
 * is made rather than at deploy time, and none of them needs a browser or a DOM.
 */
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const srcDir = path.join(root, "src");

/** Every source file under `src`, recursively. */
function sourceFiles(dir = srcDir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...sourceFiles(full));
    else if (/\.(tsx?|jsx?)$/.test(entry)) out.push(full);
  }
  return out;
}

/** The file a relative specifier resolves to, or null when nothing is there. */
function resolveRelative(fromFile, specifier) {
  const base = path.resolve(path.dirname(fromFile), specifier);
  const candidates = [
    base,
    `${base}.ts`, `${base}.tsx`, `${base}.js`, `${base}.jsx`, `${base}.json`,
    path.join(base, "index.ts"), path.join(base, "index.tsx"),
    path.join(base, "index.js"), path.join(base, "index.jsx"),
  ];
  return candidates.find((candidate) => existsSync(candidate) && statSync(candidate).isFile()) ?? null;
}

describe("the site's own modules", () => {
  test("every relative import resolves to a file that exists", () => {
    const missing = [];
    for (const file of sourceFiles()) {
      const text = readFileSync(file, "utf8");
      const specifiers = [
        ...text.matchAll(/(?:import|export)[^"']*?from\s*["'](\.[^"']+)["']/g),
        ...text.matchAll(/import\s*\(\s*["'](\.[^"']+)["']\s*\)/g),
        ...text.matchAll(/^\s*import\s+["'](\.[^"']+)["']/gm),
      ].map((match) => match[1]);

      for (const specifier of specifiers) {
        if (resolveRelative(file, specifier)) continue;
        missing.push(`${path.relative(root, file)} imports "${specifier}", which is not on disk`);
      }
    }
    assert.deepEqual(missing, [], missing.join("\n"));
  });
});

describe("routes and links", () => {
  const appPath = path.join(srcDir, "App.tsx");
  const app = readFileSync(appPath, "utf8");

  /** Every component named in a `element={<Name />}` position. */
  const routed = [...app.matchAll(/element=\{<([A-Z][A-Za-z0-9_]*)\s*\/?>/g)].map((m) => m[1]);
  /** Every route path the router declares, normalised to a leading slash. */
  const declared = new Set(
    [...app.matchAll(/<Route\s+path="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((p) => p !== "*")
      .map((p) => (p.startsWith("/") ? p : `/${p}`))
  );
  declared.add("/");

  test("every routed component is imported", () => {
    const imported = new Set(
      [...app.matchAll(/import\s*\{([^}]+)\}\s*from/g)]
        .flatMap((m) => m[1].split(",").map((name) => name.trim().split(/\s+as\s+/).pop()))
    );
    const orphans = routed.filter((name) => !imported.has(name));
    assert.deepEqual(orphans, [], `routed but never imported: ${orphans.join(", ")}`);
  });

  test("the router declares more than one page", () => {
    // A guard against a regex that silently stops matching after a refactor.
    assert.ok(declared.size > 2, `only found routes: ${[...declared].join(", ")}`);
    assert.ok(routed.length > 2, `only found routed components: ${routed.join(", ")}`);
  });

  test("every internal link points at a route the router serves", () => {
    const broken = [];
    for (const file of sourceFiles()) {
      const text = readFileSync(file, "utf8");
      const internal = [
        ...text.matchAll(/\bto="(\/[^"#?]*)"/g),
        // A raw `href` to an internal path reloads the whole bundle instead of routing,
        // and on a static host it only works because of a 404 fallback. Both are caught.
        ...text.matchAll(/\bhref="(\/[^"#?]*)"/g),
      ].map((m) => m[1]);

      for (const link of internal) {
        const normalised = link.length > 1 && link.endsWith("/") ? link.slice(0, -1) : link;
        if (declared.has(normalised)) continue;
        broken.push(`${path.relative(root, file)} links to "${link}", which is not a route`);
      }
    }
    assert.deepEqual(broken, [], broken.join("\n"));
  });
});

describe("the client list is stated once", () => {
  test("no file hand-types the MCP client list beside the shared constant", () => {
    const data = readFileSync(path.join(srcDir, "data.ts"), "utf8");
    assert.match(data, /export const SUPPORTED_MCP_CLIENTS/, "data.ts must own the list");

    // The names drift the moment two copies exist, and a stale client list on a product
    // page is the metadata inconsistency a store flags.
    const offenders = sourceFiles()
      .filter((file) => path.basename(file) !== "data.ts")
      .filter((file) => /Claude Code\/Desktop, Cursor/.test(readFileSync(file, "utf8")))
      .map((file) => path.relative(root, file));
    assert.deepEqual(offenders, [], `hand-typed copies of the client list: ${offenders.join(", ")}`);
  });
});

/**
 * The menu, checked against the router.
 *
 * `navItems` and the `<Route>` list are two hand-maintained descriptions of the same set
 * of pages. A nav entry pointing at a path the router does not serve renders a menu item
 * that lands on the catch-all redirect, which looks like the site losing the page rather
 * than like a typo. Renaming a route is exactly when this happens — `/chrome` became
 * `/extensions` because the label undersold a product that ships for six browsers.
 */
describe("the navigation matches the router", () => {
  const app = readFileSync(path.join(srcDir, "App.tsx"), "utf8");
  const data = readFileSync(path.join(srcDir, "data.ts"), "utf8");

  const routes = new Set(
    [...app.matchAll(/<Route\s+path="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((p) => p !== "*")
      .map((p) => (p.startsWith("/") ? p : `/${p}`))
  );
  routes.add("/");

  const navBlock = data.match(/export const navItems: NavItem\[\] = \[([\s\S]*?)\n\];/);
  const nav = [...(navBlock?.[1] ?? "").matchAll(/\{\s*path:\s*"([^"]+)",\s*label:\s*"([^"]+)"/g)]
    .map((m) => ({ path: m[1], label: m[2] }));

  test("there is a menu to check", () => {
    assert.ok(nav.length >= 4, `only parsed ${nav.length} nav item(s)`);
  });

  test("every menu entry points at a route the router serves", () => {
    const broken = nav.filter((item) => !routes.has(item.path));
    assert.deepEqual(
      broken.map((b) => `${b.label} -> ${b.path}`),
      [],
      "menu entries with no route behind them",
    );
  });

  test("every page the router serves is reachable from the menu, or is a redirect", () => {
    // A page nobody links to is a page nobody finds. Redirect-only paths are exempt:
    // they exist to keep an old published URL working, not to appear in the menu.
    const redirects = new Set(
      [...app.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<Navigate/g)]
        .map((m) => (m[1].startsWith("/") ? m[1] : `/${m[1]}`))
    );
    const inMenu = new Set(nav.map((item) => item.path));
    const orphans = [...routes].filter((route) => !inMenu.has(route) && !redirects.has(route));
    assert.deepEqual(orphans, [], `routes with no way to reach them: ${orphans.join(", ")}`);
  });

  test("the menu names what we actually publish", () => {
    const labels = nav.map((item) => item.label);
    // "Chrome" named one browser for an extension that ships for six, and skills are a
    // separate product from the extension and the server.
    assert.ok(!labels.includes("Chrome"), "the menu still says Chrome, which undersells a six-browser extension");
    assert.ok(labels.some((l) => /extension/i.test(l)), "nothing in the menu leads to the extensions");
    assert.ok(labels.some((l) => /skill/i.test(l)), "nothing in the menu leads to the agent skills");
  });
});

describe("every external link a visitor opens in a new tab is reverse-tabnabbing safe", () => {
  test("no target=\"_blank\" without noopener/noreferrer — anywhere in src", () => {
    const unsafe = [];
    for (const file of sourceFiles()) {
      const src = readFileSync(file, "utf8");
      for (const m of src.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
        if (!/rel="[^"]*(noopener|noreferrer)[^"]*"/.test(m[0])) {
          unsafe.push(`${path.relative(root, file)}:${src.slice(0, m.index).split("\n").length}`);
        }
      }
    }
    assert.deepEqual(unsafe, [], "external links that can hijack the opener tab");
  });

  test("every external href is https — a plaintext link leaks the referer", () => {
    const plain = [];
    for (const file of sourceFiles()) {
      const src = readFileSync(file, "utf8");
      for (const m of src.matchAll(/href="(http:[^"]+)"/g)) {
        // localhost is fine — a dev target.
        if (!m[1].startsWith("http://localhost") && !m[1].startsWith("http://127.")) {
          plain.push(`${path.relative(root, file)} -> ${m[1]}`);
        }
      }
    }
    assert.deepEqual(plain, [], "http:// links to the open internet");
  });
});

describe("the theme control is the triad, and resolves every state", () => {
  test("light, dark and auto are all offered — a two-way toggle strands a user", () => {
    const data = readFileSync(path.join(srcDir, "data.ts"), "utf8");
    for (const v of ["light", "dark", "auto"]) {
      assert.ok(data.includes(`value: "${v}"`), `theme option ${v} missing — the toggle lost a state`);
    }
    // auto resolves against the OS rather than silently picking one.
    assert.match(data, /resolveTheme[\s\S]*preference === "auto"[\s\S]*mediaQuery\.matches/, "auto does not read the OS preference");
  });
});

test("the homepage constellation lists every product, Sitesmith included, with real connections", () => {
  const data = readFileSync(path.join(root, "src/constellationData.ts"), "utf8");
  for (const id of ["t3rnel-browser", "mcp-bridge", "wavepay", "agent-os", "marketplace", "market-pulse", "sitesmith", "batika", "power-testing"]) {
    assert.match(data, new RegExp(`id: "${id}"`), `${id} is on the constellation`);
  }
  const block = data.slice(data.indexOf('id: "sitesmith"'));
  const connections = [...block.slice(block.indexOf("connections: [")).split("]")[0].matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);
  assert.ok(connections.length >= 4);
  for (const id of connections) assert.match(data, new RegExp(`id: "${id}"`), `Sitesmith connects to ${id}, which exists`);
});

test("tentacle endpoints are measured against the edge layer, not the outer container", () => {
  const source = readFileSync(path.join(root, "src/components/Constellation.tsx"), "utf8");
  assert.match(source, /const layer = edgesRef\.current/, "the edge layer is the measuring box");
  assert.doesNotMatch(source, /const box = container\.getBoundingClientRect\(\)/, "the outer container's box is inset from the SVG and misplaces every line");
});

test("the constellation panel has a light theme: it does not stay black on the light page", () => {
  const css = readFileSync(path.join(root, "src/styles.css"), "utf8");
  for (const selector of [".constellation-hero {", ".constellation-hero-content h1", ".node-trigger {", ".node-popup {", ".tentacle-edge", ".base-edges", ".constellation-card {"]) {
    assert.ok(css.includes(`:root[data-theme="light"] ${selector}`), `light mode restyles ${selector.trim()}`);
  }
});

describe("the sitemap advertises the URLs that serve", () => {
  const routes = Object.keys(JSON.parse(readFileSync(path.join(root, "seo-routes.json"), "utf8")));
  const locs = [...readFileSync(path.join(root, "public", "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  test("every sitemap URL is the slash form GitHub Pages serves, with no redirect to follow", () => {
    const bare = locs.filter((loc) => !loc.endsWith("/"));
    assert.deepEqual(bare, [], `these 301 to their slash form and so must not be listed: ${bare.join(", ")}`);
  });

  test("every sitemap URL is a prerendered route, and every prerendered route is in the sitemap", () => {
    const fromRoutes = routes.map((route) => `https://t3ratech.co.zw${route === "/" ? "" : route}/`).sort();
    assert.deepEqual([...locs].sort(), fromRoutes);
  });

  test("the prerenderer and the client router canonicalise to the same slash form", () => {
    assert.match(readFileSync(path.join(root, "scripts", "postbuild.js"), "utf8"), /\$\{SITE\}\$\{route\}\//);
    assert.match(readFileSync(path.join(srcDir, "Seo.tsx"), "utf8"), /\$\{SITE\}\$\{key\}\//);
  });
});

// ISSUE-929: brand colours meant for dark cards were used as text on white ones.
describe("text on the light product cards", () => {
  const css = readFileSync(path.join(srcDir, "styles.css"), "utf8");
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const luminance = (c) =>
    c.map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);

  test("every brand colour reads at 4.5 to 1 or better on white", () => {
    const rule = /\[data-theme="light"\] \.constellation-card-tagline,[\s\S]*?color-mix\(in srgb, var\(--popup-color, #19a866\) (\d+)%, var\(--ink\)\)/.exec(css);
    assert.ok(rule, "the light cards must darken the brand colour");
    const share = Number(rule[1]) / 100;
    const ink = rgb(/--ink: (#[0-9a-f]{6})/.exec(css)[1]);
    const colours = new Set(readFileSync(path.join(srcDir, "constellationData.ts"), "utf8").match(/#[0-9a-fA-F]{6}/g));
    assert.ok(colours.size > 0);
    for (const colour of colours) {
      const mixed = rgb(colour).map((v, i) => v * share + ink[i] * (1 - share));
      const ratio = 1.05 / (luminance(mixed) + 0.05);
      assert.ok(ratio >= 4.5, `${colour} reads at ${ratio.toFixed(2)} to 1`);
    }
  });
});

// The same colours on the dark card: three of them were under 4.5 to 1.
describe("text on the dark product cards", () => {
  const css = readFileSync(path.join(srcDir, "styles.css"), "utf8");
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const luminance = (c) =>
    c.map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);

  test("every brand colour reads at 4.5 to 1 or better on the dark card", () => {
    const rule = /\n\.constellation-card-tagline,\n\.constellation-card \.popup-link,\n\.constellation-card \.popup-store \{\s*color: color-mix\(in srgb, var\(--popup-color, #19a866\) (\d+)%, var\(--ink\)\)/.exec(css);
    assert.ok(rule, "the dark cards must lighten the brand colour");
    const share = Number(rule[1]) / 100;
    const ink = rgb(/--ink: (#f[0-9a-f]{5})/.exec(css)[1]);
    const card = rgb("#101613");
    const colours = new Set(readFileSync(path.join(srcDir, "constellationData.ts"), "utf8").match(/#[0-9a-fA-F]{6}/g));
    for (const colour of colours) {
      const mixed = rgb(colour).map((v, i) => v * share + ink[i] * (1 - share));
      const ratio = (luminance(mixed) + 0.05) / (luminance(card) + 0.05);
      assert.ok(ratio >= 4.5, `${colour} reads at ${ratio.toFixed(2)} to 1`);
    }
  });
});
