import { NextRequest, NextResponse } from "next/server";
import { generateMockRoast } from "@/lib/mockRoast";
import { RoastInput } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body: RoastInput = await req.json();

    if (!body.headline || !body.subheadline || !body.cta) {
      return NextResponse.json(
        { error: "headline, subheadline, and cta are required" },
        { status: 400 }
      );
    }

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // TODO: Replace this with a real AI call, e.g.:
    // const result = await openai.chat.completions.create({ ... });
    const result = generateMockRoast(body);

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
