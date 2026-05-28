export function generateAppSpec(schema: any[]) {

  const pages = [];
  const apiEndpoints = [];

  for (const entity of schema) {

    const route =
      "/" + entity.tableName;

    pages.push({
      name: entity.name,
      route,
      layout: "list",
      entity: entity.name,
      components: [
        "table",
        "form",
      ],
    });

    apiEndpoints.push({
      path: `/api/${entity.tableName}`,
      method: "GET",
      description:
        `Fetch all ${entity.name}`,
      entity: entity.name,
      authRequired: true,
      rateLimited: false,
    });

    apiEndpoints.push({
      path: `/api/${entity.tableName}`,
      method: "POST",
      description:
        `Create ${entity.name}`,
      entity: entity.name,
      authRequired: true,
      rateLimited: false,
    });
  }

  const authRules = {
    roles: [
      "admin",
      "manager",
      "user",
    ],

    permissions: schema.map(
      (entity) => ({
        entity: entity.name,

        admin: {
          read: true,
          write: true,
          delete: true,
        },

        manager: {
          read: true,
          write: true,
          delete: false,
        },

        user: {
          read: true,
          write: false,
          delete: false,
        },
      })
    ),
  };

  const workflowStubs = [
    {
      name:
        "Send WhatsApp notification when lead closes",

      trigger: {
        entity: "leads",
        event: "status_changed",
      },

      integration: "whatsapp",

      action:
        "send_template_message",

      payload: {
        phoneNumber:
          "client.phone",
        message:
          "Your lead status has changed",
      },
    },
  ];

  return {
    pages,
    apiEndpoints,
    authRules,
    workflowStubs,
  };
}