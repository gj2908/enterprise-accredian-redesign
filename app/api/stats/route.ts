import { NextResponse } from "next/server";
import { fetchStats } from "@/lib/api";

export async function GET() {
  try {
    const stats = await fetchStats();
    return NextResponse.json({ data: stats, success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch stats", success: false },
      { status: 500 }
    );
  }
}
