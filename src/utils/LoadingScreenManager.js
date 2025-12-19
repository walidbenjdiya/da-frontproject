// src/utils/LoadingScreenManager.js

const loadingAfriquiaEl = document.getElementById("loading-afriquia");
const loadingGazEl = document.getElementById("loading-gaz");

/**
 * Waits for all <img> elements inside the loader to load before showing it.
 */
function waitForLoaderImages(element) {
  return new Promise((resolve) => {
    const images = element.querySelectorAll("img");
    let loadedCount = 0;

    if (images.length === 0) {
      resolve();
      return;
    }

    images.forEach((img) => {
      if (img.complete) {
        loadedCount++;
        if (loadedCount === images.length) resolve();
      } else {
        img.onload = img.onerror = () => {
          loadedCount++;
          if (loadedCount === images.length) resolve();
        };
      }
    });
  });
}

/**
 * Show loader safely after images are ready.
 * @param {'afriquia' | 'gaz'} type
 */
export async function showLoader(type = "afriquia") {
  const el = type === "gaz" ? loadingGazEl : loadingAfriquiaEl;
  if (!el) return;

  await waitForLoaderImages(el);
  el.classList.add("active");
}

/**
 * Hide both loaders.
 */
export function hideLoader() {
  if (loadingAfriquiaEl) loadingAfriquiaEl.classList.remove("active");
  if (loadingGazEl) loadingGazEl.classList.remove("active");
}
