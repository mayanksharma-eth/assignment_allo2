import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";

import type { ShareholderDataset } from "@/types/shareholders";

const shareholderDataPath = path.join(process.cwd(), "data", "shareholders.json");
const transferMarkdownPath = path.join(
  process.cwd(),
  "content",
  "transfer-instructions.md",
);

export const getShareholderDataset = cache(async (): Promise<ShareholderDataset> => {
  const content = await fs.readFile(shareholderDataPath, "utf8");
  return JSON.parse(content) as ShareholderDataset;
});

export const getTransferInstructionsMarkdown = cache(async (): Promise<string> => {
  return fs.readFile(transferMarkdownPath, "utf8");
});
