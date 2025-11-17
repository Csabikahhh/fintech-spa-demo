/**
 * API configuration
 */
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  timeout: 30000,
  wsURL: import.meta.env.VITE_WS_URL || 'ws://localhost:3001',
} as const;

/**
 * API endpoints
 */
export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
    me: '/auth/me',
  },
  payments: {
    list: '/payments',
    detail: (id: string) => `/payments/${id}`,
    create: '/payments',
    update: (id: string) => `/payments/${id}`,
    statusUpdates: '/payments/status-updates',
  },
  audit: {
    log: '/audit/log',
  },
} as const;

