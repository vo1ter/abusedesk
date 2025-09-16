import {
    useReactTable,
    createColumnHelper,
    getCoreRowModel,
    getPaginationRowModel,
    flexRender,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export interface Report {
    reportId: number,
    subject: String,
    from: String,
    date: String,
    status: String,
}

interface ReportsTableProps {
    data: Report[],
    isLoading: boolean,
    error: Error | null
}

const columnHelper = createColumnHelper<Report>();

const columns = [
    columnHelper.accessor("subject", {
        header: "Subject",
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("from", {
        header: "From",
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("date", {
        header: "Date",
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => info.getValue(),
    }),
];

export default function ReportsTable({ data, isLoading, error }: ReportsTableProps) {
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 13,
    });

    const table = useReactTable({
        data: data as Report[],
        columns,
        state: {
            pagination,
        },
        onPaginationChange: setPagination,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    });

    return (
        <div className="overflow-x-auto rounded-md border border-zinc-800 shadow-lg backdrop-blur-md">
            {
                (isLoading) &&
                <div className="w-full mx-auto text-center p-4">
                    Loading...
                </div>
            }
            {
                (!isLoading && error) &&
                <div className="w-full mx-auto text-center p-4">
                    Error: {error.message}
                </div>
            }
            {
                (!isLoading && !error && data) &&
                <>
                <table className="min-w-full text-left text-sm">
                    <thead className="bg-transparent">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th key={header.id} className="px-4 py-2 text-zinc-200">
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map((row) => {
                            return (
                                <tr
                                    key={row.id}
                                    className="border-b border-zinc-800 last:border-0 bg-zinc-800/40 cursor-pointer hover:bg-zinc-700/50"
                                    onClick={() => window.location.href = `/${row.original.reportId}`}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <td key={cell.id} className="px-5 py-4 text-zinc-300">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                <div className="flex items-center justify-center gap-4 py-3 text-zinc-300">
                    <button className="px-2 py-1 rounded bg-zinc-700 disabled:opacity-50 cursor-pointer disabled:cursor-default" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                        <ChevronLeft />
                    </button>
                    <div className="flex items-center gap-2">
                        {table.getState().pagination.pageIndex + 1} / {table.getPageCount()}
                    </div>
                    <button className="px-2 py-1 rounded bg-zinc-700 disabled:opacity-50 cursor-pointer disabled:cursor-default" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                        <ChevronRight />
                    </button>
                </div>
                </>
            }
        </div>
    );
}
