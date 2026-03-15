export interface TransactionDTO {
  transaction_id: string;
  received_datetime: string;
  bank_name: string;
  transaction_type: string;
  transaction_status: string;
  status_reason: string | null;
  modified_datetime: string;
  transaction_amount: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  page: number;
  limit: number;
  totalRecords: number;
  totalPages: number;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
