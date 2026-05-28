import { groq } from "@/ai/groq";
import { AppIntentSchema } from "@/schemas/appIntent";

export async function extractIntent(prompt: string) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "system",
        content: `
Extract app intent from the user prompt.

Return ONLY valid JSON.

Required fields:
- appName
- appType
- features
- entities
- integrations_requested
- assumptions
`,
      },

      {
        role: "user",
        content: prompt,
      },
    ],

    temperature: 0,
  });

  const content = completion.choices[0]?.message?.content;

  if (!content) {
    throw new Error("No response from AI");
  }

  const cleanedContent = content
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

const parsed = JSON.parse(cleanedContent);

if (!parsed.assumptions) {
  parsed.assumptions = [];
}

const validTypes = [
  "crm",
  "project_management",
  "ecommerce",
  "hr_tool",
  "inventory",
  "content_platform",
  "analytics",
  "custom",
];

if (!validTypes.includes(parsed.appType)) {
  const lowerType = parsed.appType?.toLowerCase?.() || "";

  if (lowerType.includes("crm")) {
    parsed.appType = "crm";
  } else if (lowerType.includes("project")) {
    parsed.appType = "project_management";
  } else if (lowerType.includes("commerce")) {
    parsed.appType = "ecommerce";
  } else {
    parsed.appType = "custom";
  }
}

console.log("FINAL PARSED OUTPUT:", parsed);

return AppIntentSchema.parse(parsed);
}