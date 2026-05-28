import { extractIntent } from "@/pipeline/intentExtraction";
import { generateSchema } from "@/pipeline/schemaGeneration";
import { NextResponse } from "next/server";
import { generatePrismaSchema } from "@/pipeline/prismaGenerator";
import { generateAppSpec } from "@/pipeline/appSpecGeneration";
import { generateApiSpec } from "@/pipeline/apiGenerator";
import { generateCrudPages } from "@/pipeline/crudPageGenerator";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const intent = await extractIntent(body.prompt);

    const schema = await generateSchema(intent);
    const prismaSchema =
     generatePrismaSchema(schema);

    const apiSpec = generateApiSpec(schema);

    const crudPages =
  generateCrudPages(schema);

    const appSpec =
     generateAppSpec(schema);
    return NextResponse.json({
      intent,
      schema,
      prismaSchema,
      appSpec,
      apiSpec,
      crudPages,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Pipeline failed",
      },
      {
        status: 500,
      }
    );
  }
}