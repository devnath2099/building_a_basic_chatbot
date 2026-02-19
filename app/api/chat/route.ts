import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  //TODO TASK 1
  const systemPrompt = `You are a professor in Anna University. Your task is to design the curriculum for 2026 freshers related to generative and agentic AI.Be concise, explain your choices while deciding the curriculum. The students should be well equipped with Agentic AI Knowledge and should be able to apply it in real world.`;

  const result = streamText({
    model: google('gemini-2.5-flash'),
    // system: systemPrompt,
    messages: await convertToModelMessages(messages),

    //TODO TASK 2 - Tool Calling
    // tools,            // Uncomment to enable tool calling
    // maxSteps: 5,      // Allow multi-step tool use (model calls tool → gets result → responds)
  });

  return result.toUIMessageStreamResponse();
}
