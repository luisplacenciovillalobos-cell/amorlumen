/* =========================================================
   WebMCP: tools the homepage offers to AI agents running in the visitor's
   browser (navigator.modelContext). Browsers without WebMCP skip all of this.

   - get_organization_info is registered by a tiny inline <head> script
     (WEBMCP_BOOTSTRAP, added in src/routes/index.tsx), so it exists on page
     load whether or not the React app and its animations start.
   - send_contact_message is declarative: the contact form in index.tsx
     carries toolname / tooldescription attributes, and interactions.ts
     answers agent-invoked submits with SubmitEvent.respondWith().
   ========================================================= */

const INFO_TOOL = {
  name: "get_organization_info",
  title: "About AmorLumen Foundation",
  description:
    "Returns the AmorLumen Foundation homepage as Markdown: mission, workshop programs, team, impact, partner schools, how to get involved, donation bank details and contact information.",
  inputSchema: { type: "object", properties: {} },
  annotations: { readOnlyHint: true },
};

export const WEBMCP_BOOTSTRAP = `(function () {
  try {
    var mc = navigator.modelContext;
    if (!mc || typeof mc.registerTool !== "function") return;
    var tool = ${JSON.stringify(INFO_TOOL)};
    tool.execute = function () {
      return fetch("/index.md", { headers: { Accept: "text/markdown" } })
        .then(function (r) { return r.text(); })
        .then(function (text) { return { content: [{ type: "text", text: text }] }; });
    };
    mc.registerTool(tool);
  } catch (e) { /* WebMCP unavailable or tool already registered */ }
})();`.replace(/</g, "\\u003c");

/* Declarative WebMCP attributes (not yet in React's types). */
declare module "react" {
  interface HTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolparamdescription?: string;
  }
}

/** A submit started by an AI agent through a declarative WebMCP form. */
export type AgentSubmitEvent = SubmitEvent & {
  agentInvoked?: boolean;
  respondWith?: (result: Promise<unknown>) => void;
};

export const CONTACT_TOOL = {
  name: "send_contact_message",
  description:
    "Send a message to the AmorLumen Foundation team; they reply by email. Use it to invite them to a school, ask about partnerships or donations, or ask a question. Only send what the user asked you to send, and confirm the final text with them first.",
};
