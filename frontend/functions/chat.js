export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const payload = JSON.parse(event.body || "{}");
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      console.error("OPENROUTER_API_KEY is missing from environment variables.");
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Server Configuration Error: Missing API Key" }),
      };
    }

    const callOpenRouter = async (model) => {
      const bodyPayload = {
        model,
        messages: payload.messages || [],
      };
      return fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://niyashroff.me",
          "X-Title": "Niya Shroff Portfolio",
        },
        body: JSON.stringify(bodyPayload),
      });
    };

    let response = await callOpenRouter(payload.model || "openrouter/free");
    if (!response.ok && payload.model !== "openrouter/free") {
      response = await callOpenRouter("openrouter/free");
    }

    const data = await response.json();

    return {
      statusCode: response.status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    };
  } catch (error) {
    console.error("Error in chat function:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Internal Server Error" }),
    };
  }
};
