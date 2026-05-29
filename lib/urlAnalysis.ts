import type { RiskLevel } from "@/components/ui/RiskBadge";

/** Suspicious TLDs commonly abused in phishing campaigns. */
const SUSPICIOUS_TLDS = [
  ".tk",
  ".xyz",
  ".top",
  ".ml",
  ".cf",
  ".ga",
  ".gq",
] as const;

/** Keywords frequently used in phishing URLs (domain + path). */
const PHISHING_KEYWORDS = [
  "login",
  "verify",
  "secure",
  "update",
  "banking",
  "account",
  "signin",
  "password",
  "wallet",
] as const;

/** Known URL shortener hostnames. */
const URL_SHORTENER_HOSTS = [
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "goo.gl",
  "ow.ly",
  "is.gd",
  "buff.ly",
] as const;

export interface UrlParseSuccess {
  parsed: URL;
  /** Lowercased hostname extracted via the URL API. */
  domain: string;
}

export interface UrlParseFailure {
  error: string;
}

export type UrlParseResult =
  | UrlParseSuccess
  | UrlParseFailure;

export interface ThreatAnalysis {
  score: number;
  risk: RiskLevel;
  flags: string[];
  domain: string;
  isValid: boolean;
  error?: string;
}

/**
 * Normalizes raw user input before parsing.
 * Fix: leading/trailing whitespace caused `https://${url}` to produce
 * hostnames like "%20https" when a space preceded "https://...".
 */
export function normalizeUrlInput(raw: string): string {
  return raw.trim();
}

/**
 * Parses user-supplied URLs safely using the URL API.
 * Fix: always trim input and only prepend a protocol when one is missing.
 */
export function parseUrlSafely(raw: string): UrlParseResult {
  const trimmed = normalizeUrlInput(raw);

  if (!trimmed) {
    return { error: "URL cannot be empty." };
  }

  const hasProtocol = /^https?:\/\//i.test(trimmed);
  const urlToParse = hasProtocol ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(urlToParse);

    const domain = parsed.hostname.replace(/\.$/, "").toLowerCase();

    if (!domain) {
      return { error: "Invalid URL: missing hostname." };
    }

    if (domain.includes(" ")) {
      return {
        error: "Invalid URL: hostname cannot contain spaces.",
      };
    }

    return { parsed, domain };
  } catch {
    return { error: "Invalid or malformed URL." };
  }
}

/** True when the user explicitly entered http:// (not our https default). */
export function usesInsecureHttp(raw: string): boolean {
  return /^http:\/\//i.test(normalizeUrlInput(raw));
}

/**
 * Maps a 0–100 threat score to UI risk level.
 * 0–30 = low, 31–60 = medium, 61–100 = high (per product spec).
 */
export function getRiskLevelFromScore(score: number): RiskLevel {
  if (score <= 30) return "low";
  if (score <= 60) return "medium";
  return "high";
}

/**
 * Calculates a dynamic phishing threat score from URL characteristics.
 * Fix: removed hardcoded base score; each heuristic adds weighted points.
 */
export function calculateThreatScore(rawUrl: string): ThreatAnalysis {
  const flags: string[] = [];
  let score = 0;

  const parseResult = parseUrlSafely(rawUrl);

  if ("error" in parseResult) {
    return {
      score: 100,
      risk: "high",
      flags: [parseResult.error],
      domain: "",
      isValid: false,
      error: parseResult.error,
    };
  }

  const { parsed, domain } = parseResult;
  const fullUrl = parsed.href.toLowerCase();
  const pathAndQuery = `${parsed.pathname}${parsed.search}`.toLowerCase();
  const trimmedInput = normalizeUrlInput(rawUrl);

  if (usesInsecureHttp(trimmedInput)) {
    flags.push("Uses HTTP instead of HTTPS — connection is not encrypted");
    score += 20;
  }

  const matchedTld = SUSPICIOUS_TLDS.find((tld) =>
    domain.endsWith(tld)
  );
  if (matchedTld) {
    flags.push(`Suspicious top-level domain (${matchedTld})`);
    score += 25;
  }

  const keywordHits = PHISHING_KEYWORDS.filter(
    (keyword) =>
      domain.includes(keyword) ||
      pathAndQuery.includes(keyword) ||
      fullUrl.includes(keyword)
  );
  if (keywordHits.length > 0) {
    flags.push(
      `Phishing-related keywords detected: ${keywordHits.join(", ")}`
    );
    score += Math.min(12 + keywordHits.length * 7, 35);
  }

  if (trimmedInput.length > 100) {
    flags.push("Excessively long URL — may conceal a malicious destination");
    score += 12;
  }
  if (trimmedInput.length > 200) {
    score += 10;
  }

  const hyphenCount = (domain.match(/-/g) ?? []).length;
  if (hyphenCount >= 2) {
    flags.push("Multiple hyphens in domain — common phishing pattern");
    score += 15;
  }
  if (hyphenCount >= 4) {
    score += 10;
  }

  const ipv4Pattern = /^(\d{1,3}\.){3}\d{1,3}$/;
  const ipv6Pattern = /^\[[0-9a-f:]+\]$/i;
  if (ipv4Pattern.test(domain) || ipv6Pattern.test(domain)) {
    flags.push("IP address used instead of a domain name");
    score += 30;
  }

  if (
    URL_SHORTENER_HOSTS.some(
      (host) => domain === host || domain.endsWith(`.${host}`)
    )
  ) {
    flags.push("URL shortener detected — final destination is hidden");
    score += 25;
  }

  const subdomainLabels = domain.split(".");
  if (subdomainLabels.length > 4) {
    flags.push("Excessive subdomains — possible subdomain spoofing");
    score += 18;
  }

  if (/\d{3,}/.test(domain)) {
    flags.push("Domain contains unusual numeric sequences");
    score += 12;
  }

  if (trimmedInput.includes("@")) {
    flags.push("@ symbol in URL — credential-hiding technique");
    score += 25;
  }

  const finalScore = Math.min(Math.max(score, 0), 100);

  return {
    score: finalScore,
    risk: getRiskLevelFromScore(finalScore),
    flags,
    domain,
    isValid: true,
  };
}
