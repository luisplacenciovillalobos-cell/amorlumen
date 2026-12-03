/* =========================================================
   Agent-facing endpoints, answered before TanStack Start sees the request:
     GET  /llms.txt                           site summary for LLMs
     GET  /index.md  (or / with Accept: text/markdown)   homepage as Markdown
     GET  /.well-known/mcp/server-card.json   MCP Server Card (SEP-1649)
     POST /mcp                                 read-only MCP server (Streamable HTTP, JSON responses)
   decorateHomepage() adds the RFC 8288 Link header to the HTML homepage.
   Static files (robots.txt, sitemap.xml) live in /public.
   ========================================================= */
import {
  MCP_LATEST_PROTOCOL,
  MCP_PROTOCOL_VERSIONS,
  MCP_SERVER,
  MCP_TOOLS,
  ORG,
  homeMarkdown,
  llmsTxt,
  mcpServerCard,
} from "./site/agent";

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type, accept, mcp-protocol-version, mcp-session-id",
  "access-control-expose-headers": "mcp-protocol-version",
};

export const HOME_LINK_HEADER = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
  '</.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"',
].join(", ");

const text = (body: string, type: string, extra: Record<string, string> = {}) =>
  new Response(body, {
    headers: {
      "content-type": `${type}; charset=utf-8`,
      "cache-control": "public, max-age=3600",
      ...CORS,
      ...extra,
    },
  });

/** True when the client asks for Markdown (browsers never send text/markdown). */
function wantsMarkdown(request: Request) {
  const accept = request.headers.get("accept") ?? "";
  return /(^|,)\s*text\/(markdown|x-markdown)\b/i.test(accept);
}

/** Answers agent endpoints; returns null for everything else. */
export async function handleAgentRequest(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;

  if (path === "/mcp") return handleMcp(request);

  if (method !== "GET" && method !== "HEAD") return null;

  if (path === "/llms.txt") return text(llmsTxt(), "text/plain");

  if (path === "/index.md") {
    return text(homeMarkdown(), "text/markdown", { link: '</>; rel="canonical"' });
  }

  if (path === "/" && wantsMarkdown(request)) {
    // Same URL serves HTML to browsers, so caches must key on Accept and not share this body.
    return text(homeMarkdown(), "text/markdown", {
      vary: "Accept",
      "cache-control": "private, no-store",
      "content-location": "/index.md",
      link: HOME_LINK_HEADER,
    });
  }

  if (path === "/.well-known/mcp/server-card.json" || path === "/.well-known/mcp.json") {
    return text(JSON.stringify(mcpServerCard(), null, 2), "application/json");
  }

  return null;
}

/** Adds the Link and Vary headers to the HTML homepage. */
export function decorateHomepage(request: Request, response: Response): Response {
  if (new URL(request.url).pathname !== "/") return response;
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return response;
  const headers = new Headers(response.headers);
  headers.append("link", HOME_LINK_HEADER);
  headers.append("vary", "Accept");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

/* ---------- MCP: stateless JSON-RPC over POST ---------- */
type RpcRequest = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
};

const rpcResult = (id: RpcRequest["id"], result: unknown) => ({
  jsonrpc: "2.0",
  id: id ?? null,
  result,
});
const rpcError = (id: RpcRequest["id"], code: number, message: string) => ({
  jsonrpc: "2.0",
  id: id ?? null,
  error: { code, message },
});

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...CORS, ...extra },
  });

async function handleMcp(request: Request): Promise<Response> {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (request.method !== "POST") {
    // No server-initiated stream and no sessions: only POST is supported.
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { allow: "POST, OPTIONS", ...CORS },
    });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json(rpcError(null, -32700, "Parse error"), 400);
  }

  const messages = Array.isArray(payload) ? payload : [payload];
  const replies = messages
    .map((m) => answerRpc(m as RpcRequest))
    .filter((r): r is NonNullable<typeof r> => r !== null);

  if (replies.length === 0) return new Response(null, { status: 202, headers: CORS });
  return json(Array.isArray(payload) ? replies : replies[0], 200, {
    "mcp-protocol-version": negotiatedVersion(request.headers.get("mcp-protocol-version")),
  });
}

function negotiatedVersion(requested: unknown) {
  return typeof requested === "string" && MCP_PROTOCOL_VERSIONS.includes(requested)
    ? requested
    : MCP_LATEST_PROTOCOL;
}

function answerRpc(msg: RpcRequest) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return rpcError(msg?.id ?? null, -32600, "Invalid Request");
  }
  const isNotification = msg.id === undefined;
  if (isNotification) return null; // notifications/initialized, notifications/cancelled, …

  switch (msg.method) {
    case "initialize":
      return rpcResult(msg.id, {
        protocolVersion: negotiatedVersion(msg.params?.["protocolVersion"]),
        capabilities: { tools: { listChanged: false } },
        serverInfo: MCP_SERVER,
        instructions: `Read-only information about ${ORG.name}. To contact the foundation, email ${ORG.email}.`,
      });
    case "ping":
      return rpcResult(msg.id, {});
    case "tools/list":
      return rpcResult(msg.id, {
        tools: MCP_TOOLS.map(({ name, title, description, inputSchema, annotations }) => ({
          name,
          title,
          description,
          inputSchema,
          annotations,
        })),
      });
    case "tools/call": {
      const tool = MCP_TOOLS.find((t) => t.name === msg.params?.["name"]);
      if (!tool) return rpcError(msg.id, -32602, `Unknown tool: ${String(msg.params?.["name"])}`);
      return rpcResult(msg.id, { content: [{ type: "text", text: tool.run() }], isError: false });
    }
    case "resources/list":
      return rpcResult(msg.id, { resources: [] });
    case "prompts/list":
      return rpcResult(msg.id, { prompts: [] });
    default:
      return rpcError(msg.id, -32601, `Method not found: ${msg.method}`);
  }
}
