type TableCellValue = string | number | boolean | null | undefined;

export type TableCopyColumn<Row> = {
  header: string;
  getCellText: (row: Row) => TableCellValue;
};

function sanitizeCell(cell: TableCellValue): string {
  return String(cell ?? "").replace(/\r\n|[\t\r\n]/g, " ");
}

/** @description 화면에 표시한 열·행 순서대로 헤더를 포함한 TSV를 만든다. */
export function createTableTsv<Row>(
  columns: readonly TableCopyColumn<Row>[],
  rows: readonly Row[],
): string {
  if (columns.length === 0) return "";
  return [
    columns.map((column) => sanitizeCell(column.header)).join("\t"),
    ...rows.map((row) => columns.map((column) => sanitizeCell(column.getCellText(row))).join("\t")),
  ].join("\n");
}
