import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  findHardcodedHexViolations,
  findLayerImportViolations,
  validateDesignSystem
} from "../../scripts/validate-design-system.js";
import {
  SUSHI_ATOMIC_LAYERS,
  SUSHI_BASE_COLORS,
  SUSHI_COLORS,
  SUSHI_FONT_WEIGHTS,
  SUSHI_SHADOWS,
  SUSHI_SPACING,
  SUSHI_TYPOGRAPHY
} from "../../frontend/src/design-system/foundations/tokens.js";

describe("Zomato Sushi Design System & Anti-Bypass Enforcement Tests", () => {
  test("Repository governance files, atomic directories, and tokens pass full Sushi validation", async () => {
    const result = await validateDesignSystem();
    assert.strictEqual(result.valid, true, `Design system violations:\n${result.errors.join("\n")}`);
  });

  test("Sushi base colors, 9-shade palettes, typography 100-900, spacing, and shadows match specification", () => {
    assert.deepStrictEqual(SUSHI_ATOMIC_LAYERS, [
      "atoms",
      "molecules",
      "organisms",
      "templates",
      "pages"
    ]);
    assert.deepStrictEqual(SUSHI_BASE_COLORS, {
      red: "#E23744",
      yellow: "#F8D149",
      blue: "#2781E7",
      teal: "#009999",
      coal: "#1C1C1C",
      grey: "#4F4F4F"
    });

    for (const [name, baseHex] of Object.entries(SUSHI_BASE_COLORS)) {
      assert.strictEqual(Object.keys(SUSHI_COLORS[name]).length, 9);
      assert.strictEqual(SUSHI_COLORS[name][500], baseHex);
    }

    assert.deepStrictEqual(SUSHI_TYPOGRAPHY, {
      100: "11pt",
      200: "12pt",
      300: "13pt",
      400: "15pt",
      500: "17pt",
      600: "19pt",
      700: "21pt",
      800: "24pt",
      900: "27pt"
    });
    assert.deepStrictEqual(SUSHI_FONT_WEIGHTS, {
      regular: "400",
      medium: "500",
      semibold: "600"
    });
    assert.deepStrictEqual(SUSHI_SPACING, {
      nano: "4px",
      mini: "6px",
      small: "8px",
      base: "12px",
      loose: "24px",
      alone: "32px"
    });
    assert.strictEqual(Object.keys(SUSHI_SHADOWS).length, 4);
  });

  test("Anti-bypass detector blocks upward atomic imports and raw hardcoded hex colors", () => {
    const upwardViolations = findLayerImportViolations(
      'import { SearchCard } from "../organisms/SearchCard.jsx";',
      "atoms"
    );
    assert.strictEqual(upwardViolations.length, 1);

    const allowedImports = findLayerImportViolations(
      'import { SushiButton } from "../atoms/SushiButton.jsx";',
      "molecules"
    );
    assert.strictEqual(allowedImports.length, 0);

    const hexViolations = findHardcodedHexViolations('const style = { color: "#ff00aa" };');
    assert.deepStrictEqual(hexViolations, ["#ff00aa"]);
  });
});
