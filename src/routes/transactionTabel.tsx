import { createFileRoute } from '@tanstack/react-router';
import { TransactionTable } from '@/pages/TransactionTable';

export const Route = createFileRoute('/transactionTabel')({
  component: TransactionTable,
});
