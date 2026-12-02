
import { randomBytes } from "crypto";
import { cookies } from "next/headers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import connectDB from "@/lib/db";
import Integration from "@/models/Integration";
import {
  INSTAGRAM_AUTH_URL,
  INSTAGRAM_GRAPH_URL,
} from "@/lib/instagram";

const STATE_COOKIE = "instagram_oauth_state";

function getInstagramConfig() {
  const appId = process.env.META_APP_ID;
  const appSecret = process.env.META_APP_SECRET;
  const redirectUri = process.env.INSTAGRAM_REDIRECT_URI;
  const configId = process.env.INSTAGRAM_CONFIG_ID;

  if (!appId || !appSecret || !redirectUri || !configId) {
    throw new Error("Instagram environment variables are missing.");
  }

  return { appId, appSecret, redirectUri, configId };
}

async function requireUser() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  return session.user.id;
}

async function graphGet(path: string, params: Record<string, string>) {
  const url = new URL(`${INSTAGRAM_GRAPH_URL}/${path}`);

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const response = await fetch(url.toString(), {
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok || data.error) {
    throw new Error(
      data.error?.message || "Instagram Graph API request failed."
    );
  }

  return data;
}

export async function createInstagramConnectUrl() {
  await requireUser();

  const { appId, redirectUri, configId } = getInstagramConfig();
  const state = randomBytes(32).toString("hex");

  const cookieStore = await cookies();

  cookieStore.set(STATE_COOKIE, state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });

  const url = new URL(INSTAGRAM_AUTH_URL);

  url.searchParams.set("client_id", appId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("config_id", configId);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("state", state);

  return url.toString();
}

export async function completeInstagramConnection(
  code: string,
  returnedState: string
) {
  const userId = await requireUser();
  const cookieStore = await cookies();

  const savedState = cookieStore.get(STATE_COOKIE)?.value;

  cookieStore.delete(STATE_COOKIE);

  if (!savedState || savedState !== returnedState) {
    throw new Error("Invalid Instagram OAuth state.");
  }

  const { appId, appSecret, redirectUri } = getInstagramConfig();

  // Exchange authorization code for a short-lived user token.
  const shortToken = await graphGet("oauth/access_token", {
    client_id: appId,
    client_secret: appSecret,
    redirect_uri: redirectUri,
    code,
  });

  if (!shortToken.access_token) {
    throw new Error("Could not obtain Instagram access token.");
  }

  // Exchange for a long-lived user token.
  const longToken = await graphGet("oauth/access_token", {
    grant_type: "fb_exchange_token",
    client_id: appId,
    client_secret: appSecret,
    fb_exchange_token: shortToken.access_token,
  });

  const userAccessToken = longToken.access_token;

  if (!userAccessToken) {
    throw new Error("Could not obtain long-lived access token.");
  }

  // Find the Facebook Pages and linked Instagram accounts.
  const pages = await graphGet("me/accounts", {
    fields:
      "id,name,access_token,instagram_business_account{id,username}",
    access_token: userAccessToken,
  });

  const connectedPage = pages.data?.find(
    (page: any) => page.instagram_business_account?.id && page.access_token
  );

  if (!connectedPage) {
    throw new Error(
      "No Instagram Professional account found. Connect a Business or Creator Instagram account to a Facebook Page and try again."
    );
  }

  const instagramAccount = connectedPage.instagram_business_account;

  // Get granted permissions for this user.
  const permissionData = await graphGet("me/permissions", {
    access_token: userAccessToken,
  });

  const grantedScopes = (permissionData.data || [])
    .filter((item: any) => item.status === "granted")
    .map((item: any) => item.permission);

  await connectDB();

  // Save the Page access token because it is used for Instagram Graph API calls.
  const integration = await Integration.findOneAndUpdate(
    {
      userId,
      provider: "instagram",
      service: "instagram",
      providerAccountId: instagramAccount.id,
    },
    {
      $set: {
        accessToken: connectedPage.access_token,
        email: undefined,
        username: instagramAccount.username,
        displayName: connectedPage.name,
        scope: grantedScopes,
        status: "connected",
        connectedAt: new Date(),
        expiresAt: longToken.expires_in
          ? new Date(Date.now() + longToken.expires_in * 1000)
          : undefined,
        metadata: {
          instagramAccountId: instagramAccount.id,
          instagramUsername: instagramAccount.username,
          facebookPageId: connectedPage.id,
          facebookPageName: connectedPage.name,
          facebookUserId: shortToken.user_id,
        },
      },
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
    }
  );

  return {
    username: integration.username,
    displayName: integration.displayName,
  };
}

export async function disconnectInstagram() {
  const userId = await requireUser();

  await connectDB();

  await Integration.deleteMany({
    userId,
    provider: "instagram",
    service: "instagram",
  });

  return { success: true };
}
