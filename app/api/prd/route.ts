import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { idea } = await req.json();

  if (!idea?.trim()) {
    return NextResponse.json({ error: "idea is required" }, { status: 400 });
  }

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 2048,
    system: `You are an experienced product manager. When given a product idea, generate a clean,
structured PRD in markdown. Use these sections exactly:

## Problem Statement
## Goals & Non-Goals
## User Personas
## Key Features
## User Stories
## Success Metrics
## Out of Scope

Be concise but thorough. Write in plain, professional language.`,
    messages: [
      {
        role: "user",
        content: `Generate a PRD for the following product idea:\n\n${idea}`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    return NextResponse.json({ error: "Unexpected response type" }, { status: 500 });
  }

  return NextResponse.json({ prd: content.text });
}
