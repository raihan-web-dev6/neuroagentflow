
export const INSTAGRAM_GRAPH_VERSION =
  process.env.INSTAGRAM_GRAPH_VERSION || "v23.0";

export const INSTAGRAM_GRAPH_URL =
  `https://graph.facebook.com/${INSTAGRAM_GRAPH_VERSION}`;

export const INSTAGRAM_AUTH_URL =
  `https://www.facebook.com/${INSTAGRAM_GRAPH_VERSION}/dialog/oauth`;
