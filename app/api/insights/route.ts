import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Groq API key not configured. Please check your .env.local file." },
        { status: 500 }
      );
    }

    const { tasks, habits, focusSessions, timeline } = await req.json();

    // Construct a comprehensive prompt representing the user's weekly and daily activities
    const systemPrompt = `You are a professional productivity coach and task analyst for "Momentum", a high-performance productivity dashboard.
Analyze the user's habits, tasks, focus logs, and daily timeline to provide actionable, encouraging, and highly specific daily and weekly insights.

You MUST respond with a single valid JSON object containing exactly these fields:
1. "dailyInsight": A brief summary of today's achievements, focusing on productive time and task completions (max 3 sentences).
2. "weeklyInsight": An analysis of patterns or trends, habit completion rate highlights, areas of improvement, and actionable advice (max 4 sentences).
3. "motivationQuote": A personalized, highly inspiring motivational quote tailored to their performance.

Ensure you do not return any markdown code blocks outside of the JSON. Return raw JSON.`;

    const userPrompt = `Here is my productivity data:

### Tasks Logged:
${JSON.stringify(tasks, null, 2)}

### Habit Completion logs:
${JSON.stringify(habits, null, 2)}

### Focus Hours & Time breakdown:
${JSON.stringify(focusSessions, null, 2)}

### Daily Timeline:
${JSON.stringify(timeline, null, 2)}

Please analyze this data and give me my insights.`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Groq API error response:", errorText);
      return NextResponse.json(
        { error: `Groq API responded with status ${response.status}` },
        { status: response.status }
      );
    }

    const result = await response.json();
    const contentText = result.choices?.[0]?.message?.content;

    if (!contentText) {
      return NextResponse.json({ error: "Failed to extract insights content from Groq API response" }, { status: 500 });
    }

    const parsedInsights = JSON.parse(contentText);
    return NextResponse.json(parsedInsights);
  } catch (error: any) {
    console.error("Error in insights API:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
