import { useState } from 'react';
import type { ColumnDef } from '@tanstack/react-table';
import type { TransactionDTO } from '../types/transaction.dto';
import { useTransactions } from '../hook/useTransactions';
import { DataTable } from '@/components/DataTable';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';

export function TransactionTable() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);
  
  const { data, isLoading, error, refetch } = useTransactions({ page, limit });

  const columns: ColumnDef<TransactionDTO>[] = [
    {
      accessorKey: 'transaction_id',
      header: 'ID',
      meta: { className: "hidden lg:table-cell" },
      cell: ({ row }) => <span className="font-medium">{row.getValue('transaction_id')}</span>,
    },
    {
      accessorKey: 'received_datetime',
      header: 'Date Received',
      meta: { className: "hidden md:table-cell" },
      cell: ({ row }) => {
        return <span className="text-slate-500">{new Date(row.original.received_datetime).toLocaleString()}</span>;
      }
    },
    {
      accessorKey: 'bank_name',
      header: 'Bank Name',
      meta: { className: "hidden sm:table-cell" },
    },
    {
      accessorKey: 'transaction_type',
      header: 'Type',
    },
    {
      accessorKey: 'transaction_amount',
      header: 'Amount',
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue('transaction_amount'));
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'ETB',
        }).format(amount);
        return <span className="font-semibold text-slate-800">{formatted}</span>;
      },
    },
    {
      accessorKey: 'transaction_status',
      header: 'Status',
      cell: ({ row }) => {
        const status = row.getValue('transaction_status') as string;
        let badgeClass = 'bg-yellow-100 text-yellow-800';
        if (status.toUpperCase() === 'SUCCESS') badgeClass = 'bg-green-100 text-green-800';
        if (status.toUpperCase() === 'FAILED') badgeClass = 'bg-red-100 text-red-800';
        
        return (
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${badgeClass}`}>
                {status}
            </span>
        );
      }
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8 lg:p-12 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Transaction Management</h1>
            <p className="text-sm text-slate-500">View and monitor all API transaction records efficiently.</p>
          </div>
          <Button 
            onClick={() => refetch()} 
            disabled={isLoading}
            className="bg-green-600 hover:bg-green-700 text-white shadow-lg transition-all flex items-center gap-2 rounded-full px-5 border-0"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? 'Refreshing...' : 'Refresh Data'}
          </Button>
        </div>

        {error ? (
          <div className="flex items-center gap-3 p-4 bg-red-50 text-red-800 border-l-4 border-red-500 rounded-r-md">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <p className="text-sm font-medium">Error loading data from API.</p>
          </div>
        ) : null}

        <DataTable 
          columns={columns} 
          data={data?.data || []} 
          pageCount={data?.totalPages}
          onPaginationChange={(newPage, newLimit) => {
              setPage(newPage);
              setLimit(newLimit);
          }}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
