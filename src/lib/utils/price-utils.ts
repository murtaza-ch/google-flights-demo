export const formatPrice = (
  price: number,
  currency: string = "USD"
): string => {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return formatter.format(price);
};

export const formatPriceRange = (
  min: number,
  max: number,
  currency: string = "USD"
): string => {
  if (min === max) {
    return formatPrice(min, currency);
  }
  return `${formatPrice(min, currency)} - ${formatPrice(max, currency)}`;
};

export const parsePrice = (priceString: string): number => {
  return parseFloat(priceString.replace(/[^0-9.]/g, ""));
};

export const getCurrencySymbol = (currency: string): string => {
  const symbols: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    PKR: "₨",
    INR: "₹",
  };
  return symbols[currency] || currency;
};
