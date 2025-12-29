// src/utils/apiHelperFeed.js
import keycloak from "../keycloak/keycloak";
// 🔵 FeedCall BASE URL
const FEED_BASE_URL = import.meta.env.VITE_API_BASE_URL_feed;

// -----------------------------
// 🚀 FEEDCall SWR Fetcher
// -----------------------------
export async function feedFetcher(url, options = {}) {
  try {
    const finalUrl = `${FEED_BASE_URL}${url}`;

    const res = await fetch(finalUrl, {
      ...options,
      headers: {
        Authorization: `Bearer ${keycloak.token}`,
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true", // REQUIRED for ngrok
        ...(options.headers || {}),
      },
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("❌ FEEDCall API Error:", text);
      throw new Error(`HTTP ${res.status}: ${text}`);
    }
    console.log('/////////////'+res);
    return await res.json();
  } catch (err) {
    console.error("🚨 FEEDCall fetcher failed:", err);
    throw err;
  }
}

// -----------------------------
// 🟢 Safe FEEDCall request()
//   → Does not break the UI
// -----------------------------
export async function feedRequest(url, options) {
  try {
    return await feedFetcher(url, options);
  } catch (err) {
    return { success: false, error: err };
  }
}

// -----------------------------
// ⚙️ Feed Call SWR Options
// -----------------------------
export const feedSwrOptions = {
  shouldRetryOnError: false,
  revalidateOnReconnect: false,
  revalidateOnFocus: false,
};
