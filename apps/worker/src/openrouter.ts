const BASE_URL = "https://openrouter.ai/api/v1";

function env(key: string) {
  const value = process.env[key];
  if (!value) throw new Error(`Missing environment variable: ${key}`);
  return value;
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
  } catch {
    return { tags: [], summary: "" };
  }
}

export async function orChat(messages: { role: "system" | "user" | "assistant"; content: string }[]) {
  const apiKey = env("OPENROUTER_API_KEY");
  const model = env("OPENROUTER_CHAT_MODEL");

  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ model, messages, temperature: 0.2 })
  });

  if (!response.ok) {
    throw new Error(`OpenRouter chat failed with status ${response.status}`);
  }

  const json = await response.json();
  return json.choices?.[0]?.message?.content as string;
}

export async function orEmbed(text: string): Promise<number[]> {
  const apiKey = env("OPENROUTER_API_KEY");
  const model = env("OPENROUTER_EMBED_MODEL");

  const response = await fetch(`${BASE_URL}/embeddings`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ model, input: text })
  });

  if (!response.ok) {
    throw new Error(`OpenRouter embeddings failed with status ${response.status}`);
  }

  const json = await response.json();
  return json.data?.[0]?.embedding ?? [];
}
