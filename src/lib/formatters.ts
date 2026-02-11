import type { ShareCount } from "@/types/shareholders";

const sharesFormatter = new Intl.NumberFormat("en-US");

export function formatShares(shares: ShareCount): string {
  if (shares === null) {
    return "-";
  }

  return sharesFormatter.format(shares);
}

export function formatPercent(percent: number): string {
  return `${percent.toFixed(2)}%`;
}

export function formatAsOfDate(dateText: string): string {
  const date = new Date(`${dateText}T00:00:00.000Z`);

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
