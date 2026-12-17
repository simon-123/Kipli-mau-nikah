import { THEMES, ThemeConfig, ThemeId } from "@/lib/themes";

export interface SavedClientRecord {
  slug: string;
  baseThemeId: ThemeId;
  updatedAt: string;
  config: ThemeConfig;
}

const STORAGE_KEY = "kisah_atelier_clients_v1";
export const CLIENTS_CHANGED_EVENT = "kisah-clients-updated";

export function slugifyClientName(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function createClientFromTheme(
  baseThemeId: ThemeId,
  slug?: string
): SavedClientRecord {
  const base = THEMES[baseThemeId];
  const cloned: ThemeConfig = JSON.parse(JSON.stringify(base));
  const resolvedSlug =
    slug && slugifyClientName(slug)
      ? slugifyClientName(slug)
      : `klien-${baseThemeId}-${Date.now().toString().slice(-4)}`;

  return {
    slug: resolvedSlug,
    baseThemeId,
    updatedAt: new Date().toISOString(),
    config: {
      ...cloned,
      name: `${base.name} (Klien)`,
    },
  };
}

export function readClientsRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function parseSavedClients(raw: string | null): SavedClientRecord[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedClientRecord[]) : [];
  } catch {
    return [];
  }
}

export function loadSavedClients(): SavedClientRecord[] {
  return parseSavedClients(readClientsRaw());
}

export function findSavedClient(slug: string): SavedClientRecord | undefined {
  return loadSavedClients().find((c) => c.slug === slug);
}

export function saveClientRecord(record: SavedClientRecord): void {
  if (typeof window === "undefined") return;
  const existing = loadSavedClients();
  const idx = existing.findIndex((c) => c.slug === record.slug);
  const nextRecord: SavedClientRecord = {
    ...record,
    updatedAt: new Date().toISOString(),
  };

  const nextList =
    idx >= 0
      ? existing.map((item, i) => (i === idx ? nextRecord : item))
      : [nextRecord, ...existing];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
  window.dispatchEvent(new Event(CLIENTS_CHANGED_EVENT));
}

export function deleteClientRecord(slug: string): void {
  if (typeof window === "undefined") return;
  const nextList = loadSavedClients().filter((c) => c.slug !== slug);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
  window.dispatchEvent(new Event(CLIENTS_CHANGED_EVENT));
}

/**
 * Compresses an uploaded image file in-browser via Canvas so it fits comfortably
 * inside localStorage while preserving crisp portrait editorial quality.
 */
export function compressImageFile(file: File, maxDim = 1200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Format gambar tidak didukung"));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas tidak tersedia"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
