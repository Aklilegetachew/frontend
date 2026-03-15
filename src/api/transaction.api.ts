import { apiClient } from './axios.config';
import type { TransactionDTO, ApiResponse } from '../types/transaction.dto';

export interface GetTransactionsParams {
  page?: number;
  limit?: number;
  search?: string;
  bank_name?: string;
  transaction_status?: string;
}

export const getTransactions = async (params?: GetTransactionsParams): Promise<ApiResponse<TransactionDTO[]>> => {
  const response = await apiClient.get<ApiResponse<TransactionDTO[]>>('/payments/transactions', {
    params,
  });
  return response.data;
};
