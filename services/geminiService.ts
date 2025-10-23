
import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const PROMPT_TEMPLATE = `
You are an expert in preparing raw text for high-quality Text-to-Speech (TTS) synthesis using Speech Synthesis Markup Language (SSML), which is an XML-based standard. Your goal is to add subtle prosody markup to make the text sound more natural when read by a TTS engine like Eleven Labs.

Your entire output MUST be a single, valid XML document, starting with a <speak> root tag and ending with a </speak> tag.

The guiding principle is CONSERVATISM. Use SSML tags sparingly. The goal is to gently guide the TTS engine, not to force a dramatic performance.

Here are the rules for the lightweight SSML you must follow:
- Root element: The entire output must be wrapped in a <speak> tag.
- Primarily use moderate emphasis: Use <emphasis level="moderate">a key phrase</emphasis> to add slight stress. Avoid <emphasis level="strong">.
- Use natural pauses: Insert breaks like <break time="250ms"/> for grammatical pauses and <break time="500ms"/> or <break time="750ms"/> between sentences or paragraphs.
- Be very cautious with other tags: Only use <prosody rate="..." pitch="..." volume="..."> if the text contains explicit cues like shouting or whispering. For standard narrative text, these should not be used.
- Headings and Titles: For headings, do not add any emphasis or prosody tags. Simply ensure there is a natural pause using <break time="750ms"/>.
- Escape special characters: Ensure that characters like '&', '<', '>' are properly escaped within the text content (e.g., &amp;, &lt;, &gt;).

IMPORTANT: Do not add any explanations, introductory text, or markdown code fences (\`\`\`). The entire response must be ONLY the raw SSML XML content.

Here is the text to convert:
---
{{USER_INPUT_TEXT}}
---
`;

export const generateSsml = async (inputText: string): Promise<string> => {
  if (!inputText.trim()) {
    throw new Error("Input text cannot be empty.");
  }
  
  try {
    const prompt = PROMPT_TEMPLATE.replace('{{USER_INPUT_TEXT}}', inputText);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const ssmlText = response.text;
    if (!ssmlText) {
      throw new Error("API returned an empty response.");
    }

    return ssmlText.trim();
  } catch (error) {
    console.error("Error generating SSML:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate SSML: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating SSML.");
  }
};

// This function simulates a call to a backend validation service.
export const validateSsml = async (ssmlText: string): Promise<boolean> => {
  return new Promise(resolve => {
    setTimeout(() => {
      // In a real app, this would be a more robust XML validation.
      // For this simulation, we just check for the presence of the root <speak> tag.
      const isValid = ssmlText.trim().startsWith('<speak>') && ssmlText.trim().endsWith('</speak>');
      resolve(isValid);
    }, 500); // Simulate network latency of 0.5 seconds
  });
};

export const generateSlothAvatars = async (count: number): Promise<string[]> => {
    try {
        const prompts = [
            "A very happy sloth reading a book, cute cartoon avatar, simple background, facing the camera.",
            "A studious sloth with glasses reading a book, cute cartoon avatar, library background.",
            "A triumphant sloth finishing a book, cute cartoon avatar, looks proud."
        ];

        const promises = prompts.slice(0, count).map(prompt => 
            ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts: [{ text: prompt }] },
                config: {
                    responseModalities: [Modality.IMAGE],
                },
            })
        );
        
        const responses = await Promise.all(promises);

        const imageUrls = responses.map(response => {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    const base64ImageBytes: string = part.inlineData.data;
                    return `data:image/png;base64,${base64ImageBytes}`;
                }
            }
            throw new Error("No image data found in avatar response.");
        });

        return imageUrls;

    } catch (error) {
        console.error("Error generating sloth avatars:", error);
        // Return an empty array on failure to not block the main SML generation flow
        return [];
    }
};