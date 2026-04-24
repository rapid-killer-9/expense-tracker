export const parseDate = (value: unknown): string | undefined => {
  if (typeof value !== "string" || value.trim() === "") return undefined;

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
};

export const nextUtcDay = (date: string): string => {
  const nextDate = new Date(date);
  nextDate.setUTCDate(nextDate.getUTCDate() + 1);
  return nextDate.toISOString();
};
