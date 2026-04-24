export type ErrorResponse = {
  error: string;
};

export const isErrorResponse = (value: unknown): value is ErrorResponse =>
  typeof value === "object" &&
  value !== null &&
  "error" in value &&
  typeof value.error === "string";
