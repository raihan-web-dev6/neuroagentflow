import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { generatePresentation } from "@/agents/slideforge/graph";
import { GenerateRequestSchema } from "@/types/slideforge";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Please login first.",
        },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validation = GenerateRequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid presentation details.",
          errors: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const presentation = await generatePresentation(validation.data);

    return NextResponse.json({
      success: true,
      presentation,
    });
  } catch (error) {
    console.error("SlideForge Generate Error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to generate presentation.",
      },
      { status: 500 }
    );
  }
}