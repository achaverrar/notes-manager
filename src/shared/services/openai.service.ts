import { openaiClient } from "@config/openai.client";

export const generateSummary = async (text: string): Promise<string> => {
  const completion = await openaiClient.chat.completions.create({
    model: "",
    messages: [
      {
        role: "system",
        content: "You are a medical note summarization assistant.",
      },
      {
        role: "user",
        content: `Summarize the following note in a concise way:\n\n${text}`,
      },
    ],
    // low randomness for consistent summaries
    temperature: 0.2,
  });

  return completion.choices[0].message?.content?.trim() ?? "";
};
