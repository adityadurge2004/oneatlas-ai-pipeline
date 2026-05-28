import { groq } from "@/ai/groq";
import { DataSchema } from "@/schemas/dataSchema";

export async function generateSchema(appIntent: any) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "system",
        content: `
Generate a database schema from the app intent.

Return ONLY valid JSON.

Rules:
- Every entity must include tenantId field
- Include relations where appropriate
- Include id primary key
- Use snake_case table names
- Relations must be consistent
`,
      },

      {
        role: "user",
        content: JSON.stringify(appIntent),
      },
    ],

    temperature: 0,
  });

  const content = completion.choices[0]?.message?.content;

  if (!content) {
    throw new Error("No schema response from AI");
  }

  const cleanedContent = content
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  console.log("RAW SCHEMA RESPONSE:");
  console.log(cleanedContent);

  let parsed = JSON.parse(cleanedContent);

if (!Array.isArray(parsed)) {
  console.log("INVALID SCHEMA STRUCTURE:");
  console.log(parsed);

  if (parsed.entities && Array.isArray(parsed.entities)) {
    parsed = parsed.entities;
  } else if (parsed.schema && Array.isArray(parsed.schema)) {
    parsed = parsed.schema;
  } else if (parsed.tables && Array.isArray(parsed.tables)) {
  parsed = parsed.tables.map((table: any) => ({
    name: table.name,
    tableName: table.name,
    fields: table.fields || [],
    relations: [],
  }));
}

  else if (parsed.data && Array.isArray(parsed.data)) {
    parsed = parsed.data;
  } else {
    return [];
  }
}
for (const entity of parsed) {

  entity.tableName =
    entity.tableName ||
    entity.name.toLowerCase().replace(/\s+/g, "_");

  entity.relations = entity.relations || [];

  entity.fields = (entity.fields || []).map(
    (field: any) => {

      let fieldType = "string";

      const rawType =
        field.type?.toLowerCase?.() || "";

      if (
        rawType.includes("int") ||
        rawType.includes("number")
      ) {
        fieldType = "number";
      } else if (
        rawType.includes("bool")
      ) {
        fieldType = "boolean";
      } else if (
        rawType.includes("date")
      ) {
        fieldType = "date";
      } else if (
        rawType.includes("uuid")
      ) {
        fieldType = "uuid";
      }

      return {
        name: field.name || "unknown_field",

        type: fieldType,

        nullable:
          field.nullable ?? false,

        isRelation:
          field.isRelation ?? false,

        isPrimary:
          field.isPrimary ?? false,

        isUnique:
          field.isUnique ?? false,
      };
    }
  );

  const hasTenantId = entity.fields.some(
    (field: any) =>
      field.name === "tenantId"
  );

  if (!hasTenantId) {
    entity.fields.push({
      name: "tenantId",
      type: "uuid",
      nullable: false,
      isRelation: false,
      isPrimary: false,
      isUnique: false,
    });
  }
}

console.log("FINAL SCHEMA:", parsed);

return DataSchema.parse(parsed);
}