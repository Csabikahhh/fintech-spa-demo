/**
 * Payment status type
 */
export type PaymentStatus = 
  | 'PENDING'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELLED';

/**
 * Payment status constants for type-safe usage
 */
export const PaymentStatusValues = {
  PENDING: 'PENDING' as PaymentStatus,
  PROCESSING: 'PROCESSING' as PaymentStatus,
  COMPLETED: 'COMPLETED' as PaymentStatus,
  FAILED: 'FAILED' as PaymentStatus,
  CANCELLED: 'CANCELLED' as PaymentStatus,
} as const;

/**
 * Payment currency codes
 */
export type Currency = 'HUF' | 'EUR' | 'USD' | 'GBP';

/**
 * Payment status timeline entry
 */
export interface PaymentStatusTimeline {
  status: PaymentStatus;
  timestamp: string;
  message?: string;
}

/**
 * Payment order entity
 */
export interface Payment {
  id: string;
  beneficiaryName: string;
  beneficiaryIban: string;
  amount: number;
  currency: Currency;
  reference?: string;
  status: PaymentStatus;
  isExpress: boolean;
  createdAt: string;
  updatedAt: string;
  transactionId?: string;
  statusTimeline?: PaymentStatusTimeline[];
  createdBy?: string;
  userRole?: 'business' | 'retail';
}

/**
 * Payment creation request payload
 */
export interface CreatePaymentRequest {
  beneficiaryName: string;
  beneficiaryIban: string;
  amount: number;
  currency: Currency;
  reference?: string;
  isExpress?: boolean;
}

/**
 * Payment list query parameters
 */
export interface PaymentListQuery {
  status?: PaymentStatus;
  search?: string;
  page?: number;
  limit?: number;
}

/**
 * Payment list response
 */
export interface PaymentListResponse {
  payments: Payment[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Payment status update event (Kafka-like)
 */
export interface PaymentStatusUpdateEvent {
  paymentId: string;
  oldStatus: PaymentStatus;
  newStatus: PaymentStatus;
  timestamp: string;
  message?: string;
  topic: 'payment-status-updates';
}

