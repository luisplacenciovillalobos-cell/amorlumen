/* =========================================================
   WebMCP: tools the homepage offers to AI agents running in the visitor's
   browser (navigator.modelContext). Browsers without WebMCP skip this.
   ========================================================= */
import { CONTACT_TOPICS, ORG, homeMarkdown, type ContactTopic } from "./agent";
import { sendContactMessage } from "./contact.functions";

type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean };
type WebMcpTool = {
  name: string;
  title?: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, boolean>;
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
};
type ModelContext = {
  registerTool: (
    tool: WebMcpTool,
    options?: { signal?: AbortSignal },
  ) => { unregister?: () => void } | void;
  unregisterTool?: (name: string) => void;
};

const reply = (text: string, isError = false): ToolResult => ({
  content: [{ type: "text", text }],
  isError,
});

const TOOLS: WebMcpTool[] = [
  {
    name: "get_organization_info",
    title: "About AmorLumen Foundation",
    description:
      "Returns the AmorLumen Foundation homepage as Markdown: mission, workshop programs, team, impact, partner schools, how to get involved, donation bank details and contact information.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => reply(homeMarkdown()),
  },
  {
    name: "send_contact_message",
    title: "Send a message to AmorLumen Foundation",
    description:
      "Sends a message to the AmorLumen Foundation team through the website's contact form; they reply by email. Use it to invite them to a school, ask about partnerships or donations, or ask a question. Only send what the user has asked you to send, and confirm the final text with them first.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "The sender's name", minLength: 1, maxLength: 120 },
        email: {
          type: "string",
          format: "email",
          description: "Email address the team should reply to",
          maxLength: 200,
        },
        topic: {
          type: "string",
          enum: Object.keys(CONTACT_TOPICS),
          description: `What the message is about: ${Object.entries(CONTACT_TOPICS)
            .map(([k, v]) => `${k} = ${v}`)
            .join("; ")}`,
        },
        message: {
          type: "string",
          description: "The message itself",
          minLength: 1,
          maxLength: 5000,
        },
      },
      required: ["name", "email", "topic", "message"],
    },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
    execute: async (input) => {
      const name = String(input["name"] ?? "").trim();
      const email = String(input["email"] ?? "").trim();
      const topic = String(input["topic"] ?? "other") as ContactTopic;
      const message = String(input["message"] ?? "").trim();
      if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
        return reply("A name, a valid email address and a message are all required.", true);
      }
      try {
        await sendContactMessage({
          data: {
            name,
            email,
            topic: CONTACT_TOPICS[topic] ?? CONTACT_TOPICS.other,
            language: "English (sent by an AI agent)",
            message,
          },
        });
        return reply(`Message sent. The AmorLumen team will reply to ${email}.`);
      } catch {
        return reply(`The message could not be sent. Please email ${ORG.email} directly.`, true);
      }
    },
  },
];

export function registerWebMcpTools(signal: AbortSignal) {
  const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
  if (!mc?.registerTool) return;
  for (const tool of TOOLS) {
    try {
      const handle = mc.registerTool(tool, { signal });
      signal.addEventListener("abort", () => {
        try {
          if (handle && typeof handle.unregister === "function") handle.unregister();
          else mc.unregisterTool?.(tool.name);
        } catch {
          /* already gone */
        }
      });
    } catch (err) {
      console.warn(`WebMCP: could not register ${tool.name}`, err);
    }
  }
}
