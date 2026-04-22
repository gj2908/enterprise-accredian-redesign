import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, teamSize, message } = body;

    // Validation
    if (!name || !email || !company || !teamSize) {
      return NextResponse.json(
        { error: "Missing required fields", success: false },
        { status: 400 }
      );
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address", success: false },
        { status: 400 }
      );
    }

    // Simulate storing to DB / sending to CRM
    console.log("Enterprise enquiry received:", { name, email, company, teamSize, message });

    // In production: forward to HubSpot / Salesforce / email service
    // await sendToHubSpot({ name, email, company, teamSize, message });

    return NextResponse.json({
      success: true,
      message: "Thank you! A member of our enterprise team will reach out within one business day.",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error", success: false },
      { status: 500 }
    );
  }
}
