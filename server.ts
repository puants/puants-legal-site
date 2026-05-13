import { file } from "bun";
import { join, extname, normalize } from "node:path";

const PORT = Number(process.env.PORT ?? 3000);
const ROOT = join(import.meta.dir, "public");

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

function resolvePath(pathname: string): string {
  const decoded = decodeURIComponent(pathname);
  let p = normalize(decoded).replace(/^\/+/, "");
  if (p === "" || p.endsWith("/")) p = `${p}index.html`;
  // Pretty URLs: /terms -> /terms.html
  if (!extname(p)) p = `${p}.html`;
  return join(ROOT, p);
}

Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/healthz") return new Response("ok");

    const fsPath = resolvePath(url.pathname);
    if (!fsPath.startsWith(ROOT)) return new Response("forbidden", { status: 403 });

    const f = file(fsPath);
    if (!(await f.exists())) {
      const notFound = file(join(ROOT, "404.html"));
      if (await notFound.exists()) {
        return new Response(notFound, {
          status: 404,
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      }
      return new Response("Not found", { status: 404 });
    }

    const type = MIME[extname(fsPath).toLowerCase()] ?? "application/octet-stream";
    return new Response(f, {
      headers: {
        "content-type": type,
        "cache-control": "public, max-age=300",
      },
    });
  },
});

console.log(`Legal site listening on :${PORT}`);
