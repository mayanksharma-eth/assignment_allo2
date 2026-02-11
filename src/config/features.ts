export const FEATURES = {
  enableShareholderSearch:
    process.env.NEXT_PUBLIC_ENABLE_SHAREHOLDER_SEARCH !== "false",
} as const;
