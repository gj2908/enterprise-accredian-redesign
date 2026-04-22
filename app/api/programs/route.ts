import { NextResponse } from "next/server";
import { fetchPrograms } from "@/lib/api";

export async function GET() {
  try {
    const programs = await fetchPrograms();
    return NextResponse.json({ data: programs, success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch programs", success: false },
      { status: 500 }
    );
  }
}
