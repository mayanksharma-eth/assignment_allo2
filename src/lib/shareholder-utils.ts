import type { ShareholderItem } from "@/types/shareholders";

export type SortField = "shares" | "percent";
export type SortDirection = "asc" | "desc";

export interface ShareholderTotals {
  totalShares: number;
  totalPercent: number;
}

export function computeShareholderTotals(
  items: ShareholderItem[],
): ShareholderTotals {
  return items.reduce(
    (accumulator, item) => {
      accumulator.totalShares += item.shares ?? 0;
      accumulator.totalPercent += item.percent;
      return accumulator;
    },
    {
      totalShares: 0,
      totalPercent: 0,
    },
  );
}

export function filterShareholders(
  items: ShareholderItem[],
  query: string,
): ShareholderItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return items;
  }

  return items.filter((item) => item.name.toLowerCase().includes(normalizedQuery));
}

export function sortShareholdersStable(
  items: ShareholderItem[],
  field: SortField,
  direction: SortDirection,
): ShareholderItem[] {
  const withIndex = items.map((item, index) => ({ item, index }));

  withIndex.sort((left, right) => {
    const byField = compareShareholders(left.item, right.item, field, direction);
    if (byField !== 0) {
      return byField;
    }

    return left.index - right.index;
  });

  return withIndex.map((entry) => entry.item);
}

function compareShareholders(
  left: ShareholderItem,
  right: ShareholderItem,
  field: SortField,
  direction: SortDirection,
): number {
  if (field === "shares") {
    if (left.shares === null && right.shares === null) {
      return 0;
    }
    if (left.shares === null) {
      return 1;
    }
    if (right.shares === null) {
      return -1;
    }

    return direction === "asc"
      ? left.shares - right.shares
      : right.shares - left.shares;
  }

  return direction === "asc"
    ? left.percent - right.percent
    : right.percent - left.percent;
}
