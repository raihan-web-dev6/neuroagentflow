
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";


export const runtime = "nodejs";

const MODEL = "@cf/black-forest-labs/flux-1-schnell";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in." },
        { status: 401 }
      );
    }

    const { prompt } = await req.json();

    if (typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json(
        { error: "Please enter an image prompt." },
        { status: 400 }
      );
    }

    if (prompt.trim().length > 2048) {
      return NextResponse.json(
        { error: "Prompt cannot exceed 2048 characters." },
        { status: 400 }
      );
    }

    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;

    if (!accountId || !apiToken) {
      console.error("Cloudflare credentials are missing.");

      return NextResponse.json(
        { error: "Image generation is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          steps: 4,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success || !data.result?.image) {
      console.error("Cloudflare image generation failed:", data.errors);

      return NextResponse.json(
        { error: "Image generation failed. Please try again." },
        { status: 502 }
      );
    }

    const imageBuffer = Buffer.from(data.result.image, "base64");

    return new NextResponse(new Uint8Array(imageBuffer), {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Disposition": 'inline; filename="imageforge.jpg"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("ImageForge API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while generating the image." },
      { status: 500 }
    );
  }
}
