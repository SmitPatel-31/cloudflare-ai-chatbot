/**
 * Tool definitions for the AI chat agent
 * Tools can either require human confirmation or execute automatically
 */
import { tool, type ToolSet } from "ai";
import { z } from "zod/v3";

/**
 * Summarize text for the user
 */
const summarizeText = tool({
  description: "Summarize a given text",
  inputSchema: z.object({ text: z.string() }),
  execute: async ({ text }) => {
    // Simple mock summary
    const words = text.split(" ");
    return `Summary: ${words.slice(0, 10).join(" ")} ...`;
  }
});

/**
 * Motivate the user with study encouragement
 */
const motivateUser = tool({
  description: "Give motivational advice to the user",
  inputSchema: z.object({ topic: z.string() }),
  execute: async ({ topic }) => {
    return `💡 Keep going with your ${topic}! You’re doing great, stay focused and strong.`;
  }
});


export const tools = {
  summarizeText,
  motivateUser,
} satisfies ToolSet;

/**
 * No confirmation-required tools in this bot
 */
export const executions = {};
