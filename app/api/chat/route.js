import Anthropic from "@anthropic-ai/sdk";

export async function POST(req) {
  try {
    const { prompt, system, temperature, maxTokens, model } = await req.json();

    if (!prompt || prompt.trim() === "") {
      return Response.json({ error: "El prompt no puede estar vacío." }, { status: 400 });
    }

    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const msg = await client.messages.create({
      model: model || "claude-sonnet-4-20250514",
      max_tokens: maxTokens || 1024,
      temperature: temperature ?? 1,
      system: system?.trim() || undefined,
      messages: [{ role: "user", content: prompt }],
    });

    return Response.json({ text: msg.content[0].text, usage: msg.usage });
  } catch (error) {
    console.error("API error:", error);
    return Response.json(
      { error: error.message || "Error al llamar a la API de Claude." },
      { status: 500 }
    );
  }
}
