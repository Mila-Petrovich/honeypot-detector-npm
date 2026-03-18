/**
 * honeypot-detector
 * Detect honeypot tokens and DeFi exploits across EVM chains.
 * https://honeypot-detector.soft-but-savage31.workers.dev
 */

export const BASE_URL = 'https://honeypot-detector.soft-but-savage31.workers.dev';

/**
 * Internal helper — performs a fetch and returns parsed JSON.
 * Returns { error: <message> } on any failure.
 *
 * @param {string} path   - Full URL path + query string, e.g. "/score?address=0x..."
 * @param {object} [init] - Optional RequestInit overrides (headers, method, etc.)
 * @returns {Promise<object>}
 */
async function request(path, init = {}) {
  const url = `${BASE_URL}${path}`;
  try {
    const res = await fetch(url, init);
    if (!res.ok) {
      let body;
      try {
        body = await res.json();
      } catch {
        body = await res.text();
      }
      const message =
        (body && typeof body === 'object' && body.error) ||
        (typeof body === 'string' && body) ||
        `HTTP ${res.status} ${res.statusText}`;
      return { error: message };
    }
    return await res.json();
  } catch (err) {
    return { error: err instanceof Error ? err.message : String(err) };
  }
}

/**
 * Builds a query string from a plain object, omitting undefined/null values.
 *
 * @param {object} params
 * @returns {string} e.g. "?address=0x...&chain=ethereum"
 */
function qs(params) {
  const entries = Object.entries(params).filter(
    ([, v]) => v !== undefined && v !== null
  );
  if (entries.length === 0) return '';
  return '?' + new URLSearchParams(entries.map(([k, v]) => [k, String(v)])).toString();
}

// ---------------------------------------------------------------------------
// Named exports
// ---------------------------------------------------------------------------

/**
 * Scan a token address for honeypot characteristics.
 * Requires a funded wallet address in the HONEYPOT_WALLET environment variable
 * (sent via the X-Wallet header) — this is a paid/metered endpoint.
 *
 * @param {string} address - EVM token contract address
 * @param {string} [chain='ethereum'] - Chain identifier (e.g. "ethereum", "bsc", "polygon")
 * @returns {Promise<object>}
 */
export async function scan(address, chain = 'ethereum') {
  const wallet = (typeof process !== 'undefined' && process.env && process.env.HONEYPOT_WALLET) || '';
  const headers = {};
  if (wallet) {
    headers['X-Wallet'] = wallet;
  }
  return request(`/detect${qs({ address, chain })}`, { headers });
}

/**
 * Get a danger score for a token address. Free endpoint.
 *
 * @param {string} address - EVM token contract address
 * @param {string} [chain='ethereum'] - Chain identifier
 * @returns {Promise<object>}
 */
export async function score(address, chain = 'ethereum') {
  return request(`/score${qs({ address, chain })}`);
}

/**
 * Get an AI-generated plain-English explanation of the risks for a token. Free endpoint.
 *
 * @param {string} address - EVM token contract address
 * @param {string} [chain='ethereum'] - Chain identifier
 * @returns {Promise<object>}
 */
export async function explain(address, chain = 'ethereum') {
  return request(`/explain${qs({ address, chain })}`);
}

/**
 * Fetch the live danger feed of recently flagged suspicious activity. Free endpoint.
 *
 * @param {object} [options={}] - Optional query parameters (e.g. { chain, limit })
 * @returns {Promise<object>}
 */
export async function feed(options = {}) {
  return request(`/danger-feed${qs(options)}`);
}

/**
 * Fetch recent DeFi exploit alerts. Free endpoint.
 *
 * @param {number} [limit=20] - Maximum number of results to return
 * @returns {Promise<object>}
 */
export async function exploits(limit = 20) {
  return request(`/exploits${qs({ limit })}`);
}

/**
 * Fetch recent governance-related alerts (e.g. suspicious proposals, admin changes). Free endpoint.
 *
 * @param {number} [limit=20] - Maximum number of results to return
 * @returns {Promise<object>}
 */
export async function governance(limit = 20) {
  return request(`/governance${qs({ limit })}`);
}

/**
 * Fetch recent bridge risk alerts. Free endpoint.
 *
 * @param {number} [limit=20] - Maximum number of results to return
 * @returns {Promise<object>}
 */
export async function bridgeRisk(limit = 20) {
  return request(`/bridge-risk${qs({ limit })}`);
}

// ---------------------------------------------------------------------------
// Default class export — convenience wrapper around the named exports
// ---------------------------------------------------------------------------

/**
 * Object-oriented wrapper. All methods delegate to the named exports above.
 *
 * @example
 * import HoneypotDetector from 'honeypot-detector';
 * const detector = new HoneypotDetector();
 * const result = await detector.score('0xdAC17F958D2ee523a2206206994597C13D831ec7');
 */
export default class HoneypotDetector {
  /** Base URL of the Honeypot Detector API. */
  get BASE_URL() {
    return BASE_URL;
  }

  /**
   * @param {string} address
   * @param {string} [chain='ethereum']
   */
  scan(address, chain = 'ethereum') {
    return scan(address, chain);
  }

  /**
   * @param {string} address
   * @param {string} [chain='ethereum']
   */
  score(address, chain = 'ethereum') {
    return score(address, chain);
  }

  /**
   * @param {string} address
   * @param {string} [chain='ethereum']
   */
  explain(address, chain = 'ethereum') {
    return explain(address, chain);
  }

  /**
   * @param {object} [options={}]
   */
  feed(options = {}) {
    return feed(options);
  }

  /**
   * @param {number} [limit=20]
   */
  exploits(limit = 20) {
    return exploits(limit);
  }

  /**
   * @param {number} [limit=20]
   */
  governance(limit = 20) {
    return governance(limit);
  }

  /**
   * @param {number} [limit=20]
   */
  bridgeRisk(limit = 20) {
    return bridgeRisk(limit);
  }
}
