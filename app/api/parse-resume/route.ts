import { NextRequest, NextResponse } from "next/server";
import { parsePDFResume } from "@/lib/parsers/pdfParser";
import { parseDOCXResume } from "@/lib/parsers/docxParser";
import { parseResumeWithAI } from "@/lib/parsers/aiParser";
import { parseResumeWithFallback } from "@/lib/parsers/fallbackParser";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileType = file.type;

    let extractedText = "";

    // Parse based on file type
    if (fileType === "application/pdf") {
      extractedText = await parsePDFResume(buffer);
    } else if (
      fileType ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      fileType === "application/msword"
    ) {
      extractedText = await parseDOCXResume(buffer);
    } else {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload PDF or DOCX." },
        { status: 400 }
      );
    }

    // Use AI to structure the data (if available)
    try {
      const structuredData = await parseResumeWithAI(extractedText);
      return NextResponse.json({
        success: true,
        data: structuredData,
        rawText: extractedText,
        method: "ai",
      });
    } catch (aiError) {
      // If AI parsing fails, use fallback parser
      try {
        const structuredData = parseResumeWithFallback(extractedText);
        return NextResponse.json({
          success: true,
          data: structuredData,
          rawText: extractedText,
          method: "fallback",
          message: "AI parsing unavailable. Using basic text parsing.",
        });
      } catch (fallbackError) {
        // If even fallback fails, return raw text
        console.error("Fallback parsing failed:", fallbackError);
        return NextResponse.json({
          success: true,
          data: null,
          rawText: extractedText,
          method: "raw",
          message:
            "File parsed successfully. Structured parsing not available.",
        });
      }
    }
  } catch (error) {
    console.error("Resume parsing error:", error);
    return NextResponse.json(
      { error: "Failed to parse resume" },
      { status: 500 }
    );
  }
}
