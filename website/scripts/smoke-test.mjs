import http from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");
const requiredRoutes = ["/", "/privacy", "/support", "/terms", "/impressum",
  "/uk", "/uk/privacy", "/uk/support", "/uk/terms", "/uk/impressum",
  "/de", "/de/privacy", "/de/support", "/de/terms", "/de/impressum",
];
const requiredFiles = [
  "index.html",
  "privacy/index.html",
  "support/index.html",
  "terms/index.html",
  "impressum/index.html",
  "uk/index.html",
  "uk/privacy/index.html",
  "uk/support/index.html",
  "uk/terms/index.html",
  "uk/impressum/index.html",
  "de/index.html",
  "de/privacy/index.html",
  "de/support/index.html",
  "de/terms/index.html",
  "de/impressum/index.html",
  "assets/styles.css",
  "assets/site.js",
  "assets/app-icon.png",
  "favicon.png",
  "site.webmanifest",
  "robots.txt",
  "sitemap.xml",
];
const forbiddenPatterns = [
  /10,?000\+?\s+users/i,
  /fake\s+review/i,
  /fake\s+testimonial/i,
  /download\s+apk/i,
  /movashield\.de/i,
  /Get it on Google Play/i,
];

await assertFilesExist();
await assertHtmlInvariants();
await assertPrivacyPolicyInvariants();
await assertRoutesServe();
console.log("Website smoke test passed.");

async function assertFilesExist() {
  await Promise.all(
    requiredFiles.map(async (relativePath) => {
      const fullPath = path.join(distDir, relativePath);
      const stats = await fs.stat(fullPath);
      if (!stats.isFile()) {
        throw new Error(`Expected file: ${relativePath}`);
      }
    }),
  );
}

async function assertHtmlInvariants() {
  const htmlFiles = requiredFiles.filter((file) => file.endsWith(".html"));
  for (const relativePath of htmlFiles) {
    const content = await fs.readFile(path.join(distDir, relativePath), "utf8");
    assertIncludes(content, "https://shortsblockerkids.de", relativePath);
    assertIncludes(content, "support@shortsblockerkids.de", relativePath);
    assertIncludes(content, "Valerii Serputko", relativePath);
    if (relativePath.startsWith("de/")) {
      assertIncludes(content, '<html lang="de">', relativePath);
      assertIncludes(content, "Bald bei Google Play", relativePath);
      assertLocalizedPage(content, relativePath, "1. November 2026");
    } else if (relativePath.startsWith("uk/")) {
      assertIncludes(content, '<html lang="uk">', relativePath);
      assertIncludes(content, "Незабаром у Google Play", relativePath);
      assertLocalizedPage(content, relativePath, "1 листопада 2026");
    } else {
      assertIncludes(content, "Coming soon on Google Play", relativePath);
    }
    assertIncludes(content, 'data-website-id="4ff07abe-2e09-47e5-8680-87d52fb48cd1"', relativePath);
    if (["impressum/index.html", "de/impressum/index.html", "uk/impressum/index.html"].includes(relativePath)) {
      assertIncludes(content, "§ 5 DDG", relativePath);
      assertIncludes(content, "c/o Autorenglück #78304", relativePath);
      assertIncludes(content, "02977 Hoyerswerda", relativePath);
    }
    forbiddenPatterns.forEach((pattern) => {
      if (pattern.test(content)) {
        throw new Error(`Forbidden pattern ${pattern} in ${relativePath}`);
      }
    });
  }
}

function assertLocalizedPage(content, relativePath, privacyDate) {
  const suffix = relativePath.slice(2, -"/index.html".length);
  for (const [lang, route] of [["en", suffix || "/"], ["uk", "/uk" + suffix], ["de", "/de" + suffix]]) {
    assertIncludes(content, `href="${route}" hreflang="${lang}"`, relativePath);
    const url = "https://shortsblockerkids.de" + (route === "/" ? "" : route);
    assertIncludes(content, `hreflang="${lang}" href="${url}"`, relativePath);
  }
  assertIncludes(content, `hreflang="x-default" href="https://shortsblockerkids.de${suffix}"`, relativePath);
  if (suffix === "/impressum") {
    assertIncludes(content, "§ 18 Abs. 2 MStV", relativePath);
  }
  if (suffix === "/privacy") {
    assertIncludes(content, privacyDate, relativePath);
    assertIncludes(content, "Umami", relativePath);
    assertIncludes(content, "stats.deutschmit.de", relativePath);
    assertIncludes(content, "Device Admin Tamper Protection", relativePath);
  }
}

async function assertPrivacyPolicyInvariants() {
  const relativePath = "privacy/index.html";
  const content = await fs.readFile(path.join(distDir, relativePath), "utf8");
  assertIncludes(content, "Last updated: November 1, 2026", relativePath);
  assertIncludes(content, "Website Statistics", relativePath);
  assertIncludes(content, "Device Admin Tamper Protection", relativePath);
}

async function assertRoutesServe() {
  const server = http.createServer(async (request, response) => {
    try {
      const filePath = routeToFilePath(request.url ?? "/");
      const content = await fs.readFile(filePath);
      response.writeHead(200, {
        "Content-Type": contentType(filePath),
      });
      response.end(content);
    } catch {
      response.writeHead(404);
      response.end("Not found");
    }
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : 0;

  try {
    for (const route of requiredRoutes) {
      const response = await fetch(`http://127.0.0.1:${port}${route}`);
      if (!response.ok) {
        throw new Error(`${route} returned HTTP ${response.status}`);
      }
      const body = await response.text();
      assertIncludes(body, "Shorts Blocker Kids", route);
    }
  } finally {
    server.close();
  }
}

function routeToFilePath(route) {
  const cleanRoute = route.split("?")[0].replace(/\/+$/, "") || "/";
  if (cleanRoute === "/") {
    return path.join(distDir, "index.html");
  }
  return path.join(distDir, cleanRoute.slice(1), "index.html");
}

function assertIncludes(content, expected, fileName) {
  if (!content.includes(expected)) {
    throw new Error(`${fileName} does not include ${expected}`);
  }
}

function contentType(filePath) {
  if (filePath.endsWith(".css")) {
    return "text/css; charset=utf-8";
  }
  if (filePath.endsWith(".js")) {
    return "application/javascript; charset=utf-8";
  }
  if (filePath.endsWith(".png")) {
    return "image/png";
  }
  return "text/html; charset=utf-8";
}
