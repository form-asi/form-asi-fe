"use client";

import { useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { ADMIN_MESSAGES } from "@/features/admin/admin-messages";
import { createTableTsv, type TableCopyColumn } from "@/features/admin/lib/table-copy";

type AdminTableToolbarProps<Row> = {
  search: { text: string; placeholder: string; onSearchChange: (searchText: string) => void };
  filter?: { label: string; checked: boolean; onFilterChange: (checked: boolean) => void };
  columns: readonly TableCopyColumn<Row>[];
  rows: readonly Row[];
};

/** @description 검색·필터는 화면에서 제어하고, 복사는 전달된 현재 표시 행만 사용한다. */
export function AdminTableToolbar<Row>({
  search,
  filter,
  columns,
  rows,
}: AdminTableToolbarProps<Row>) {
  const filterId = useId();
  const [isCopying, setCopying] = useState(false);
  async function handleCopyTable() {
    if (isCopying) return;
    setCopying(true);
    try {
      await navigator.clipboard.writeText(createTableTsv(columns, rows));
      toast.success(ADMIN_MESSAGES.copied);
    } catch {
      toast.error(ADMIN_MESSAGES.copyFailed);
    } finally {
      setCopying(false);
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-3 bg-background p-3">
      <Input
        type="search"
        size="sm"
        className="h-9 w-60 rounded-sm text-label-sm"
        aria-label={search.placeholder}
        placeholder={search.placeholder}
        value={search.text}
        onChange={(event) => search.onSearchChange(event.target.value)}
      />
      {filter && (
        <div className="flex items-center gap-2">
          <Checkbox
            id={filterId}
            checked={filter.checked}
            onCheckedChange={filter.onFilterChange}
          />
          <label htmlFor={filterId} className="text-label-sm">
            {filter.label}
          </label>
        </div>
      )}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="ml-auto rounded-sm text-label-sm"
        loading={isCopying}
        disabled={rows.length === 0 || columns.length === 0}
        onClick={() => void handleCopyTable()}
      >
        {ADMIN_MESSAGES.copyAll}
      </Button>
    </div>
  );
}
