import { askGemini } from "@/lib/gemini";
import * as cheerio from "cheerio";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();
    if (!url) {
      return Response.json({ error: "No URL provided" });
    }

    if (!url.startsWith("http")) {
      return Response.json({ error: "Invalid URL" });
    }

    // fetch website
    const res = await fetch(url);
    const html = await res.text();

    // extract text
    const $ = cheerio.load(html);
    const text = $("body").text().replace(/\s+/g, " ").slice(0, 8000);

    // call Gemini
    const prompt = `
You are a helping AI website auditor.

You must respond ONLY with valid JSON. Return the response in short.

Rules:
- No markdown
- No backticks
- No extra text
- Output must be parseable by JSON.parse()

Evaluate the website for:
- content structure
- readability
- SEO readiness
- presence of FAQs
- heading hierarchy
- clarity for AI systems

Schema:
{
  "score": number (0-100),
  "issues": string[] (5 items),
  "summary": string
}

Website content:
...
${text}
`;

    const raw = await askGemini({ content: prompt });
    console.log(raw);
    // @ts-ignore
    const parsed = safeParse(raw);

    return Response.json(parsed);
  } catch (err: any) {
    return Response.json(
      { error: "Failed to analyze site", details: err.message },
      { status: 500 },
    );
  }
}

function safeParse(raw: string) {
  try {
    return JSON.parse(raw);
  } catch {
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Invalid JSON from model");
    return JSON.parse(match[0]);
  }
}
