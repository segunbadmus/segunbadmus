const DEFAULT_LOCAL_URL = "http://localhost:3000";

export const env = {
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || DEFAULT_LOCAL_URL,
  NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || DEFAULT_LOCAL_URL,
};
