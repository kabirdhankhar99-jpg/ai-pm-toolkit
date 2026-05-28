import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { product, competitors } = await req.json();

  if (!product?.trim()) {
    return NextResponse.json({ error: "product is required" }, { status: 400 });
  }

  if (!competitors?.length) {
    return NextResponse.json({ error: "at least one competitor is required" }, { status: 400 });
  }

  const competitorList = (competitors as string[]).filter(Boolean).join(", ");

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 3000,
    system: `You are a strategic product analyst. Generate a thorough competitive analysis in markdown.

Use these sections:

## Overview
Brief summary of the competitive landscape.

## Comparison Matrix
A markdown table comparing the product and each competitor across these dimensions:
- Target audience
- Core value proposition
- Key features
- Pricing model
- Strengths
- Weaknesses

## Strategic Gaps & Opportunities
Bullet list of differentiation opportunities for the product.

## Positioning Recommendation
One paragraph on how the product should position itself.

Be analytical and specific. Do not pad with generic statements.`,
    messages: [
      {
        role: "user",
        content: `Product: ${product}\n\nCompetitors: ${competitorList}`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    return NextResponse.json({ error: "Unexpected response type" }, { status: 500 });
  }

  return NextResponse.json({ analysis: content.text });
}
