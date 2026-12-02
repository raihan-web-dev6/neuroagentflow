
import { MCPAdapter } from "@langchain/mcp-adapters";
import path from "node:path";
import { fileURLToPath } from "node:url";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const serverPath = path.join(dirname, "server.ts");

export const adapter = new MCPAdapter({
  servers: {
    automate: {
      transport: "stdio",
      command: process.execPath,
      args: ["--import", "tsx", serverPath],
    },
  },
});

export const getmcptools = async () => {
  const tools = await adapter.listTools();

  console.log(
    "Available MCP tools:",
    tools.map((tool) => tool.name)
  );

  return tools;
};
