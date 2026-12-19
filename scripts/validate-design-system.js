#!/usr/bin/env node
/**
 * Zomato Sushi Design System & Atomic Design Anti-Bypass Validator.
 * Enforces docs/DESIGN_SYSTEM_SUSHI.md and ADR-014 across rules, tokens, and component imports.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_ROOT = path.resolve(__dirname, "..");

const ATOMIC_LAYERS = ["atoms", "molecules", "organisms", "templates", "pages"];

const REQUIRED_RULE_REFERENCES = [
  { file: "docs/DESIGN_SYSTEM_SUSHI.md", markers: ["https://www.zomato.com/blog/sushi/", "atoms", "molecules", "organisms", "templates", "pages"] },
  { file: "AGENTS.md", markers: ["DESIGN_SYSTEM_SUSHI.md"] },
  { file: ".clinerules", markers: ["DESIGN_SYSTEM_SUSHI.md"] },
  { file: ".qoder/rules.md", markers: ["DESIGN_SYSTEM_SUSHI.md"] },
  { file: ".antigravity/rules/unified-rules.md", markers: ["DESIGN_SYSTEM_SUSHI.md"] },
  { file: ".agents/rules/guardrails.md", markers: ["DESIGN_SYSTEM_SUSHI.md", "ADR-014"] },
  { file: ".agents/rules/architecture-and-code.md", markers: ["DESIGN_SYSTEM_SUSHI.md", "ADR-014"] },
  { file: ".agents/state/DECISIONS.md", markers: ["ADR-014", "DESIGN_SYSTEM_SUSHI.md"] },
  { file: ".agents/state/ROADMAP.md", markers: ["ADR-014", "Sushi"] },
  { file: ".agents/state/CURRENT_STATE.md", markers: ["DESIGN_SYSTEM_SUSHI.md", "ADR-014"] }
];

const EXPECTED_BASE_COLORS = {
  red: "#E23744",
  yellow: "#F8D149",
  blue: "#2781E7",
  teal: "#009999",
  coal: "#1C1C1C",
  grey: "#4F4F4F"
};

const EXPECTED_TYPOGRAPHY = {
  100: "11pt",
  200: "12pt",
  300: "13pt",
  400: "15pt",
  500: "17pt",
  600: "19pt",
  700: "21pt",
  800: "24pt",
  900: "27pt"
};

const EXPECTED_SHADES = ["100", "200", "300", "400", "500", "600", "700", "800", "900"];

function collectSourceFiles(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(fullPath));
    } else if (/\.(js|jsx|ts|tsx)$/i.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

/**
 * Validates that a file inside a given atomic layer does not import from a higher atomic layer.
 */
export function findLayerImportViolations(sourceCode, currentLayer) {
  const layerIndex = ATOMIC_LAYERS.indexOf(currentLayer);
  if (layerIndex === -1) {
    return [];
  }

  const forbiddenLayers = ATOMIC_LAYERS.slice(layerIndex + 1);
  const violations = [];
  const importRegex = /(?:import\s+[\s\S]*?\s+from\s+|import\s*\(|export\s+[\s\S]*?\s+from\s+)["']([^"']+)["']/g;

  for (const match of sourceCode.matchAll(importRegex)) {
    const specifier = match[1];
    for (const forbidden of forbiddenLayers) {
      const layerPattern = new RegExp(`(?:^|\\/)${forbidden}(?:\\/|$)`);
      if (layerPattern.test(specifier)) {
        violations.push(
          `Layer "${currentLayer}" cannot import from higher layer "${forbidden}" (${specifier}).`
        );
      }
    }
  }

  return violations;
}

/**
 * Detects raw hardcoded hex colors in UI components/pages outside foundations/tokens.
 */
export function findHardcodedHexViolations(sourceCode) {
  const hexMatches = sourceCode.match(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g);
  return hexMatches ? [...new Set(hexMatches)] : [];
}

/**
 * Runs complete Sushi Design System governance, token, and architecture validation.
 */
export async function validateDesignSystem(rootDir = DEFAULT_ROOT) {
  const errors = [];

  for (const rule of REQUIRED_RULE_REFERENCES) {
    const fullPath = path.join(rootDir, rule.file);
    if (!fs.existsSync(fullPath)) {
      errors.push(`Missing required governance file: ${rule.file}`);
      continue;
    }

    const content = fs.readFileSync(fullPath, "utf8");
    for (const marker of rule.markers) {
      if (!content.includes(marker)) {
        errors.push(`Governance file ${rule.file} is missing mandatory marker "${marker}".`);
      }
    }
  }

  const tokensPath = path.join(rootDir, "frontend", "src", "design-system", "foundations", "tokens.js");
  if (!fs.existsSync(tokensPath)) {
    errors.push("Missing frontend/src/design-system/foundations/tokens.js");
    return { valid: false, errors };
  }

  const tokens = await import(pathToFileURL(tokensPath).href);

  for (const [colorName, expectedHex] of Object.entries(EXPECTED_BASE_COLORS)) {
    const palette = tokens.SUSHI_COLORS?.[colorName];
    if (!palette) {
      errors.push(`Missing Sushi color family "${colorName}" in SUSHI_COLORS.`);
      continue;
    }

    if (palette[500]?.toUpperCase() !== expectedHex) {
      errors.push(
        `Sushi color "${colorName}[500]" must be ${expectedHex}, found ${palette[500] || "undefined"}.`
      );
    }

    for (const shade of EXPECTED_SHADES) {
      if (!palette[shade]) {
        errors.push(`Sushi color "${colorName}" is missing shade "${shade}".`);
      }
    }
  }

  for (const [scale, expectedSize] of Object.entries(EXPECTED_TYPOGRAPHY)) {
    if (tokens.SUSHI_TYPOGRAPHY?.[scale] !== expectedSize) {
      errors.push(
        `Sushi typography scale ${scale} must be "${expectedSize}", found "${tokens.SUSHI_TYPOGRAPHY?.[scale]}".`
      );
    }
  }

  const designSystemDir = path.join(rootDir, "frontend", "src", "design-system");
  for (const layer of ATOMIC_LAYERS) {
    const layerDir = path.join(designSystemDir, layer);
    if (!fs.existsSync(layerDir)) {
      errors.push(`Missing mandatory Atomic Design folder: frontend/src/design-system/${layer}/`);
      continue;
    }

    const files = collectSourceFiles(layerDir);
    for (const filePath of files) {
      const code = fs.readFileSync(filePath, "utf8");
      const relPath = path.relative(rootDir, filePath);

      for (const msg of findLayerImportViolations(code, layer)) {
        errors.push(`${relPath}: ${msg}`);
      }

      const hexColors = findHardcodedHexViolations(code);
      if (hexColors.length > 0) {
        errors.push(
          `${relPath}: Hardcoded hex color(s) [${hexColors.join(", ")}] bypass Sushi tokens.`
        );
      }
    }
  }

  const featuresDir = path.join(rootDir, "frontend", "src", "features");
  for (const filePath of collectSourceFiles(featuresDir)) {
    const code = fs.readFileSync(filePath, "utf8");
    const relPath = path.relative(rootDir, filePath);
    const hexColors = findHardcodedHexViolations(code);
    if (hexColors.length > 0) {
      errors.push(
        `${relPath}: Hardcoded hex color(s) [${hexColors.join(", ")}] bypass Sushi tokens.`
      );
    }
  }

  const tailwindConfigPath = path.join(rootDir, "frontend", "tailwind.config.js");
  if (!fs.existsSync(tailwindConfigPath)) {
    errors.push("Missing frontend/tailwind.config.js");
  } else {
    const tailwindContent = fs.readFileSync(tailwindConfigPath, "utf8");
    if (!tailwindContent.includes("SUSHI_COLORS") || !tailwindContent.includes("SUSHI_TYPOGRAPHY")) {
      errors.push("frontend/tailwind.config.js must import and apply SUSHI_COLORS and SUSHI_TYPOGRAPHY.");
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const result = await validateDesignSystem(DEFAULT_ROOT);
  if (result.valid) {
    console.log("[DESIGN SYSTEM] Zomato Sushi Atomic Design & token rules verified successfully.");
    process.exit(0);
  } else {
    console.error("[DESIGN SYSTEM VIOLATION] Sushi Design System rules failed:");
    for (const err of result.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }
}
