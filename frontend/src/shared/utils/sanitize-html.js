import DOMPurify from "dompurify";

const ALLOWED_TAGS = [
  "p",
  "br",
  "hr",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "ul",
  "ol",
  "li",
  "blockquote",
  "code",
  "pre",
  "a",
  "img",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td"
];

const ALLOWED_ATTR = ["href", "src", "alt", "title", "class", "target", "rel", "colspan", "rowspan"];

const SANITIZE_CONFIG = {
  ALLOWED_TAGS,
  ALLOWED_ATTR,
  ALLOW_DATA_ATTR: false,
  FORBID_TAGS: ["style", "form", "input", "button", "iframe", "object", "embed", "script", "svg", "math", "template"],
  FORBID_ATTR: ["style", "srcset", "formaction", "xlink:href"]
};

function resolvePurifier() {
  if (DOMPurify && typeof DOMPurify.sanitize === "function") return DOMPurify;

  if (typeof DOMPurify === "function" && typeof window !== "undefined") {
    try {
      const instance = DOMPurify(window);
      if (instance && typeof instance.sanitize === "function") return instance;
    } catch {
      return null;
    }
  }

  return null;
}

const purifier = resolvePurifier();
const canSanitize = Boolean(purifier);

if (canSanitize && typeof purifier.addHook === "function") {
  purifier.addHook("afterSanitizeAttributes", (node) => {
    if (node.tagName === "A") {
      const href = node.getAttribute("href") || "";
      if (/^https?:\/\//i.test(href)) {
        node.setAttribute("target", "_blank");
        node.setAttribute("rel", "noopener noreferrer");
      }
    }
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function sanitizeHtml(dirty) {
  if (!dirty) return "";
  if (!canSanitize) return escapeHtml(dirty);
  return purifier.sanitize(dirty, SANITIZE_CONFIG);
}
