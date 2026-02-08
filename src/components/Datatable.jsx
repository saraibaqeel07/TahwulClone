"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";

const DataTable = ({
  data,
  columns,
  enableCheckbox = false,
  onSelectionChange,
}) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 50,
  });
  const [rowSelection, setRowSelection] = useState({});

  // Notify parent component when selection changes
  useEffect(() => {
    if (enableCheckbox && onSelectionChange) {
      const selectedRows = Object.keys(rowSelection).map(
        (index) => data[Number.parseInt(index)]
      );
      onSelectionChange(selectedRows);
    }
  }, [rowSelection, data, enableCheckbox, onSelectionChange]);

  // Checkbox column (Tailwind styled)
  const checkboxColumn = useMemo(
    () => ({
      id: "select",
      header: ({ table }) => (
        <div className="flex items-center justify-center">
          <input
            type="checkbox"
            className="h-4 w-4 cursor-pointer rounded border-slate-300"
            checked={table.getIsAllRowsSelected()}
            ref={(el) => {
              if (!el) return;
              el.indeterminate = table.getIsSomeRowsSelected();
            }}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <input
            type="checkbox"
            className="h-4 w-4 cursor-pointer rounded border-slate-300"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ),
      size: 40,
    }),
    []
  );

  const tableColumns = useMemo(() => {
    return enableCheckbox ? [checkboxColumn, ...columns] : columns;
  }, [columns, enableCheckbox, checkboxColumn]);

  const table = useReactTable({
    data,
    columns: tableColumns,
    state: {
      globalFilter,
      sorting,
      pagination,
      rowSelection,
    },
    enableRowSelection: enableCheckbox,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="w-full">
      {/* Outer container (same as screenshot) */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {/* Table */}
        <div className="max-h-[380px] overflow-auto">
          <table className="w-full border-collapse">
            {/* Header */}
            <thead className="sticky top-0 z-10 bg-[#F5F8FB]">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} className="h-12">
                  {headerGroup.headers.map((header) => {
                    const isSortable =
                      header.column.columnDef.id !== "select" &&
                      header.column.getCanSort();

                    const sorted = header.column.getIsSorted();

                    return (
                      <th
                        key={header.id}
                        className="px-6 text-left text-[12px] font-semibold text-slate-500 whitespace-nowrap"
                      >
                        {header.isPlaceholder ? null : (
                          <div
                            className={`inline-flex items-center gap-2 ${
                              isSortable ? "cursor-pointer select-none" : ""
                            }`}
                            onClick={
                              isSortable
                                ? header.column.getToggleSortingHandler()
                                : undefined
                            }
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}

                            {/* Sort icon (same vibe as screenshot) */}
                            {isSortable && (
                              <span className="text-slate-400 text-[11px]">
                                {sorted === "asc"
                                  ? "↑"
                                  : sorted === "desc"
                                  ? "↓"
                                  : "↕"}
                              </span>
                            )}
                          </div>
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>

            {/* Body */}
            <tbody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className={`h-14 ${
                      enableCheckbox ? "cursor-pointer" : ""
                    } hover:bg-slate-50`}
                    onClick={
                      enableCheckbox ? () => row.toggleSelected() : undefined
                    }
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-6 text-[13px] text-slate-700 whitespace-nowrap"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={table.getAllColumns().length}
                    className="py-12 text-center text-lg font-semibold text-slate-600"
                  >
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination (minimal clean like screenshot) */}
        {table.getRowModel().rows.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3">
            <div className="text-sm text-slate-500">
              Page{" "}
              <span className="font-semibold text-slate-700">
                {table.getState().pagination.pageIndex + 1}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-700">
                {table.getPageCount()}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={table.getState().pagination.pageSize}
                onChange={(e) => table.setPageSize(Number(e.target.value))}
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none"
              >
                {[50, 100, 150].map((size) => (
                  <option key={size} value={size}>
                    {size} / page
                  </option>
                ))}
              </select>

              <button
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="h-9 rounded-lg border border-slate-200 px-4 text-sm text-slate-600 disabled:opacity-40"
              >
                Prev
              </button>

              <button
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="h-9 rounded-lg border border-slate-200 px-4 text-sm text-slate-600 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataTable;
