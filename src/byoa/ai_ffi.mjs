const STORAGE_KEY = "byoa-local-ai-enabled";
const STOPWORDS = new Set([
  "about",
  "after",
  "again",
  "against",
  "among",
  "because",
  "before",
  "being",
  "between",
  "content",
  "could",
  "design",
  "from",
  "have",
  "into",
  "later",
  "local",
  "meant",
  "more",
  "other",
  "over",
  "should",
  "that",
  "their",
  "there",
  "these",
  "this",
  "through",
  "used",
  "very",
  "what",
  "when",
  "where",
  "which",
  "with",
  "without",
]);

const TAG_RULES = [
  { match: /\b(ai|llm|model|prompt|agent)\b/i, tag: "ai" },
  { match: /\b(system|workflow|pipeline|state)\b/i, tag: "systems" },
  { match: /\b(archive|catalog|library|reference|memory)\b/i, tag: "archives" },
  { match: /\b(tag|metadata|taxonomy|classification)\b/i, tag: "metadata" },
  { match: /\b(graph|cluster|network|connection)\b/i, tag: "graph" },
  { match: /\b(motion|animation|transition)\b/i, tag: "motion" },
  { match: /\b(ui|ux|interface|typography|layout|editorial)\b/i, tag: "design" },
  { match: /\b(photo|image|visual|poster|scan)\b/i, tag: "image" },
  { match: /\b(video|film|cinema|clip)\b/i, tag: "video" },
  { match: /\b(book|essay|reading|chapter)\b/i, tag: "reading" },
  { match: /\b(product|tool|app|hardware)\b/i, tag: "product" },
  { match: /\b(research|study|analysis)\b/i, tag: "research" },
  { match: /\b(space|architecture|room|material)\b/i, tag: "space" },
  { match: /\b(capture|collect|save|saved)\b/i, tag: "capture" },
];

export function loadEnabled(callback) {
  try {
    callback(globalThis.localStorage?.getItem(STORAGE_KEY) === "true");
  } catch {
    callback(false);
  }
}

export function persistEnabled(enabled) {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, String(enabled));
  } catch {
    // Ignore environments without localStorage.
  }
}

export function analyzeCapture(payload, onSuccess, onError) {
  try {
    const input = JSON.parse(payload);
    setTimeout(() => {
      onSuccess(JSON.stringify(buildCaptureSuggestion(input)));
    }, 180);
  } catch (error) {
    onError(toMessage(error, "Capture analysis failed."));
  }
}

export function rewriteReview(payload, onSuccess, onError) {
  try {
    const input = JSON.parse(payload);
    setTimeout(() => {
      onSuccess(JSON.stringify(buildReviewSuggestion(input)));
    }, 160);
  } catch (error) {
    onError(toMessage(error, "Review rewrite failed."));
  }
}

function buildCaptureSuggestion(input) {
  const seed = [input.title, input.source, input.blurb].filter(Boolean).join(". ");
  const tags = buildTags(seed, input.tags);
  const cardType = inferCardType(seed, input.card_type);

  return {
    title: cleanTitle(input.title) || deriveTitle(seed),
    blurb: summarize(input.blurb || input.source || input.title),
    tags,
    card_type: cardType,
    confidence: confidenceFor(tags, cardType, input.title),
    note: `Suggested ${cardType} metadata from the current source and description using the local BYOA classifier.`,
  };
}

function buildReviewSuggestion(input) {
  const joinedTags = Array.isArray(input.tags) ? input.tags.join(", ") : "";
  const seed = [input.title, input.source, input.blurb, joinedTags].filter(Boolean).join(". ");
  const kind = String(input.kind || "description");

  if (kind === "title") {
    return {
      proposed_value: deriveTitle(seed),
      confidence: confidenceFor(buildTags(seed, joinedTags), inferCardType(seed, "article"), input.title),
      critique: "The rewrite tightens the lead noun phrase so the card scans faster in dense archive views.",
    };
  }

  if (kind === "tags") {
    return {
      proposed_value: buildTags(seed, joinedTags).join(", "),
      confidence: 82,
      critique: "The tag set shifts toward specific retrieval terms instead of broad archive language.",
    };
  }

  return {
    proposed_value: summarize(input.blurb || input.current_value || input.proposed_value || seed),
    confidence: 79,
    critique: "The description compresses the main idea into one calmer sentence that works in list, graph, and review surfaces.",
  };
}

function inferCardType(text, fallback) {
  const value = String(text || "").toLowerCase();
  if (/\b(youtube|vimeo|video|film|clip|watch)\b/.test(value)) return "video";
  if (/\b(photo|image|poster|scan|gallery)\b/.test(value)) return "image";
  if (/\b(book|chapter|novel|essay|read)\b/.test(value)) return "book";
  if (/\b(thread|tweet|post|social)\b/.test(value)) return "social";
  if (/\b(tool|product|hardware|app)\b/.test(value)) return "product";
  if (/\b(note|checklist|memo|draft)\b/.test(value)) return "note";
  return fallback || "article";
}

function buildTags(text, existing) {
  const ordered = [];
  const push = (tag) => {
    if (!tag || ordered.includes(tag)) return;
    ordered.push(tag);
  };

  for (const rule of TAG_RULES) {
    if (rule.match.test(text)) push(rule.tag);
  }

  tokenize(existing).forEach((word) => push(normalizeTag(word)));
  tokenize(text)
    .filter((word) => word.length > 2 && !STOPWORDS.has(word))
    .map(normalizeTag)
    .forEach(push);

  while (ordered.length < 3) {
    push(["research", "systems", "capture"][ordered.length]);
  }

  return ordered.slice(0, 5);
}

function confidenceFor(tags, cardType, title) {
  let score = 68;
  score += Math.min(tags.length * 4, 16);
  if (cardType !== "article") score += 6;
  if (cleanTitle(title)) score += 4;
  return Math.min(score, 92);
}

function summarize(text) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!clean) {
    return "A locally classified capture ready for refinement before it enters the archive.";
  }

  const sentence = clean.split(/[.!?]\s/)[0].trim();
  const clipped = sentence.length > 160 ? sentence.slice(0, 157).trimEnd() + "..." : sentence;
  return clipped || clean.slice(0, 157).trimEnd() + "...";
}

function deriveTitle(text) {
  const words = tokenize(text)
    .filter((word) => word.length > 2 && !STOPWORDS.has(word))
    .slice(0, 7)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1));

  return words.length === 0 ? "Untitled capture" : words.join(" ");
}

function cleanTitle(title) {
  const value = String(title || "").replace(/\s+/g, " ").trim();
  return value.length > 0 ? value : "";
}

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[#.,/!?()[\]:;]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function normalizeTag(tag) {
  return String(tag)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toMessage(error, fallback) {
  return error instanceof Error ? error.message : fallback;
}
