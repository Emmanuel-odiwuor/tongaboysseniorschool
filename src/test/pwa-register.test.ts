import { afterEach, describe, expect, it, vi } from "vitest";

import { OFFLINE_PAGES, savePagesForOffline, waitForOfflineControl } from "@/lib/pwa-register";

describe("Offline website and school app", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("saves the public home page and the school app after one visit", async () => {
    const add = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("caches", { open: vi.fn().mockResolvedValue({ add }) });

    await savePagesForOffline({ scope: "https://school.example/" } as ServiceWorkerRegistration);

    expect(add).toHaveBeenCalledWith("/");
    expect(add).toHaveBeenCalledWith("/app");
  });

  it("waits for the browser to hand control to the active offline worker", async () => {
    let onControl: (() => void) | undefined;
    const addEventListener = vi.fn((event: string, listener: () => void) => {
      if (event === "controllerchange") onControl = listener;
    });
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: { controller: null, addEventListener },
    });

    let finished = false;
    const waiting = waitForOfflineControl().then(() => {
      finished = true;
    });
    await Promise.resolve();
    expect(finished).toBe(false);

    onControl?.();
    await waiting;
    expect(finished).toBe(true);
  });

  it("does not wait when the current page is already controlled", async () => {
    const addEventListener = vi.fn();
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: { controller: {}, addEventListener },
    });

    await expect(waitForOfflineControl()).resolves.toBeUndefined();
    expect(addEventListener).not.toHaveBeenCalled();
  });

  it("keeps every public page and the school app in the offline page list", () => {
    expect(OFFLINE_PAGES).toEqual([
      "/",
      "/about",
      "/academics",
      "/admissions",
      "/school-life",
      "/gallery",
      "/news",
      "/contact",
      "/app",
    ]);
  });
});
