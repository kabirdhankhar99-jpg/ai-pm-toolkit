import client from "@/lib/openai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { idea } = await req.json();

  if (!idea?.trim()) {
    return NextResponse.json({ error: "idea is required" }, { status: 400 });
  }

  try {
    const stream = await client.chat.completions.create({
      model: "gpt-5-mini",
      max_tokens: 2048,
      stream: true,
      messages: [
        {
          role: "system",
          content: `You are an experienced product manager. When given a product idea, generate a clean,
structured PRD in markdown. Use these sections exactly:

## Problem Statement
## Goals & Non-Goals
## User Personas
## Key Features
## User Stories
## Success Metrics
## Out of Scope

Be concise but thorough. Write in plain, professional language.`,
        },
        {
          role: "user",
          content: `Generate a PRD for the following product idea:\n\n${idea}`,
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
