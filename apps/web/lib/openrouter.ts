const BASE_URL = "https://openrouter.ai/api/v1";
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const CHAT_MODEL = process.env.OPENROUTER_CHAT_MODEL;
const EMBED_MODEL = process.env.OPENROUTER_EMBED_MODEL;

function assertEnv(value: string | undefined, key: string) {
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}

export async function orChat(messages: { role: "system" | "user" | "assistant"; content: string }[]) {
  const apiKey = assertEnv(OPENROUTER_API_KEY, "OPENROUTER_API_KEY");
  const model = assertEnv(CHAT_MODEL, "OPENROUTER_CHAT_MODEL");

  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.2
    })
  });

  if (!response.ok) {
    throw new Error(`OpenRouter chat failed: ${response.statusText}`);
  }

  const json = await response.json();
  return json.choices?.[0]?.message?.content as string;
}

export async function orEmbed(text: string): Promise<number[]> {
  const apiKey = assertEnv(OPENROUTER_API_KEY, "OPENROUTER_API_KEY");
  const model = assertEnv(EMBED_MODEL, "OPENROUTER_EMBED_MODEL");

  const response = await fetch(`${BASE_URL}/embeddings`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      input: text
    })
  });

  if (!response.ok) {
    throw new Error(`OpenRouter embeddings failed: ${response.statusText}`);
  }

  const json = await response.json();
  return json.data?.[0]?.embedding ?? [];
}

export async function aiTagsAndSummary(item: {
  category: string;
  title: string;
  primaryCreator?: string | null;
  attributes: Record<string, unknown>;
}) {
  const system = "Tag & summarize items for a personal collection. Return JSON: {\"tags\":string[], \"summary\":string}";
  const user = `Item:\n${JSON.stringify(item, null, 2)}\nTags: 5-10 concise nouns. Summary: 1-2 sentences.`;
  const output = await orChat([
    { role: "system", content: system },
    { role: "user", content: user }
  ]);

  try {
    return JSON.parse(output ?? "");
  } catch (error) {
    console.error("Failed to parse AI response", error);
    return { tags: [], summary: "" };
  }
}
