/**
 * Feature flags configuration
 * Can be overridden via environment variables
 */
export interface FeatureFlags {
  expressTransferEnabled: boolean;
  realtimeUpdatesEnabled: boolean;
  auditLogEnabled: boolean;
  roleBasedUIEnabled: boolean;
}

/**
 * Default feature flags
 */
export const defaultFeatureFlags: FeatureFlags = {
  expressTransferEnabled: true,
  realtimeUpdatesEnabled: true,
  auditLogEnabled: true,
  roleBasedUIEnabled: true,
};

/**
 * Get feature flags from environment or use defaults
 */
export const getFeatureFlags = (): FeatureFlags => {
  return {
    expressTransferEnabled:
      import.meta.env.VITE_EXPRESS_TRANSFER_ENABLED !== 'false' &&
      defaultFeatureFlags.expressTransferEnabled,
    realtimeUpdatesEnabled:
      import.meta.env.VITE_REALTIME_UPDATES_ENABLED !== 'false' &&
      defaultFeatureFlags.realtimeUpdatesEnabled,
    auditLogEnabled:
      import.meta.env.VITE_AUDIT_LOG_ENABLED !== 'false' &&
      defaultFeatureFlags.auditLogEnabled,
    roleBasedUIEnabled:
      import.meta.env.VITE_ROLE_BASED_UI_ENABLED !== 'false' &&
      defaultFeatureFlags.roleBasedUIEnabled,
  };
};

