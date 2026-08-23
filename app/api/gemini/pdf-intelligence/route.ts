import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { action, text, targetLanguage } = await req.json();

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "Text content is required for AI processing." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured on the server." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    let systemPrompt = "You are an expert AI Document Intelligence assistant for Dream Pixel Technology.";
    let userPrompt = "";

    if (action === "summarize") {
      systemPrompt = "You are an expert document summarizer. Analyze the text extracted from a PDF document and provide a clear, well-structured, professional executive summary with key takeaways, action points, and important dates/details in clean markdown format.";
      userPrompt = `Please summarize this document concisely and highlight critical information:\n\n${text.slice(0, 100000)}`;
    } else if (action === "translate") {
      const targetLang = targetLanguage || "Hindi";
      systemPrompt = `You are a professional document translator. Translate the given text accurately and naturally into ${targetLang}. Preserve the original formatting, headings, bullet points, and tone.`;
      userPrompt = `Translate the following text into ${targetLang}:\n\n${text.slice(0, 100000)}`;
    } else if (action === "to_markdown") {
      systemPrompt = "You are an expert at converting document text into clean, valid, beautifully structured GitHub Flavored Markdown (GFM). Extract headings, tables, blockquotes, lists, and bold terms accurately.";
      userPrompt = `Convert the following document text into rich, beautifully structured Markdown format:\n\n${text.slice(0, 100000)}`;
    } else if (action === "explain") {
      systemPrompt = "You are a friendly legal and citizen document explainer for Dream Pixel Technology cyber cafe. Explain complex legal, government, or technical terms in the text in simple, easy-to-understand words.";
      userPrompt = `Explain this document in simple everyday language for a citizen:\n\n${text.slice(0, 100000)}`;
    } else {
      userPrompt = text.slice(0, 100000);
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.3,
      },
    });

    return NextResponse.json({
      result: response.text || "No response generated.",
      action,
    });
  } catch (error: any) {
    console.error("Error in PDF Intelligence API:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process document with AI." },
      { status: 500 }
    );
  }
}
