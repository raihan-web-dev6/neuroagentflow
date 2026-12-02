
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { TavilySearch } from "@langchain/tavily";
import { z } from "zod";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

// ==========================================
// ENVIRONMENT
// ==========================================

const apiKey = process.env.TAVILY_API_KEY;

if (!apiKey) {
  throw new Error(
    "TAVILY_API_KEY is missing. Check your .env.local file."
  );
}

// ==========================================
// MCP SERVER
// ==========================================

const server = new McpServer({
  name: "automate-ai-server",
  version: "1.0.0",
});

// ==========================================
// TAVILY SEARCH
// ==========================================

const tavilySearch = new TavilySearch({
  maxResults: 3,
  topic: "general",
  searchDepth: "basic",
  includeImages: true,
  includeImageDescriptions: true,
});

// ==========================================
// IMAGE TYPE
// ==========================================

interface TavilyImage {
  url: string;
  description?: string;
}

// ==========================================
// NORMALIZE IMAGE RESULTS
// ==========================================

const extractImages = (images: unknown): TavilyImage[] => {
  if (!Array.isArray(images)) {
    return [];
  }

  const formattedImages: TavilyImage[] = [];

  for (const item of images) {
    let url = "";
    let description: string | undefined;

    if (typeof item === "string") {
      url = item;
    } else if (item && typeof item === "object") {
      const image = item as {
        url?: unknown;
        image_url?: unknown;
        description?: unknown;
      };

      if (typeof image.url === "string") {
        url = image.url;
      } else if (typeof image.image_url === "string") {
        url = image.image_url;
      }

      if (typeof image.description === "string") {
        description = image.description;
      }
    }

    if (!url) continue;

    // Validate image URL.
    try {
      const parsedUrl = new URL(url);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        continue;
      }
    } catch {
      continue;
    }

    // Avoid duplicates.
    if (
      formattedImages.some(
        (image) => image.url === url
      )
    ) {
      continue;
    }

    formattedImages.push({
      url,
      description,
    });

    // Maximum two images.
    if (formattedImages.length >= 2) {
      break;
    }
  }

  return formattedImages;
};

// ==========================================
// WEB SEARCH TOOL
// ==========================================

server.registerTool(
  "web-search",
  {
    description:
      "Search the web for current information, tutorials, documentation, news, and relevant images. Returns search results with titles, URLs, content, and up to two image URLs when available.",

    inputSchema: z.object({
      query: z
        .string()
        .min(1)
        .describe("The search query to search for on the web."),
    }),
  },

  async ({ query }) => {
    try {
      // Execute Tavily search.
      const results = await tavilySearch.invoke({
        query,
      });

      // ==========================================
      // TAVILY RESPONSE
      // ==========================================

      const searchData = results as {
        answer?: string;

        images?: unknown;

        results?: Array<{
          title?: string;
          url?: string;
          content?: string;
          score?: number;
        }>;
      };

      // ==========================================
      // EXTRACT IMAGES
      // ==========================================

      const images = extractImages(searchData.images);

      console.error(
        `Tavily images received: ${images.length}`
      );

      if (images.length > 0) {
        console.error(
          "Image URLs:",
          images.map((image) => image.url)
        );
      }

      // ==========================================
      // FORMAT SEARCH RESULTS
      // ==========================================

      const formattedResults = {
        answer:
          searchData.answer?.slice(0, 700) || undefined,

        results: (searchData.results || [])
          .slice(0, 3)
          .map((result) => ({
            title: result.title || "",
            url: result.url || "",
            content: result.content?.slice(0, 900) || "",
            score: result.score,
          })),

        // IMPORTANT:
        // Preserve image URLs for the agent graph.
        images,
      };

      // ==========================================
      // RESPONSE
      // ==========================================

      const responseText = JSON.stringify(
        formattedResults
      ).slice(0, 4500);

      console.error(
        `Web search completed. Response size: ${responseText.length} characters.`
      );

      console.error(
        `Images included in MCP response: ${images.length}`
      );

      return {
        content: [
          {
            type: "text" as const,
            text: responseText,
          },
        ],
      };
    } catch (error) {
      console.error("Tavily search error:", error);

      return {
        isError: true,
        content: [
          {
            type: "text" as const,
            text: "Web search failed. Please try again later.",
          },
        ],
      };
    }
  }
);

// ==========================================
// START MCP SERVER
// ==========================================

const main = async () => {
  const transport = new StdioServerTransport();

  await server.connect(transport);

  console.error("MCP server started successfully.");
};

main().catch((error) => {
  console.error("MCP server error:", error);
  process.exit(1);
});
