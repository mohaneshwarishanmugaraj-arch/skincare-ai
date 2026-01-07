import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  const { skinType, concerns, age, goals } = await req.json();
  
  const prompt = `Skincare routine for ${age}, ${skinType} skin, concerns: ${concerns.join(', ')}, goal: ${goals}
Return ONLY JSON: {"morning":[{step:1,productType:"Cleanser",productName:"...",duration:60}], "evening":[], "tips":[]}`;

  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }]
  });
  
  return NextResponse.json({ routine: JSON.parse(res.choices[0].message.content || '{}') });
}
