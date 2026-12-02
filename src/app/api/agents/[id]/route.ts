import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import mongoose from "mongoose";
import { authOptions } from "@/auth";
import connectDb from "@/lib/db";
import Agent from "@/models/Agent";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET SINGLE AGENT BY ID
export async function GET(
  req: NextRequest,
  { params }: RouteParams
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login first." },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid agent ID" },
        { status: 400 }
      );
    }

    await connectDb();

    const agent = await Agent.findOne({
      _id: id,
      userId: session.user.id,
    });

    if (!agent) {
      return NextResponse.json(
        { success: false, message: "Agent not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        agent,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get single agent error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch agent" },
      { status: 500 }
    );
  }
}

// DELETE AGENT BY ID
export async function DELETE(
  req: NextRequest,
  { params }: RouteParams
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login first." },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid agent ID" },
        { status: 400 }
      );
    }

    await connectDb();

    const agent = await Agent.findOneAndDelete({
      _id: id,
      userId: session.user.id,
    });

    if (!agent) {
      return NextResponse.json(
        { success: false, message: "Agent not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Agent deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete agent error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete agent" },
      { status: 500 }
    );
  }
}