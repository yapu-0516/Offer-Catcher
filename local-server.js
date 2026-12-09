"use strict";

const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");

const HOST = "127.0.0.1";
const ROOT = __dirname;
try {
  process.loadEnvFile(path.join(ROOT, ".env.local"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
const PORT = Number(process.env.PORT || 4173);
const UPSTREAM_BASE = String(process.env.AI_UPSTREAM_BASE_URL || "https://api.openai.com/v1")
  .trim()
  .replace(/\/+$/, "");
const UPSTREAM_API_KEY = (process.env.AI_UPSTREAM_API_KEY || "").trim();

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".md": "text/markdown; charset=utf-8",
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  });
  response.end(JSON.stringify(payload));
}

function proxyAiRequest(request, response) {
  let body = "";
  request.on("data", (chunk) => {
    body += chunk;
    if (body.length > 2 * 1024 * 1024) {
      request.destroy();
    }
  });
  request.on("end", () => {
    // 服务端 Key 优先：启动脚本设置 AI_UPSTREAM_API_KEY 后，浏览器无需再存 Key。
    const authorization = UPSTREAM_API_KEY
      ? "Bearer " + UPSTREAM_API_KEY
      : request.headers.authorization || "";
    if (!authorization) {
      sendJson(response, 401, { error: { message: "缺少 API Key" } });
      return;
    }

    let upstreamUrl;
    try {
      upstreamUrl = new URL(UPSTREAM_BASE + "/chat/completions");
    } catch (error) {
      sendJson(response, 500, {
        error: { message: "AI_UPSTREAM_BASE_URL 不是有效地址" },
      });
      return;
    }

    const transport = upstreamUrl.protocol === "http:" ? http : https;
    const upstream = transport.request(
      upstreamUrl,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authorization,
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (upstreamResponse) => {
        response.writeHead(upstreamResponse.statusCode || 502, {
          "Content-Type":
            upstreamResponse.headers["content-type"] || "application/json; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
        });
        upstreamResponse.pipe(response);
      }
    );

    upstream.on("error", (error) => {
      sendJson(response, 502, {
        error: { message: "上游 AI 请求失败：" + error.message },
      });
    });
    upstream.setTimeout(90000, () => {
      upstream.destroy(new Error("上游 AI 请求超时"));
    });
    upstream.end(body);
  });
}

function serveStatic(request, response) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch (error) {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }

  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.resolve(ROOT, "." + requestedPath);
  const relative = path.relative(ROOT, filePath);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.stat(filePath, (error, stat) => {
    if (error || !stat.isFile()) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    response.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    fs.createReadStream(filePath).pipe(response);
  });
}

const server = http.createServer((request, response) => {
  if (request.method === "OPTIONS") {
    response.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
    });
    response.end();
    return;
  }
  if (request.method === "POST" && request.url === "/api/ai/chat/completions") {
    proxyAiRequest(request, response);
    return;
  }
  if (request.method === "GET" && request.url === "/api/ai/status") {
    response.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    });
    response.end(
      JSON.stringify({ serverKey: Boolean(UPSTREAM_API_KEY), upstream: UPSTREAM_BASE })
    );
    return;
  }
  if (request.method === "GET" || request.method === "HEAD") {
    serveStatic(request, response);
    return;
  }
  response.writeHead(405);
  response.end("Method not allowed");
});

server.listen(PORT, HOST, () => {
  console.log("OfferCatcher 本地服务器已启动");
  console.log("页面地址: http://" + HOST + ":" + PORT + "/");
  console.log("AI 接口地址填写: http://" + HOST + ":" + PORT + "/api/ai");
  console.log("上游接口: " + UPSTREAM_BASE);
  console.log(
    UPSTREAM_API_KEY
      ? "服务端 API Key 已启用（AI_UPSTREAM_API_KEY），浏览器内无需再填 Key。"
      : "未设置 AI_UPSTREAM_API_KEY，API Key 需在浏览器内填写。"
  );
  console.log("关闭此窗口即可停止服务器。");
});

server.on("error", (error) => {
  console.error("启动失败:", error.message);
  process.exitCode = 1;
});
