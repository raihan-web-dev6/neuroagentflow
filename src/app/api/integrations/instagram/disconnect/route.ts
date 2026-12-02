
import { NextResponse } from "next/server";
import { disconnectInstagram } from "@/controllers/instagram.controller";

export async function DELETE() {
  try {
    await disconnectInstagram();

    return NextResponse.json({
      success: true,
      message: "Instagram disconnected successfully.",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not disconnect Instagram.";

    return NextResponse.json(
      { success: false, message },
      { status: message === "Unauthorized" ? 401 : 500 }
    );
  }
}
