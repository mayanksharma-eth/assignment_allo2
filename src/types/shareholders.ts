export type ShareCount = number | null;

export interface ShareholderItem {
  name: string;
  shares: ShareCount;
  percent: number;
  infoUrl: string | null;
  notes: string | null;
  details?: string | null;
  address?: string | null;
}

export interface ShareholderDataset {
  asOfDate: string;
  sourceLabel: string;
  sourceUrl: string;
  agmNote: string;
  items: ShareholderItem[];
}

export interface TransferCopyField {
  key: string;
  value: string;
}

export interface TransferBrokerInstruction {
  id: string;
  brokerName: string;
  dtcCode: string | null;
  transferAgent: string | null;
  markdown: string;
  copyFields: TransferCopyField[];
}

export interface ParsedTransferInstructions {
  introMarkdown: string;
  brokers: TransferBrokerInstruction[];
}
