import { SYSTEM_INSTRUCTION } from '../constants';

const apiKey = process.env.OPENROUTER_API_KEY || process.env.API_KEY || '';

export const sendMessageToGemini = async (
  history: { role: string; text: string }[],
  newMessage: string
): Promise<string> => {
  try {
    // Map internal app roles (user/model) to OpenRouter roles (user/assistant)
    const messages = [
      { role: 'system', content: SYSTEM_INSTRUCTION },
      ...history.map(msg => ({
        role: msg.role === 'model' ? 'assistant' : 'user',
        content: msg.text
      })),
      { role: 'user', content: newMessage }
    ];

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin, // Optional: Site URL for OpenRouter rankings
        "X-Title": "Zama Developer Portal", // Optional: App name
      },
      body: JSON.stringify({
        model: "google/gemini-2.0-flash-001", // Using Gemini 2.0 Flash via OpenRouter
        messages: messages,
      })
    });

    if (!response.ok) {
       const errText = await response.text();
       console.error("OpenRouter API Error:", errText);
       throw new Error(`OpenRouter API request failed: ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;

    return reply || "I processed that, but the encryption seems to have hidden the response.";
  } catch (error) {
    console.error("AI Service Error:", error);
    return "Connection to the FHE Oracle interrupted. Please check your OpenRouter API Key configuration.";
  }
};