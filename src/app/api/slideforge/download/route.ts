import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";

import { DownloadRequestSchema } from "@/types/slideforge";
import { createPowerPoint } from "@/agents/slideforge/pptx";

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
    const validation = DownloadRequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid presentation data.",
        },
        { status: 400 }
      );
    }

    const { presentation, theme } = validation.data;

    const file = await createPowerPoint(presentation, theme);

    const fileName = `${presentation.title
      .replace(/[^a-z0-9-_]/gi, "-")
      .replace(/-+/g, "-")
      .slice(0, 70)}.pptx`;

    return new NextResponse(new Uint8Array(file), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Content-Length": String(file.length),
      },
    });
  } catch (error) {
    console.error("SlideForge Download Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create PowerPoint file.",
      },
      { status: 500 }
    );
  }
}