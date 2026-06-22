import client from "@/lib/openai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { feature } = await req.json();

  if (!feature?.trim()) {
    return NextResponse.json({ error: "feature is required" }, { status: 400 });
  }

  try {
    const stream = await client.chat.completions.create({
      model: "gpt-5-mini",
      max_tokens: 2048,
      stream: true,
      messages: [
        {
          role: "system",
          content: `You are an experienced product manager writing agile user stories.
Generate a set of user stories for the given feature description.

Format each story exactly like this:

### Story: <title>
**As a** <user type>, **I want to** <goal>, **so that** <benefit>.

**Acceptance Criteria:**
- [ ] <criterion>
- [ ] <criterion>
- [ ] <criterion>

**Priority:** High / Medium / Low
**Story Points:** <estimate>

---

Generate 4-6 stories covering the happy path, edge cases, and error states.`,
        },
        {
          role: "user",
          content: `Generate user stories for this feature:\n\n${feature}`,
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
