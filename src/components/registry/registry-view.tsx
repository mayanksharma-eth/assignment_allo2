"use client";

import { Fragment, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPercent, formatShares } from "@/lib/formatters";
import {
  computeShareholderTotals,
  filterShareholders,
  sortShareholdersStable,
  type SortDirection,
  type SortField,
} from "@/lib/shareholder-utils";
import type { ShareholderItem } from "@/types/shareholders";

interface RegistryViewProps {
  items: ShareholderItem[];
  enableSearch: boolean;
}

type DesktopViewMode = "table" | "cards";
type ExpandedRows = Record<string, boolean>;

export function RegistryView({ items, enableSearch }: RegistryViewProps) {
  const [query, setQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("percent");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [desktopViewMode, setDesktopViewMode] = useState<DesktopViewMode>("table");
  const [expandedRows, setExpandedRows] = useState<ExpandedRows>({});

  const totals = useMemo(() => computeShareholderTotals(items), [items]);

  const shownItems = useMemo(() => {
    const filtered = filterShareholders(items, query);
    return sortShareholdersStable(filtered, sortField, sortDirection);
  }, [items, query, sortField, sortDirection]);

  const shownCount = shownItems.length;
  const totalCount = items.length;

  const updateSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((current) => (current === "desc" ? "asc" : "desc"));
      return;
    }

    setSortField(field);
    setSortDirection("desc");
  };

  const toggleExpandedRow = (key: string) => {
    setExpandedRows((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  const sortLabel = (field: SortField) => {
    const isActive = sortField === field;
    if (!isActive) {
      return null;
    }

    return sortDirection === "desc" ? (
      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
    ) : (
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
    );
  };

  return (
    <section>
      {enableSearch ? (
        <div className="relative mb-6">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="Search shareholders..."
            className="h-12 rounded-xl border-gray-200 pl-12"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            data-testid="shareholder-search"
          />
        </div>
      ) : null}

      <div
        className="mb-4 flex flex-col items-start justify-between gap-1 text-sm text-gray-500 sm:flex-row sm:items-center"
        data-testid="summary-line"
      >
        <span>
          {shownCount} of {totalCount} shareholders
        </span>
        <span>
          Total: <strong className="text-gray-900">{formatShares(totals.totalShares)} shares</strong> (
          {formatPercent(totals.totalPercent)})
        </span>
      </div>

      <div className="mb-4 hidden items-center justify-end gap-2 md:flex">
        <Button
          size="sm"
          variant={desktopViewMode === "table" ? "default" : "outline"}
          onClick={() => setDesktopViewMode("table")}
          data-testid="view-table"
        >
          Table
        </Button>
        <Button
          size="sm"
          variant={desktopViewMode === "cards" ? "default" : "outline"}
          onClick={() => setDesktopViewMode("cards")}
          data-testid="view-cards"
        >
          Cards
        </Button>
      </div>

      <div className="md:hidden">
        <ShareholderCards
          items={shownItems}
          expandedRows={expandedRows}
          onToggleExpanded={toggleExpandedRow}
        />
      </div>

      <div className="hidden md:block">
        {desktopViewMode === "cards" ? (
          <ShareholderCards
            items={shownItems}
            expandedRows={expandedRows}
            onToggleExpanded={toggleExpandedRow}
          />
        ) : (
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Shareholder Name</TableHead>
                  <TableHead className="text-right">
                    <button
                      className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gray-800"
                      type="button"
                      onClick={() => updateSort("shares")}
                      data-testid="sort-shares"
                    >
                      Shares
                      {sortLabel("shares")}
                    </button>
                  </TableHead>
                  <TableHead className="text-right">
                    <button
                      className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gray-800"
                      type="button"
                      onClick={() => updateSort("percent")}
                      data-testid="sort-percent"
                    >
                      %
                      {sortLabel("percent")}
                    </button>
                  </TableHead>
                  <TableHead className="w-24 text-left">Info</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shownItems.map((item, index) => {
                  const itemKey = getShareholderKey(item);
                  const hasInfo = hasExpandableInfo(item);
                  const isExpanded = Boolean(expandedRows[itemKey]);

                  return (
                    <Fragment key={itemKey}>
                      <TableRow data-testid={`table-row-${index}`}>
                        <TableCell
                          className="font-medium text-gray-900"
                          data-testid={`table-row-${index}-name`}
                        >
                          {item.name}
                        </TableCell>
                        <TableCell className="text-right tabular-nums text-gray-700">
                          {formatShares(item.shares)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums text-gray-700">
                          {formatPercent(item.percent)}
                        </TableCell>
                        <TableCell className="text-xs text-gray-500">
                          {hasInfo ? (
                            <button
                              type="button"
                              className="inline-flex items-center gap-1 font-medium text-gray-700 hover:text-gray-900"
                              onClick={() => toggleExpandedRow(itemKey)}
                              data-testid={`table-row-${index}-toggle`}
                              aria-expanded={isExpanded}
                            >
                              Details
                              {isExpanded ? (
                                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </button>
                          ) : item.infoUrl ? (
                            <a
                              href={item.infoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-blue-600 hover:underline"
                            >
                              Open
                            </a>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                      </TableRow>

                      {hasInfo && isExpanded ? (
                        <TableRow
                          className="bg-gray-50/60 hover:bg-gray-50/60"
                          data-testid={`table-row-${index}-expanded`}
                        >
                          <TableCell colSpan={4} className="pb-4 pt-3">
                            <ExpandedShareholderDetails item={item} />
                          </TableCell>
                        </TableRow>
                      ) : null}
                    </Fragment>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        )}
      </div>
    </section>
  );
}

function ShareholderCards({
  items,
  expandedRows,
  onToggleExpanded,
}: {
  items: ShareholderItem[];
  expandedRows: ExpandedRows;
  onToggleExpanded: (key: string) => void;
}) {
  return (
    <Card>
      <CardHeader className="border-b border-gray-100 py-3">
        <CardTitle className="text-sm font-medium text-gray-500">Shareholder</CardTitle>
      </CardHeader>
      <CardContent className="divide-y divide-gray-100 p-0">
        {items.map((item, index) => {
          const itemKey = getShareholderKey(item);
          const hasInfo = hasExpandableInfo(item);
          const isExpanded = Boolean(expandedRows[itemKey]);

          return (
            <article
              key={itemKey}
              className="px-4 py-3.5"
              data-testid={`card-row-${index}`}
            >
              <p className="truncate font-medium text-gray-900">{item.name}</p>

              <div className="mt-1 flex items-center gap-3 text-sm">
                <span className="tabular-nums text-gray-700">{formatShares(item.shares)} shares</span>
                <span className="tabular-nums text-gray-400">{formatPercent(item.percent)}</span>
              </div>

              {hasInfo ? (
                <button
                  type="button"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-gray-700"
                  onClick={() => onToggleExpanded(itemKey)}
                  data-testid={`card-row-${index}-toggle`}
                  aria-expanded={isExpanded}
                >
                  Details
                  {isExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              ) : null}

              {hasInfo && isExpanded ? (
                <div className="mt-3 border-t border-gray-100 pt-3" data-testid={`card-row-${index}-expanded`}>
                  <ExpandedShareholderDetails item={item} compact />
                </div>
              ) : null}
            </article>
          );
        })}
      </CardContent>
    </Card>
  );
}

function ExpandedShareholderDetails({
  item,
  compact = false,
}: {
  item: ShareholderItem;
  compact?: boolean;
}) {
  const headingClass = compact
    ? "text-[11px] uppercase tracking-wide text-gray-500"
    : "text-xs uppercase tracking-wide text-gray-500";
  const bodyClass = compact
    ? "mt-1 whitespace-pre-wrap text-sm leading-6 text-gray-700"
    : "mt-1 whitespace-pre-wrap text-sm leading-6 text-gray-700";

  return (
    <div className="space-y-3">
      {item.details ? (
        <div>
          <p className={headingClass}>Details</p>
          <p className={bodyClass}>{item.details}</p>
        </div>
      ) : null}

      {item.address ? (
        <div>
          <p className={headingClass}>Address</p>
          <p className={bodyClass}>{item.address}</p>
        </div>
      ) : null}

      {item.notes ? (
        <div>
          <p className={headingClass}>Notes</p>
          <p className={bodyClass}>{item.notes}</p>
        </div>
      ) : null}
    </div>
  );
}

function hasExpandableInfo(item: ShareholderItem): boolean {
  return Boolean(item.details || item.address || item.notes);
}

function getShareholderKey(item: ShareholderItem): string {
  return [
    item.name,
    item.shares === null ? "null" : String(item.shares),
    item.percent.toFixed(2),
    item.details ?? "",
    item.address ?? "",
    item.notes ?? "",
  ].join("::");
}
