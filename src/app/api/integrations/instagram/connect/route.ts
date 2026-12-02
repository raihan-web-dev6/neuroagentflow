
import { NextResponse } from "next/server";
import { createInstagramConnectUrl } from "@/controllers/instagram.controller";

export async function GET() {
  try {
    const url = await createInstagramConnectUrl();

    return NextResponse.json({
      success: true,
      url,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Instagram connection failed.";

    return NextResponse.json(
      { success: false, message },
      { status: message === "Unauthorized" ? 401 : 500 }
    );
  }
}
