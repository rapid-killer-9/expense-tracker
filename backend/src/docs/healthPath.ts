export const healthPath = {
  get: {
    summary: "Health check",
    responses: {
      "200": {
        description: "Server is healthy.",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/HealthResponse" },
          },
        },
      },
    },
  },
};
