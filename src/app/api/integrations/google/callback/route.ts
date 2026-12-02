
import { NextRequest, NextResponse } from "next/server";
import { googleCallbackController } from "@/controllers/integration.controller";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");

    // Handle Google authorization rejection
    if (error) {
      return NextResponse.redirect(
        new URL("/integrations?google=denied", request.url)
      );
    }

    if (!code || !state) {
      return NextResponse.redirect(
        new URL("/integrations?google=invalid", request.url)
      );
    }

    // Exchange code and save Google integrations
    const result = await googleCallbackController(code, state);

    if (!result.success) {
      return NextResponse.redirect(
        new URL("/integrations?google=error", request.url)
      );
    }

    return NextResponse.redirect(
      new URL("/integrations?google=connected", request.url)
    );
  } catch (error) {
    console.error("Google Callback Route Error:", error);

    return NextResponse.redirect(
      new URL("/integrations?google=error", request.url)
    );
  }
}
