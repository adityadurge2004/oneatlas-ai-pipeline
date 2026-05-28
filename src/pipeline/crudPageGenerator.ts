export function generateCrudPages(schema: any[]) {
  return schema.map((table) => ({
    pageName: table.name,

    route: `/${table.name}`,

    tableColumns: table.fields.map(
      (field: any) => field.name
    ),

    formFields: table.fields.map(
      (field: any) => ({
        name: field.name,
        type: field.type,
      })
    ),

    actions: [
      "Create",
      "Read",
      "Update",
      "Delete",
    ],
  }));
}