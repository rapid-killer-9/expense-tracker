export const parseMoneyToPaise = (value: unknown): number | undefined => {
  if (typeof value !== "number" && typeof value !== "string") return undefined;

  const normalized = String(value).trim();
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return undefined;

  const [rupees, paise = ""] = normalized.split(".");
  const amountPaise = Number(rupees) * 100 + Number(paise.padEnd(2, "0"));

  return Number.isSafeInteger(amountPaise) && amountPaise > 0
    ? amountPaise
    : undefined;
};
