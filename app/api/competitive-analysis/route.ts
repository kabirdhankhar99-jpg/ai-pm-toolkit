import client from "@/lib/openai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { product, competitors } = await req.json();

  if (!product?.trim()) {
    return NextResponse.json({ error: "product is required" }, { status: 400 });
  }

  if (!competitors?.length) {
    return NextResponse.json({ error: "at least one competitor is required" }, { status: 400 });
  }

  const competitorList = (competitors as string[]).filter(Boolean).join(", ");

  try {
    const stream = await client.chat.completions.create({
      model: "gpt-5-mini",
      max_tokens: 3000,
      stream: true,
      messages: [
        {
          role: "system",
          content: `You are a strategic product analyst. Generate a thorough competitive analysis in markdown.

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
        },
        {
          role: "user",
          content: `Product: ${product}\n\nCompetitors: ${competitorList}`,
        },
      ],
    });

    const readable = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content ?? "";
          if (text) controller.enqueue(encoder.encode(text));
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
