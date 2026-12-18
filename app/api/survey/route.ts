import { NextResponse } from "next/server";
import {
  getBranch,
  MAX_COMMENT_LENGTH,
  MAX_REASONS,
  PROJECT_NAME,
  RATINGS,
} from "@/lib/survey";

const googleSheetUrl = process.env.GOOGLE_SURVEY_SHEET_URL;

function badRequest(message: string) {
  return NextResponse.json({ message }, { status: 400 });
}

export async function POST(request: Request) {
  try {
    if (!googleSheetUrl) {
      console.error("GOOGLE_SURVEY_SHEET_URL is not configured");

      return NextResponse.json(
        { message: "Server configuration error." },
        { status: 500 },
      );
    }

    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return badRequest("Invalid request.");
    }

    const {
      name,
      phone,
      overall_experience,
      reasons = [],
      next_step,
      comments = "",
    } = body;

    // Name validation
    if (typeof name !== "string" || !name.trim()) {
      return badRequest("Please enter your name.");
    }

    // Phone validation
    if (typeof phone !== "string" || !phone.trim()) {
      return badRequest("Please enter your phone number.");
    }

    // Rating validation
    const rating = RATINGS.find((r) => r.value === overall_experience)?.value;

    if (!rating) {
      return badRequest("Please select your overall experience.");
    }

    const branch = getBranch(rating);

    // Reasons validation (optional, up to two)
    if (
      !Array.isArray(reasons) ||
      reasons.length > MAX_REASONS ||
      !reasons.every((r) => branch.reasons.includes(r))
    ) {
      return badRequest("Please select up to two valid options.");
    }

    // Next step validation
    if (!branch.nextSteps.includes(next_step)) {
      return badRequest("Please select how our team can assist you.");
    }

    // Comments validation (optional)
    if (typeof comments !== "string" || comments.length > MAX_COMMENT_LENGTH) {
      return badRequest("Comments are too long.");
    }

    /*
     * ---------------------------------------------------------
     * SAVE SURVEY TO GOOGLE SHEETS
     * ---------------------------------------------------------
     */

    const sheetPayload = {
      project: PROJECT_NAME,
      name: name.trim(),
      phone: phone.trim(),
      overall_experience: rating,
      reasons: reasons.join(", "),
      next_step,
      comments: comments.trim(),
      timestamp: new Date().toISOString(),
    };

    const sheetResponse = await fetch(googleSheetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(sheetPayload),
    });

    const sheetResult = await sheetResponse.text();

    console.log("Google Sheet status:", sheetResponse.status);
    console.log("Google Sheet response:", sheetResult);

    // Apps Script can return status 200 even when it fails, so check the body too
    if (!sheetResponse.ok || !sheetResult.includes('"success":true')) {
      return NextResponse.json(
        { message: "Unable to save your feedback. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your feedback has been submitted successfully.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Survey API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
