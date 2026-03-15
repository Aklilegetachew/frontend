import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { getTransactions, type GetTransactionsParams } from '../api/transaction.api';

export const useTransactions = (params?: GetTransactionsParams) => {
  return useQuery({
    queryKey: ['transactions', params],
    queryFn: () => getTransactions(params),
    placeholderData: keepPreviousData,
    staleTime: 60000,
    refetchOnWindowFocus: true,
    retry: 1,
  });
};
