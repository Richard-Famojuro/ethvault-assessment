import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from '@tanstack/react-table';


const TransactionTable = ({ data }: { data: { date: string; action: string; amount: string }[] }) => {
const [hoveredRow, setHoveredRow] = React.useState<string | null>(null);

  const columns = [
  {
    accessorKey: 'date',
    header: 'Date',
    cell: (info: any) => info.getValue(),
  },
  {
    accessorKey: 'action',
    header: 'Action',
    cell: (info: any) => info.getValue(),
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    cell: (info: any) => `$${info.getValue()}`,
  },
];


  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
  <div className="overflow-auto whitespace-nowrap scrollbar-hide">
  <div className="align-middle inline-block min-w-full">
    <div className="overflow-hidden rounded-xl bg-white/10 border border-gray-700">
      <table className="min-w-full divide-y divide-[var(--background)]">
        <thead className="bg-[var(--primary)]/30">
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  className="text-left text-sm font-light p-4 text-[var(--foreground)]/80 tracking-wider capitalize"
                >
                  <div className="flex items-center gap-1">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-[var(--background)]">
          {table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map(row => {
              const isHovered = hoveredRow === row.id;
              return (
                <tr
                  key={row.id}
                  onMouseEnter={() => setHoveredRow(row.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className={`relative transition-all duration-300 ${
                    isHovered
                      ? 'bg-black/30 opacity-60 cursor-not-allowed'
                      : 'hover:bg-[var(--primary)]/15 cursor-pointer'
                  }`}
                >
                  {row.getVisibleCells().map(cell => (
                    <td
                      key={cell.id}
                      className="p-4 text-sm text-left whitespace-nowrap relative"
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan={table.getAllColumns().length}
                className="text-center text-sm py-6 text-[var(--grey)]"
              >
                No results found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
</div>

  );
};

export default TransactionTable;



/*
    <div className="bg-white/10 p-4 rounded-xl border border-gray-700">
      <h3 className="text-lg font-semibold mb-4">Transaction History</h3>
      <table className="w-full text-sm">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id} className="text-[var(--grey)] text-left">
              {headerGroup.headers.map(header => (
                <th key={header.id} className="pb-2">
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id} className="border-t border-gray-700">
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="py-2">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
*/