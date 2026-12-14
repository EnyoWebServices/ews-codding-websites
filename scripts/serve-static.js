const fs = require("node:fs/promises");
const http = require("node:http");
const path = require("node:path");

const root = path.resolve(__dirname, "..", "out");
const port = process.env.PORT ? Number(process.env.PORT) : 3000;
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`Invalid PORT: ${process.env.PORT}`);
}

http.createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }

  const pageDataPath = pathname.match(/^(.+\/)(__next(?:\.[^/]+)*)\.__PAGE__\.txt$/);
  if (pageDataPath) pathname = `${pageDataPath[1]}${pageDataPath[2]}/__PAGE__.txt`;

  let filePath = path.resolve(root, `.${pathname}`);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }

  try {
    const stat = await fs.stat(filePath);
    if (stat.isDirectory()) filePath = path.join(filePath, "index.html");
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Could not inspect requested file:", error);
      response.writeHead(500);
      response.end("Internal server error");
      return;
    }
  }

  let body;
  let status = 200;
  try {
    body = await fs.readFile(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Could not read requested file:", error);
      response.writeHead(500);
      response.end("Internal server error");
      return;
    }
    status = 404;
    try {
      body = await fs.readFile(path.join(root, "404.html"));
      filePath = path.join(root, "404.html");
    } catch (notFoundError) {
      if (notFoundError.code !== "ENOENT") {
        console.error("Could not read 404 page:", notFoundError);
        response.writeHead(500);
        response.end("Internal server error");
        return;
      }
      body = Buffer.from("Not found");
      response.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
      response.end(request.method === "HEAD" ? undefined : body);
      return;
    }
  }

  response.writeHead(status, {
    "Content-Type": contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(request.method === "HEAD" ? undefined : body);
}).listen(port, "0.0.0.0", () => {
  console.log(`Serving ${root} on http://0.0.0.0:${port}`);
});
