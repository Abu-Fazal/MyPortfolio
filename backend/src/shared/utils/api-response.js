/**
 * Sends a standardized JSON success response aligned with TRD Section 8.6.
 */
export function sendSuccess(
  res,
  { statusCode = 200, message = "Request completed successfully", data = null, meta = undefined } = {}
) {
  const payload = {
    success: true,
    message,
    data
  };

  if (meta !== undefined) {
    payload.meta = meta;
  }

  return res.status(statusCode).json(payload);
}

/**
 * Formats Zod validation issues into standardized { field, message } error entries.
 */
export function formatZodIssues(issues = [], stripPrefix = "") {
  return issues.map((issue) => {
    const rawPath = Array.isArray(issue.path) ? issue.path.join(".") : "";
    const field =
      stripPrefix && rawPath.startsWith(`${stripPrefix}.`)
        ? rawPath.slice(stripPrefix.length + 1)
        : rawPath || stripPrefix || "request";

    return {
      field,
      message: issue.message
    };
  });
}
