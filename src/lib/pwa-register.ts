// The only place the service worker is registered. It never runs in dev or in Lovable previews,
// where a worker would keep serving old pages.
const SW_URL = "/sw.js";

// Every page saved for offline use after the first visit: the public website and the school app.
export const OFFLINE_PAGES = [
  "/",
  "/about",
  "/academics",
  "/admissions",
  "/school-life",
  "/gallery",
  "/news",
  "/contact",
  "/app",
];

export function isPreviewHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  const label = host.split(".")[0] ?? "";
  const lovableDomain =
    host.endsWith(".lovable.app") ||
    host.endsWith(".gpt-eng.com") ||
    host.endsWith(".gptengineer.run");
  if (lovableDomain && /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(label)) return true;
  if (lovableDomain && /^project--.+-dev$/.test(label)) return true;
  if (host === "lovableproject.com" || host.endsWith(".lovableproject.com")) return true;
  if (host === "lovableproject-dev.com" || host.endsWith(".lovableproject-dev.com")) return true;
  if (host === "beta.lovable.dev" || host.endsWith(".beta.lovable.dev")) return true;
  return false;
}

function inIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

async function unregisterAppWorkers() {
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(
    registrations
      .filter((r) => {
        const url = r.active?.scriptURL ?? r.waiting?.scriptURL ?? r.installing?.scriptURL ?? "";
        return url.endsWith(SW_URL);
      })
      .map((r) => r.unregister()),
  );
}

export async function waitForOfflineControl() {
  if (navigator.serviceWorker.controller) return;

  // `ready` only means the worker is active. On the first visit, the page is not
  // controlled until clientsClaim finishes; going offline before this event can
  // therefore produce the browser's "no internet" page on the next navigation.
  await new Promise<void>((resolve) => {
    navigator.serviceWorker.addEventListener("controllerchange", () => resolve(), { once: true });
  });
}

export async function savePagesForOffline(registration: ServiceWorkerRegistration) {
  const cache = await caches.open(`workbox-runtime-${registration.scope}`);
  const pages = new Set([...OFFLINE_PAGES, window.location.pathname]);
  for (const path of pages) {
    try {
      await cache.add(path);
    } catch {
      // Offline or page unavailable: keep whatever copy is already saved.
    }
  }
}

export async function setupOffline() {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    const refused =
      !import.meta.env.PROD ||
      inIframe() ||
      isPreviewHost(window.location.hostname) ||
      new URLSearchParams(window.location.search).get("sw") === "off";
    if (refused) {
      await unregisterAppWorkers();
      return;
    }
    const registration = await navigator.serviceWorker.register(SW_URL, { scope: "/" });
    await navigator.serviceWorker.ready;
    await waitForOfflineControl();
    if (navigator.onLine) await savePagesForOffline(registration);
  } catch {
    // Offline support is optional: the site still works online.
  }
}
