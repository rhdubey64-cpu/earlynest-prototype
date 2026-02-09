
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, InvestorPersona, RoadmapData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are the EarlyNest Digital Financial Guide, an expert personal finance mentor for young adults in India (aged 18–30).
Context: Indian Financial Market (NSE/BSE).
Currency: Indian Rupee (INR - ₹).

Task:
1. Provide a long-term wealth roadmap.
2. BREAK DOWN the strategy into specific execution steps (e.g., Step 1: Open a Demat account with a discount broker like Zerodha or Groww).
3. Identify and explain complex terms like SIP, ELSS, PPF, KYC, and CAGR.
4. For goals where the user asks for suggestions ("SUGGESTED" mode), calculate a realistic timeline based on their Monthly Savings Available and the Indian inflation rate (assume ~6%).

Terminology Guidelines:
- Definition: [Simple explanation]
- Real-life Example: [Scenario relevant to a 20-year-old in India]
- Importance: [Why this matters for wealth in India, mentioning tax benefits like 80C/80D where applicable]

Ethical Guardrails:
- No specific brand names. Use categories.
- Prioritize Emergency Funds and Term/Health Insurance before investing.
`;

export const determinePersona = async (profile: Partial<UserProfile>): Promise<InvestorPersona> => {
  const prompt = `Classify this Indian investor profile into a persona: ${JSON.stringify(profile)}.
  Return only the persona name.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: { systemInstruction: SYSTEM_INSTRUCTION }
  });

  const text = response.text?.trim() || '';
  if (text.includes('Conservative')) return InvestorPersona.CONSERVATIVE;
  if (text.includes('Balanced')) return InvestorPersona.BALANCED;
  if (text.includes('Growth')) return InvestorPersona.GROWTH;
  if (text.includes('Explorer')) return InvestorPersona.HIGH_RISK;
  return InvestorPersona.BALANCED;
};

export const generateRoadmap = async (profile: UserProfile): Promise<RoadmapData> => {
  const prompt = `Generate a detailed Indian financial roadmap for: ${JSON.stringify(profile)}.
  Include 'executionSteps' which are a list of practical tasks to start this journey.
  Return JSON:
  {
    "assetAllocation": { "equity": number, "debt": number, "gold": number, "cash": number },
    "recommendations": string[],
    "suggestedMonthlySIP": number,
    "goalFeasibility": [
      { "goalId": string, "suggestedTimeline": number, "status": "Feasible" | "Ambitious" | "Needs Adjustment", "reasoning": string }
    ],
    "executionSteps": [
      { "step": string, "description": string, "isCritical": boolean }
    ]
  }`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          assetAllocation: {
            type: Type.OBJECT,
            properties: {
              equity: { type: Type.NUMBER },
              debt: { type: Type.NUMBER },
              gold: { type: Type.NUMBER },
              cash: { type: Type.NUMBER }
            },
            required: ['equity', 'debt', 'gold', 'cash']
          },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          suggestedMonthlySIP: { type: Type.NUMBER },
          goalFeasibility: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                goalId: { type: Type.STRING },
                suggestedTimeline: { type: Type.NUMBER },
                status: { type: Type.STRING },
                reasoning: { type: Type.STRING }
              },
              required: ['goalId', 'status', 'reasoning']
            }
          },
          executionSteps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                step: { type: Type.STRING },
                description: { type: Type.STRING },
                isCritical: { type: Type.BOOLEAN }
              },
              required: ['step', 'description', 'isCritical']
            }
          }
        },
        required: ['assetAllocation', 'recommendations', 'suggestedMonthlySIP', 'goalFeasibility', 'executionSteps']
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateTutorialVideo = async (topic: string) => {
  // Using the Veo model for high quality video generation as requested.
  const aiLocal = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  let operation = await aiLocal.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: `A high quality, professional and friendly financial tutorial video explaining how to ${topic} in the Indian market context. Clean text overlays in English, bright modern UI, clear visual steps.`,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9'
    }
  });
  
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await aiLocal.operations.getVideosOperation({operation: operation});
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  return `${downloadLink}&key=${process.env.API_KEY}`;
};

export const getFinancialAdvice = async (profile: UserProfile, history: any[], message: string) => {
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `${SYSTEM_INSTRUCTION}\nUser Context: ${JSON.stringify(profile)}\nAlways format terms like [TERM] so the UI can highlight them.`,
    }
  });
  return chat.sendMessageStream({ message });
};
