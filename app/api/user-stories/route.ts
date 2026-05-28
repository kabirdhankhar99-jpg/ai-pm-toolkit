import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { feature } = await req.json();

  if (!feature?.trim()) {
    return NextResponse.json({ error: "feature is required" }, { status: 400 });
  }

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 2048,
    system: `You are an experienced product manager writing agile user stories.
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
    messages: [
      {
        role: "user",
        content: `Generate user stories for this feature:\n\n${feature}`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    return NextResponse.json({ error: "Unexpected response type" }, { status: 500 });
  }

  return NextResponse.json({ stories: content.text });
}
