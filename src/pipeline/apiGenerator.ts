export function generateApiSpec(schema: any[]) {
  return schema.map((table) => ({
    entity: table.name,

    endpoints: [
      {
        method: "GET",
        path: `/api/${table.name}`,
        description: `Get all ${table.name}`,
      },

      {
        method: "POST",
        path: `/api/${table.name}`,
        description: `Create ${table.name}`,
      },

      {
        method: "PUT",
        path: `/api/${table.name}/:id`,
        description: `Update ${table.name}`,
      },

      {
        method: "DELETE",
        path: `/api/${table.name}/:id`,
        description: `Delete ${table.name}`,
      },
    ],
  }));
}