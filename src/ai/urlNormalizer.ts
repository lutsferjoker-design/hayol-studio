// ============================================================
// API URL NORMALIZER
// Prevents duplicate /v1 paths and normalizes OpenAI-compatible base URLs.
// ============================================================

/**
 * Normalizes an OpenAI-compatible API base URL.
 * Ensures base URL ends with '/v1' without creating '/v1/v1' or trailing slashes.
 *
 * Examples:
 * - 'http://localhost:8000' -> 'http://localhost:8000/v1'
 * - 'http://localhost:8000/' -> 'http://localhost:8000/v1'
 * - 'http://localhost:8000/v1' -> 'http://localhost:8000/v1'
 * - 'http://localhost:8000/v1/' -> 'http://localhost:8000/v1'
 * - 'http://localhost:8000/v1/v1' -> 'http://localhost:8000/v1'
 * - 'http://localhost:8000/v1/chat/completions' -> 'http://localhost:8000/v1'
 */
export function normalizeOpenAIBaseUrl(inputUrl: string): string {
  if (!inputUrl || typeof inputUrl !== 'string') {
    return 'http://localhost:8000/v1';
  }

  let url = inputUrl.trim();

  // Strip trailing slashes
  url = url.replace(/\/+$/, '');

  // Strip trailing endpoints if user pasted full endpoint URL
  url = url.replace(/\/chat\/completions$/, '');
  url = url.replace(/\/models$/, '');

  // Fix repeated /v1 segments (e.g. /v1/v1)
  while (url.endsWith('/v1/v1')) {
    url = url.slice(0, -3);
  }

  if (url.endsWith('/v1')) {
    return url;
  }

  return `${url}/v1`;
}

/**
 * Constructs full endpoint URL given a base URL and endpoint path.
 * Path should start with a slash (e.g. '/chat/completions' or '/models').
 */
export function getEndpointUrl(baseUrl: string, endpoint: string): string {
  const normBase = normalizeOpenAIBaseUrl(baseUrl);
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${normBase}${cleanEndpoint}`;
}
