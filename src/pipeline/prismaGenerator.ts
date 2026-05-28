export function generatePrismaSchema(schema: any[]) {

  let prisma = `
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
`;

  for (const entity of schema) {

    const modelName = entity.name
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c: string) =>
        c.toUpperCase()
      )
      .replace(/\s+/g, "");

    prisma += `

model ${modelName} {
`;

    for (const field of entity.fields) {

      let prismaType = "String";

      switch (field.type) {

        case "number":
          prismaType = "Int";
          break;

        case "boolean":
          prismaType = "Boolean";
          break;

        case "date":
          prismaType = "DateTime";
          break;

        case "uuid":
          prismaType = "String";
          break;

        default:
          prismaType = "String";
      }

      let fieldLine =
        `  ${field.name} ${prismaType}`;

      if (field.isPrimary) {
        fieldLine += " @id";
      }

      if (field.isUnique) {
        fieldLine += " @unique";
      }

      if (
        field.name === "id" &&
        prismaType === "Int"
      ) {
        fieldLine +=
          " @default(autoincrement())";
      }

      prisma += fieldLine + "\n";
    }

    prisma += `}\n`;
  }

  return prisma;
}