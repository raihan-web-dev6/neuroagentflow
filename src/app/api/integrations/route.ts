
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import connectDB from "@/lib/db";
import Integration from "@/models/Integration";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const integrations = await Integration.find({
      userId: session.user.id,
    })
      .select(
        "provider service email username displayName status connectedAt lastUsedAt"
      )
      .lean();

    const services = {
      gmail: {
        connected: false,
        email: null as string | null,
        status: "disconnected",
        connectedAt: null as Date | null,
      },

      calendar: {
        connected: false,
        email: null as string | null,
        status: "disconnected",
        connectedAt: null as Date | null,
      },

      instagram: {
        connected: false,
        username: null as string | null,
        displayName: null as string | null,
        status: "disconnected",
        connectedAt: null as Date | null,
      },
    };

    for (const integration of integrations) {
      // Gmail and Google Calendar
      if (
        integration.provider === "google" &&
        (integration.service === "gmail" ||
          integration.service === "calendar")
      ) {
        services[integration.service] = {
          connected: integration.status === "connected",
          email: integration.email || null,
          status: integration.status,
          connectedAt: integration.connectedAt || null,
        };
      }

      // Instagram
      if (
        integration.provider === "instagram" &&
        integration.service === "instagram"
      ) {
        services.instagram = {
          connected: integration.status === "connected",
          username: integration.username || null,
          displayName: integration.displayName || null,
          status: integration.status,
          connectedAt: integration.connectedAt || null,
        };
      }
    }

    return NextResponse.json({
      success: true,
      integrations: services,
    });
  } catch (error) {
    console.error("Get integrations error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch integrations",
      },
      { status: 500 }
    );
  }
}
