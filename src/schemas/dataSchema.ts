import { z } from "zod";

export const FieldSchema = z.object({
  name: z.string(),

  type: z.enum([
    "string",
    "number",
    "boolean",
    "date",
    "uuid",
  ]),

  nullable: z.boolean(),

  isRelation: z.boolean(),

  isPrimary: z.boolean(),

  isUnique: z.boolean(),
});

export const RelationSchema = z.object({
  type: z.enum([
    "hasMany",
    "belongsTo",
    "hasOne",
  ]),

  target: z.string(),

  foreignKey: z.string(),

  onDelete: z.enum([
    "cascade",
    "restrict",
    "set_null",
  ]),
});

export const EntitySchema = z.object({
  name: z.string(),

  tableName: z.string(),

  fields: z.array(FieldSchema),

  relations: z.array(RelationSchema),
});

export const DataSchema = z.array(EntitySchema);

export type IDataSchema = z.infer<typeof DataSchema>;