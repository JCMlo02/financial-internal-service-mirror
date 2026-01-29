export const config = {
  DB_HOST: process.env.DB_HOST || "localhost",
  DB_USER: process.env.DB_USER || "app_user",
  DB_PASSWORD: process.env.DB_PASSWORD || "app_password",
  DB_NAME: process.env.DB_NAME || "finance_db",
  ClientKey: process.env.CLIENT_KEY || "default_client_key",
  ClientSecret: process.env.CLIENT_SECRET || "default_client_secret",
  API_BASE_URL: process.env.API_BASE_URL || "http://localhost:3000/dev/",
};
