
import { NextRequest, NextResponse } from "next/server";
import { completeInstagramConnection } from "@/controllers/instagram.controller";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");

  const baseUrl =
    process.env.APP_URL || new URL(request.url).origin;

  if (error) {
    return NextResponse.redirect(
      `${baseUrl}/integrations?instagram=error`
    );
  }

  if (!code || !state) {
    return NextResponse.redirect(
      `${baseUrl}/integrations?instagram=invalid_callback`
    );
  }

  try {
    await completeInstagramConnection(code, state);

    return NextResponse.redirect(
      `${baseUrl}/integrations?instagram=connected`
    );
  } catch (error) {
    console.error("Instagram callback error:", error);

    return NextResponse.redirect(
      `${baseUrl}/integrations?instagram=error`
    );
  }
}
