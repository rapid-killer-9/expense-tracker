export const responses = {
  BadRequest: {
    description: "Invalid request.",
    content: {
      "application/json": {
        schema: { $ref: "#/components/schemas/ErrorResponse" },
      },
    },
  },
};
