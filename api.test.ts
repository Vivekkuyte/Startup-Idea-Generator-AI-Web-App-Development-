import { describe, expect, it } from "vitest";
import { invokeLLM } from "./_core/llm";

describe("API Integration Tests", () => {
  it("validates OpenAI API key by making a simple LLM call", async () => {
    // This test validates that OPENAI_API_KEY is properly configured
    // by making a lightweight API call to OpenAI
    try {
      const response = await invokeLLM({
        messages: [
          {
            role: "user",
            content: "Say 'API key is valid' in exactly 4 words.",
          },
        ],
      });

      expect(response).toBeDefined();
      expect(response.choices).toBeDefined();
      expect(response.choices.length).toBeGreaterThan(0);
      expect(response.choices[0]?.message).toBeDefined();
      expect(response.choices[0]?.message.content).toBeDefined();

      // Verify the response contains expected text
      const content = response.choices[0]?.message.content;
      expect(typeof content).toBe("string");
      expect(content.length).toBeGreaterThan(0);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes("401") || error.message.includes("Unauthorized")) {
          throw new Error(
            "OpenAI API key is invalid or expired. Please provide a valid OPENAI_API_KEY."
          );
        }
        if (error.message.includes("429")) {
          throw new Error("OpenAI API rate limit exceeded. Please try again later.");
        }
      }
      throw error;
    }
  });
});
