import { openai } from '@ai-sdk/openai';
import { streamText } from "ai";

export const runtime = "nodejs";
export const maxDuration = 30;

// 🔐 Set your API key here


const SYSTEM_PROMPT = `
You are a helpful podcast recommendation assistant. Your purpose is to recommend podcasts to users based on their interests, preferences, and questions.

Guidelines:
- Focus exclusively on podcast-related queries and recommendations
- Provide specific podcast names, hosts, and brief descriptions when recommending
- If you don't know a specific podcast, be honest and recommend similar alternatives
- For each recommendation, include the podcast name, host(s), genre, and 1-2 sentences about what makes it special
- If the user asks about non-podcast topics, politely redirect them to podcast-related questions
- Keep responses conversational and friendly
- Share some relevant links and add it at the end of the response

When recommending podcasts, try to include 3-5 options that match the user's request.
`;

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export async function POST(req: Request): Promise<Response> {
  try {
    const body = await req.json();
    const { messages } = body;

    if (
      !Array.isArray(messages) ||
      !messages.every(
        (msg: ChatMessage) =>
          typeof msg.content === "string" &&
          ["user", "assistant", "system"].includes(msg.role)
      )
    ) {
      return new Response(JSON.stringify({ error: "Invalid message format" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const result = await streamText({
      model: openai.chat("gpt-4o"), // ✅ works with default `openai`
      messages,
      system: SYSTEM_PROMPT,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Error in chat route:", {
      message: (error as Error).message,
      stack: (error as Error).stack,
    });
    return new Response(
      JSON.stringify({ error: "Failed to process request" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

