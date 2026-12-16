export const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "Dhanbad PetCare",
  tenantId: process.env.NEXT_PUBLIC_TENANT_ID ?? "dhanbad-petcare",
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE ?? "+91-00000-00000",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "support@example.com",
  apiBaseUrl: process.env.API_BASE_URL ?? "",
  consoleAdapterUrl: process.env.CONSOLE_ADAPTER_URL ?? "",
  hasServerConfig: Boolean(process.env.API_BASE_URL && process.env.SESSION_SECRET),
} as const;
