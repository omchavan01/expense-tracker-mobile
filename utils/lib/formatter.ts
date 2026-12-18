export const formatAmount = (amount: number, locale = "en-US") => {
  if (!amount || isNaN(amount)) return "";
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const stripAmount = (amount: string) => {
  if (!amount) return "";
  return amount.replace(/[^\d.]/g, "");
};
