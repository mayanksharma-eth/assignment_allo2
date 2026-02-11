"use client";

import { useMemo, useState } from "react";
import { Building2, ChevronDown } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import type { ParsedTransferInstructions } from "@/types/shareholders";

import { CopyFieldGrid } from "./copy-field-grid";

interface TransferMarkdownProps {
  instructions: ParsedTransferInstructions;
}

export function TransferMarkdown({ instructions }: TransferMarkdownProps) {
  const brokers = instructions.brokers;
  const [selectedBrokerId, setSelectedBrokerId] = useState<string>(brokers[0]?.id ?? "");

  const selectedBroker = useMemo(
    () => brokers.find((broker) => broker.id === selectedBrokerId) ?? brokers[0] ?? null,
    [brokers, selectedBrokerId],
  );

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
        <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">DTC Transfer Instructions</h2>
        <p className="mt-3 text-base text-gray-500 sm:text-lg">
          Select your broker/custodian from the dropdown below to view transfer instructions.
        </p>

        {brokers.length > 0 ? (
          <div className="mt-6">
            <label
              htmlFor="broker-select"
              className="mb-3 block text-xl font-semibold text-gray-900 sm:text-2xl"
            >
              Select Broker/Custodian
            </label>

            <div className="relative">
              <select
                id="broker-select"
                data-testid="broker-select"
                value={selectedBrokerId}
                onChange={(event) => setSelectedBrokerId(event.target.value)}
                className="h-14 w-full appearance-none rounded-xl border border-gray-300 bg-white px-4 pr-12 text-base font-medium text-gray-900 outline-none transition focus:border-gray-900 sm:text-2xl"
              >
                {brokers.map((broker) => (
                  <option key={broker.id} value={broker.id}>
                    {broker.brokerName}
                    {broker.dtcCode ? ` (${broker.dtcCode})` : ""}
                  </option>
                ))}
              </select>

              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 h-6 w-6 -translate-y-1/2 text-gray-500"
                aria-hidden="true"
              />
            </div>
          </div>
        ) : null}
      </div>

      {selectedBroker ? (
        <>
          <div
            className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6"
            data-testid="selected-broker-card"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-md border border-gray-200 bg-gray-50 p-2">
                <Building2 className="h-5 w-5 text-gray-500" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xl font-semibold text-gray-900 sm:text-2xl">
                  {selectedBroker.brokerName}
                </p>
                <p className="mt-1 text-lg text-gray-500">
                  DTC Participant Code: {selectedBroker.dtcCode ?? "—"}
                </p>
              </div>
            </div>
          </div>

          <CopyFieldGrid fields={selectedBroker.copyFields} />

          <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
            <h3 className="mb-4 text-2xl font-semibold text-gray-900 sm:text-3xl">
              Transfer Instructions
            </h3>
            <article className="markdown-content" data-testid="transfer-markdown">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {selectedBroker.markdown}
              </ReactMarkdown>
            </article>
          </div>
        </>
      ) : null}

      {instructions.introMarkdown ? (
        <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <article className="markdown-content" data-testid="transfer-intro-markdown">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {instructions.introMarkdown}
            </ReactMarkdown>
          </article>
        </div>
      ) : null}
    </section>
  );
}
