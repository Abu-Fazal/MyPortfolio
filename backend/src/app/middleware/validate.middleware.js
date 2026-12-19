import { AppError } from "../errors/AppError.js";
import { ERROR_CODES } from "../errors/error-codes.js";
import { formatZodIssues } from "../../shared/utils/api-response.js";

const VALIDATION_TARGETS = ["params", "query", "body"];

function isZodSchema(candidate) {
  return Boolean(candidate && typeof candidate.safeParse === "function");
}

function assignValidatedTarget(req, target, value) {
  if (target === "query") {
    // Express 5 defines req.query as a read-only getter on IncomingMessage; override on instance safely.
    Object.defineProperty(req, "query", {
      value,
      writable: true,
      enumerable: true,
      configurable: true
    });
    return;
  }

  req[target] = value;
}

/**
 * Creates Express middleware validating request params, query, and body against Zod schemas.
 * Accepts either `{ body?, query?, params? }` or a single combined Zod schema wrapping those keys.
 */
export function validate(schemaConfig) {
  if (!schemaConfig || typeof schemaConfig !== "object") {
    throw new TypeError("validate() requires a Zod schema or { body, query, params } schema map.");
  }

  const combinedSchema = isZodSchema(schemaConfig) ? schemaConfig : null;

  if (!combinedSchema) {
    const hasAtLeastOneTarget = VALIDATION_TARGETS.some((target) => isZodSchema(schemaConfig[target]));
    if (!hasAtLeastOneTarget) {
      throw new TypeError("validate() received no valid Zod schemas for params, query, or body.");
    }
  }

  return (req, _res, next) => {
    const collectedErrors = [];
    const parsedTargets = {};

    if (combinedSchema) {
      const result = combinedSchema.safeParse({
        params: req.params,
        query: req.query,
        body: req.body
      });

      if (!result.success) {
        collectedErrors.push(...formatZodIssues(result.error.issues));
      } else {
        for (const target of VALIDATION_TARGETS) {
          if (result.data[target] !== undefined) {
            parsedTargets[target] = result.data[target];
            assignValidatedTarget(req, target, result.data[target]);
          }
        }
      }
    } else {
      for (const target of VALIDATION_TARGETS) {
        const targetSchema = schemaConfig[target];
        if (!isZodSchema(targetSchema)) {
          continue;
        }

        const rawValue = req[target] ?? {};
        const result = targetSchema.safeParse(rawValue);

        if (!result.success) {
          collectedErrors.push(...formatZodIssues(result.error.issues, target));
        } else {
          parsedTargets[target] = result.data;
          assignValidatedTarget(req, target, result.data);
        }
      }
    }

    if (collectedErrors.length > 0) {
      return next(
        new AppError("Validation failed", 400, ERROR_CODES.VALIDATION_ERROR, collectedErrors)
      );
    }

    req.validated = {
      ...req.validated,
      ...parsedTargets
    };

    return next();
  };
}
