import { Request } from "express";

export const firstQueryValue = (
  value: Request["query"][string],
): string | undefined => {
  if (Array.isArray(value)) return firstQueryValue(value[0]);
  if (typeof value === "string" && value.trim() !== "") return value.trim();
  return undefined;
};
