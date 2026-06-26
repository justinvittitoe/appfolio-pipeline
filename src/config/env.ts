export const env = {
  flags: {
    useRealAnthropic: import.meta.env.VITE_USE_REAL_ANTHROPIC === 'true',
    useRealSheets: import.meta.env.VITE_USE_REAL_SHEETS === 'true',
    useRealSalesforce: import.meta.env.VITE_USE_REAL_SALESFORCE === 'true',
    useRealGong: import.meta.env.VITE_USE_REAL_GONG === 'true',
    useRealSlack: import.meta.env.VITE_USE_REAL_SLACK === 'true',
  },
  anthropic: {
    apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY ?? '',
  },
  salesforce: {
    instanceUrl: import.meta.env.VITE_SF_INSTANCE_URL ?? '',
    clientId: import.meta.env.VITE_SF_CLIENT_ID ?? '',
    clientSecret: import.meta.env.VITE_SF_CLIENT_SECRET ?? '',
    username: import.meta.env.VITE_SF_USERNAME ?? '',
    password: import.meta.env.VITE_SF_PASSWORD ?? '',
  },
  gong: {
    accessKey: import.meta.env.VITE_GONG_ACCESS_KEY ?? '',
    secret: import.meta.env.VITE_GONG_SECRET ?? '',
    baseUrl: import.meta.env.VITE_GONG_BASE_URL ?? 'https://api.gong.io',
  },
  slack: {
    botToken: import.meta.env.VITE_SLACK_BOT_TOKEN ?? '',
    channelId: import.meta.env.VITE_SLACK_CHANNEL_ID ?? '',
  },
  sheets: {
    appsScriptUrl: import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL ?? '',
  },
};
