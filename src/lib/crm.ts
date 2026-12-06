/**
 * CRM connector for site lead forms. Copy this file unchanged to `src/lib/crm.ts` of a site.
 *
 * - Server-side only: the CRM address and key come from server env vars and never reach the browser.
 * - Never throws, waits at most 3 seconds, and always resolves with a result.
 * - Contains no site-specific names, so it is identical in every project.
 *
 * Env: CRM_URL (e.g. https://crm.example.net), CRM_SITE_KEY (key from "Sites" in the CRM).
 * Guide: docs/CONNECTOR.md in the CRM repository.
 */

export const CRM_CONNECTOR_VERSION = 1;

export type CrmResult =
  | { ok: true; id: string; url: string; duplicate: boolean }
  | { ok: false; error: string };

export type CrmMeta = { cityName?: string | null; serviceName?: string | null };

export type CrmOptions = {
  /** Defaults to process.env.CRM_URL. */
  url?: string;
  /** Defaults to process.env.CRM_SITE_KEY. */
  key?: string;
  /** Defaults to 3000 ms; never more than 3000 ms. */
  timeoutMs?: number;
  /** Top-level fields that must not be sent (anti-spam service fields). */
  omit?: readonly string[];
  /** For tests. */
  fetchImpl?: typeof fetch;
};

const DEFAULT_OMIT = ["honeypot", "hp", "_hp"];
const MAX_TIMEOUT_MS = 3000;

function readEnv(name: string): string | undefined {
  try {
    const value = typeof process !== "undefined" ? process.env?.[name] : undefined;
    return value && value.trim() ? value.trim() : undefined;
  } catch {
    return undefined;
  }
}

function newExternalId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  } catch {
    /* fall through */
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

/**
 * Sends a validated lead to the CRM. Call it on the server after the honeypot check
 * and await it before answering (on Workers an unfinished request is cut off).
 */
export async function sendToCrm(data: Record<string, unknown>, meta: CrmMeta = {}, options: CrmOptions = {}): Promise<CrmResult> {
  try {
    if (typeof window !== "undefined") return { ok: false, error: "client_side" };
    const base = options.url ?? readEnv("CRM_URL");
    const key = options.key ?? readEnv("CRM_SITE_KEY");
    if (!base || !key) return { ok: false, error: "not_configured" };

    const omit = new Set(options.omit ?? DEFAULT_OMIT);
    const payload: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(data ?? {})) if (!omit.has(k)) payload[k] = v;

    const reference = typeof payload.reference === "string" && payload.reference.trim() ? payload.reference.trim() : "";
    const externalId = reference || newExternalId();
    if (!reference) payload.reference = externalId;

    const timeoutMs = Math.min(Math.max(options.timeoutMs ?? MAX_TIMEOUT_MS, 1), MAX_TIMEOUT_MS);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const doFetch = options.fetchImpl ?? fetch;
      const res = await doFetch(`${base.replace(/\/+$/, "")}/api/v1/leads`, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
        body: JSON.stringify({
          externalId,
          data: payload,
          meta: { cityName: meta.cityName ?? null, serviceName: meta.serviceName ?? null, connectorVersion: CRM_CONNECTOR_VERSION },
        }),
        signal: controller.signal,
        cache: "no-store",
      });
      if (res.status !== 200 && res.status !== 201) return { ok: false, error: `http_${res.status}` };
      const body = (await res.json()) as { ok?: boolean; id?: string; url?: string };
      if (!body?.ok || typeof body.id !== "string" || typeof body.url !== "string") return { ok: false, error: "bad_response" };
      return { ok: true, id: body.id, url: body.url, duplicate: res.status === 200 };
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    const name = err instanceof Error ? err.name : "";
    return { ok: false, error: name === "AbortError" || name === "TimeoutError" ? "timeout" : "network" };
  }
}

export type CrmLineLabels = { saved?: string; failed?: string };

/**
 * Line to append to the Telegram message: a link to the lead card, or a "not saved" mark.
 * Plain text, safe for Telegram HTML and Markdown modes.
 */
export function crmLine(result: CrmResult, labels: CrmLineLabels = {}): string {
  try {
    if (result.ok) return `\n${labels.saved ?? "CRM"}: ${result.url}`;
    return `\n${labels.failed ?? "CRM: not saved"}`;
  } catch {
    return "";
  }
}
