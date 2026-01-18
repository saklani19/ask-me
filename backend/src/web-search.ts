import requireEnv from "./environment-variable-check.js";
import { tavily } from "@tavily/core";
import { ValidationError, ApiError } from "./errors.js";

const tvly = tavily({ apiKey: requireEnv("TAVILY_API_KEY") });

export default async function webSearch({ query }: { query: string }) {
  if (!query || typeof query !== "string" || query.trim() === "") {
    throw new ValidationError("Query must be a non-empty string", { query });
  }

  try {
    const response = await tvly.search(query);

    const final_response = response.results
      .map((result) => result.content)
      .join("\n\n");

    return final_response;
  } catch (error) {
    throw new ApiError(
      `Tavily API error: ${error instanceof Error ? error.message : "Unknown error"}`,
      "Tavily",
      error instanceof Error ? { originalError: error.message } : undefined
    );
  }
}
