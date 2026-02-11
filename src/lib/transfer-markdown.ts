import type {
  ParsedTransferInstructions,
  TransferBrokerInstruction,
  TransferCopyField,
} from "@/types/shareholders";

const copyFieldRegex = /^-\s+\*\*(.+?):\*\*\s+`([^`]+)`\s*$/gm;
const dtcCodeRegex = /^-\s+\*\*DTC(?:\s+Participant)? Code:\*\*\s+`?([^`\n]+)`?\s*$/im;
const transferAgentRegex = /^-\s+\*\*Transfer Agent:\*\*\s+`?([^`\n]+)`?\s*$/im;
const topHeadingRegex = /^#\s+.+$/m;

export function extractCopyFields(markdown: string, limit = 24): TransferCopyField[] {
  const fields: TransferCopyField[] = [];
  const seen = new Set<string>();

  for (const match of markdown.matchAll(copyFieldRegex)) {
    const key = match[1].trim();
    const value = match[2].trim();
    const dedupe = `${key}::${value}`;

    if (!seen.has(dedupe)) {
      seen.add(dedupe);
      fields.push({ key, value });
    }

    if (fields.length >= limit) {
      break;
    }
  }

  return fields;
}

function toId(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function dedupeCopyFields(fields: TransferCopyField[]): TransferCopyField[] {
  const deduped: TransferCopyField[] = [];
  const seen = new Set<string>();

  for (const field of fields) {
    const key = field.key.trim();
    const value = field.value.trim();
    const signature = `${key}::${value}`;

    if (!value || seen.has(signature)) {
      continue;
    }

    seen.add(signature);
    deduped.push({ key, value });
  }

  return deduped;
}

function stripBrokerMeta(content: string): string {
  return content
    .replace(/^\s*-\s+\*\*DTC(?:\s+Participant)? Code:\*\*\s+`?[^`\n]+`?\s*$/gim, "")
    .replace(/^\s*-\s+\*\*Transfer Agent:\*\*\s+`?[^`\n]+`?\s*$/gim, "")
    .replace(/^\n+/, "")
    .trim();
}

function extractH2Sections(markdown: string): Array<{ title: string; content: string }> {
  const sections: Array<{ title: string; content: string }> = [];
  const lines = markdown.split("\n");

  let currentTitle: string | null = null;
  let currentLines: string[] = [];

  const pushSection = () => {
    if (!currentTitle) {
      return;
    }

    sections.push({
      title: currentTitle,
      content: currentLines.join("\n").trim(),
    });
  };

  for (const line of lines) {
    if (line.startsWith("## ")) {
      pushSection();
      currentTitle = line.slice(3).trim();
      currentLines = [];
      continue;
    }

    if (currentTitle) {
      currentLines.push(line);
    }
  }

  pushSection();

  return sections;
}

function buildBrokerInstruction(
  title: string,
  content: string,
  index: number,
): TransferBrokerInstruction | null {
  const dtcMatch = content.match(dtcCodeRegex);
  if (!dtcMatch) {
    return null;
  }

  const dtcCode = dtcMatch[1].trim();
  const transferAgent = content.match(transferAgentRegex)?.[1]?.trim() ?? null;
  const cleanedMarkdown = stripBrokerMeta(content);

  const copyFields = dedupeCopyFields([
    { key: "DTC Code", value: dtcCode },
    ...(transferAgent ? [{ key: "Transfer Agent", value: transferAgent }] : []),
    ...extractCopyFields(content, 48),
  ]);

  return {
    id: toId(`${title}-${dtcCode || index}`),
    brokerName: title,
    dtcCode: dtcCode || null,
    transferAgent,
    markdown: cleanedMarkdown,
    copyFields,
  };
}

export function parseTransferInstructions(markdown: string): ParsedTransferInstructions {
  const normalized = markdown.replace(/\r\n/g, "\n").trim();
  const withoutHeading = normalized.replace(topHeadingRegex, "").trim();
  const sections = extractH2Sections(withoutHeading);

  if (sections.length === 0) {
    return {
      introMarkdown: withoutHeading,
      brokers: [],
    };
  }

  const brokers: TransferBrokerInstruction[] = [];
  const introSections: string[] = [];

  sections.forEach((section, index) => {
    const broker = buildBrokerInstruction(section.title, section.content, index);

    if (broker) {
      brokers.push(broker);
      return;
    }

    introSections.push(`## ${section.title}\n\n${section.content}`.trim());
  });

  return {
    introMarkdown: introSections.join("\n\n"),
    brokers,
  };
}
