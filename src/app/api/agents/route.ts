import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import connectDb from "@/lib/db";
import Agent from "@/models/Agent";

// CREATE AGENT
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login first." },
        { status: 401 }
      );
    }

    const { name, knowledgeBase, instructions, tools } = await req.json();

    if (!name || !instructions) {
      return NextResponse.json(
        {
          success: false,
          message: "Name and instructions are required",
        },
        { status: 400 }
      );
    }

    await connectDb();

    const agent = await Agent.create({
      userId: session.user.id,
      name,
      knowledgeBase: knowledgeBase || "",
      instructions,
      tools: tools || [],
      isActive: true,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Agent created successfully",
        agent,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create agent error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to create agent" },
      { status: 500 }
    );
  }
}

// GET ALL AGENTS OF LOGGED-IN USER
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login first." },
        { status: 401 }
      );
    }

    await connectDb();

    const agents = await Agent.find({
      userId: session.user.id,
    }).sort({ createdAt: -1 });

    return NextResponse.json(
      {
        success: true,
        totalAgents: agents.length,
        agents,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get agents error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch agents" },
      { status: 500 }
    );
  }
}