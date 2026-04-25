function resolveBaseUrl() {
  const configured = globalThis.BYOA_API_BASE_URL;

  if (typeof configured === "string" && configured.trim() !== "") {
    return configured.replace(/\/$/, "");
  }

  return "http://127.0.0.1:3000";
}

function parseRequest(payload) {
  const parsed = JSON.parse(payload);
  return {
    method: parsed.method,
    path: parsed.path,
    body: parsed.body,
  };
}

function parseError(status, text) {
  if (text) {
    try {
      const parsed = JSON.parse(text);
      if (typeof parsed.error === "string" && parsed.error.trim() !== "") {
        return parsed.error;
      }
    } catch (_) {
      return `Rails API request failed (${status}): ${text}`;
    }
  }

  return `Rails API request failed (${status}).`;
}

export function request(payload, onSuccess, onError) {
  let request;

  try {
    request = parseRequest(payload);
  } catch (_) {
    onError("The frontend could not encode a valid Rails API request.");
    return;
  }

  const baseUrl = resolveBaseUrl();
  const url = new URL(request.path, baseUrl).toString();
  const hasBody = request.body && request.body.trim() !== "";

  fetch(url, {
    method: request.method,
    headers: hasBody ? { "Content-Type": "application/json" } : undefined,
    body: hasBody ? request.body : undefined,
  })
    .then(async (response) => {
      const text = await response.text();

      if (!response.ok) {
        onError(parseError(response.status, text));
        return;
      }

      onSuccess(text);
    })
    .catch(() => {
      onError(
        `Could not reach the Rails API at ${baseUrl}. Start it with bun run setup:api and bun run dev:api.`,
      );
    });
}
