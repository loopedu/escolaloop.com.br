export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "Escola Loop";

export const APP_DOMAIN =
  process.env.NODE_ENV === "development"
    ? "https://escolaloop.com.br"
    : "http://localhost:3000";
