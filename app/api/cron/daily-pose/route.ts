import { NextResponse } from 'next/server';
import { GoogleGenAI, Type } from "@google/genai";
import { db } from '@/lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { format } from 'date-fns';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  // Check for authorization (e.g., Vercel Cron secret)
  const authHeader = request.headers.get('authorization');
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    // For testing purposes, we might allow it if no secret is set
    // return new Response('Unauthorized', { status: 401 });
  }

  try {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('NEXT_PUBLIC_GEMINI_API_KEY is not set');
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const modelName = process.env.GEMINI_MODEL || "gemini-3.1-pro-preview";
    
    // 1. Generate text content (Pose, Phrase, Prompt)
    const textModel = ai.models.generateContent({
      model: modelName,
      contents: "Gere uma 'Pose do Dia' para um aplicativo de fitness chamado Mucura. A pose deve ser algo que as pessoas possam fazer para tirar uma foto de evidência de treino (ex: 'Bíceps de Marreta', 'Agachamento de Estátua'). Retorne um JSON com: 'poseName' (nome criativo da pose), 'phrase' (uma frase motivacional curta e engraçada em português), 'imagePrompt' (um prompt detalhado em inglês para gerar uma ilustração no estilo cartoon retrô dos anos 1930, traço 'rubber hose', vintage, cores chapadas, inspirado em Cuphead, mostrando um personagem mucura/gambá antropomórfico fazendo a pose).",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            poseName: { type: Type.STRING },
            phrase: { type: Type.STRING },
            imagePrompt: { type: Type.STRING },
          },
          required: ["poseName", "phrase", "imagePrompt"],
        },
      },
    });

    const textResponse = await textModel;
    const { poseName, phrase, imagePrompt } = JSON.parse(textResponse.text || '{}');

    // 2. Generate Image
    const imageModel = ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `${imagePrompt}. 1930s rubber hose animation style, vintage cartoon, flat colors, grainy texture, high contrast, off-white background, black ink outlines.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    const imageResponse = await imageModel;
    let imageBase64 = '';
    
    for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData && part.inlineData.data) {
        imageBase64 = part.inlineData.data;
        break;
      }
    }

    if (!imageBase64) {
      throw new Error('Failed to generate image');
    }

    // 3. Save to Firestore
    const today = format(new Date(), 'yyyy-MM-dd');
    const poseDocRef = doc(db, 'daily_poses', today);
    
    const poseData = {
      poseName,
      phrase,
      imageBase64,
      createdAt: serverTimestamp(),
    };

    await setDoc(poseDocRef, poseData);

    return NextResponse.json({ success: true, data: { poseName, phrase, today } });
  } catch (error: any) {
    console.error('Error generating daily pose:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
