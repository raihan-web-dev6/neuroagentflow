
import { NextResponse } from "next/server";
import { connectGoogleController } from "@/controllers/integration.controller";

export async function GET() {
  try {
    const result = await connectGoogleController();

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: result.message,
        },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      url: result.url,
    });
  } catch (error) {
    console.error("Google Connect Route Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while connecting Google.",
      },
      { status: 500 }
    );
  }
}
