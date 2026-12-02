
import type { MetadataRoute } from "next";

const manifest = (): MetadataRoute.Manifest => {
  return {
    id: "/",
    name: "NeuroAgentFlow",
    short_name: "NeuroAgentFlow",
    description: "Build Agents. Automate Everything.",
    start_url: "/",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#030712",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
};

export default manifest;
