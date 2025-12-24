// src/utils/api.js

const BASE_URL = import.meta.env.VITE_API_BASE_URL_reporting;

// ⛑ Safe fetch wrapper (no token)
export async function fetcher(url, options = {}) {
  try {
    const finalUrl = `${BASE_URL}${url}`;

    const res = await fetch(finalUrl, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true", // REQUIRED for ngrok
        ...(options.headers || {}),
      },
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("❌ API Error:", text);
      throw new Error(`HTTP ${res.status}: ${text}`);
    }

    return await res.json();

  } catch (err) {
    console.error("🚨 Fetcher failed:", err);
    throw err;
  }
}

// Optional "request" wrapper (doesn't crash UI)
export async function request(url, options) {
  try {
    return await fetcher(url, options);
  } catch (err) {
    return { success: false, error: err };
  }
}

// SWR global opts
export const optionsSwr = {
  shouldRetryOnError: false,
  revalidateOnReconnect: false,
  revalidateOnFocus: false,
};
