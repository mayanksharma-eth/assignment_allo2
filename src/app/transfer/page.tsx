import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { TransferMarkdown } from "@/components/transfer/transfer-markdown";
import {
  getShareholderDataset,
  getTransferInstructionsMarkdown,
} from "@/lib/data-source";
import { parseTransferInstructions } from "@/lib/transfer-markdown";

export const metadata: Metadata = {
  title: "Shareholders Transfer Instructions",
  description:
    "Step-by-step transfer instructions for BNC shareholders based on publicly available guidance.",
};

export default async function TransferPage() {
  const [dataset, transferMarkdown] = await Promise.all([
    getShareholderDataset(),
    getTransferInstructionsMarkdown(),
  ]);
  const instructions = parseTransferInstructions(transferMarkdown);

  return (
    <SiteShell subtitle="Shareholders Transfer Instructions" dataset={dataset}>
      <TransferMarkdown instructions={instructions} />
    </SiteShell>
  );
}
