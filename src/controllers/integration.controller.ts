
import { google } from "googleapis";
import { randomBytes } from "crypto";
import { cookies } from "next/headers";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { scopes } from "@/lib/google";
import connectDB from "@/lib/db";
import Integration from "@/models/Integration";

const createGoogleOAuthClient = () => {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );
};

// CONNECT GOOGLE
export const connectGoogleController = async () => {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return {
        success: false,
        message: "Unauthorized. Please login first.",
      };
    }

    const state = randomBytes(32).toString("hex");

    const cookieStore = await cookies();

    cookieStore.set("google_oauth_state", state, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 600,
    });

    const oauth2Client = createGoogleOAuthClient();

    const url = oauth2Client.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: scopes,
      state,
      include_granted_scopes: true,
    });

    return {
      success: true,
      url,
    };
  } catch (error) {
    console.error("Google Connect Error:", error);

    return {
      success: false,
      message: "Failed to generate Google authorization URL.",
    };
  }
};

// GOOGLE CALLBACK
export const googleCallbackController = async (
  code: string,
  returnedState: string
) => {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return {
        success: false,
        message: "Unauthorized. Please login again.",
      };
    }

    const cookieStore = await cookies();

    const savedState = cookieStore.get("google_oauth_state")?.value;

    if (!savedState || savedState !== returnedState) {
      return {
        success: false,
        message: "Invalid OAuth state. Please try again.",
      };
    }

    // Remove state after validation
    cookieStore.delete("google_oauth_state");

    await connectDB();

    const userId = session.user.id;

    const oauth2Client = createGoogleOAuthClient();

    // Exchange authorization code for tokens
    const { tokens } = await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    if (!tokens.access_token) {
      throw new Error("Google did not return an access token.");
    }

    // Get connected Google account information
    const profileResponse = await oauth2Client.request({
      url: "https://www.googleapis.com/oauth2/v3/userinfo",
    });

    const profile = profileResponse.data as {
      sub: string;
      email: string;
      name: string;
      picture?: string;
    };

    if (!profile.sub || !profile.email) {
      throw new Error("Unable to retrieve Google account information.");
    }

    const filter = {
      userId,
      provider: "google" as const,
      providerAccountId: profile.sub,
    };

    // Save Gmail and Calendar as separate integrations
    const services = ["gmail", "calendar"] as const;

    for (const service of services) {
      const serviceFilter = {
        ...filter,
        service,
      };

      let connection = await Integration.findOne(serviceFilter)
        .select("+accessToken +refreshToken");

      if (!connection) {
        connection = new Integration(serviceFilter);
      }

      connection.email = profile.email;
      connection.username = profile.email.split("@")[0];
      connection.displayName = profile.name;

      connection.accessToken = tokens.access_token;

      // Preserve an existing refresh token if Google doesn't return a new one
      if (tokens.refresh_token) {
        connection.refreshToken = tokens.refresh_token;
      }

      if (tokens.expiry_date) {
        connection.expiresAt = new Date(tokens.expiry_date);
      }

      connection.scope = tokens.scope
        ? tokens.scope.split(" ")
        : scopes;

      connection.status = "connected";

      if (!connection.connectedAt) {
        connection.connectedAt = new Date();
      }

      connection.metadata = {
        picture: profile.picture,
      };

      await connection.save();
    }

    return {
      success: true,
      message: "Google account connected successfully.",
      account: {
        email: profile.email,
        name: profile.name,
      },
    };
  } catch (error) {
    console.error("Google Callback Error:", error);

    return {
      success: false,
      message: "Failed to connect Google account.",
    };
  }
};
