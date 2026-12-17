
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({
    name: "SoulTune Vibes",
    version: "1.0.0"
  });

  server.registerTool(
    "hello",
    {
      description: "Test the SoulTune Vibes MCP server",
      inputSchema: {
        name: z.string().optional()
      }
    },
    async ({ name }) => ({
      content: [{
        type: "text",
        text: `Hello ${name ?? "SoulTune Vibes"}! MCP server is working.`
      }]
    })
  );

  return server;
}

const handler = createMcpHandler(createServer);

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext) {
    return handler(request, env, ctx);
  }
};
