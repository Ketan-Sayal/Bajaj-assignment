export interface BFHLRequest {
  fibonacci?: number;
  prime?: number[];
  lcm?: number[];
  hcf?: number[];
  AI?: string;
}

export const validateBFHLRequest = (body: any): { valid: boolean; error?: string } => {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Request body must be a JSON object" };
  }

  const operations = ["fibonacci", "prime", "lcm", "hcf", "AI"];
  const presentOps = operations.filter((op) => body[op] !== undefined);

  if (presentOps.length === 0) {
    return { valid: false, error: "One of fibonacci, prime, lcm, hcf, or AI must be provided" };
  }

  if (presentOps.length > 1) {
    return { valid: false, error: "Only one operation allowed per request" };
  }

  const operation = presentOps[0];

  if (operation === "fibonacci") {
    if (!Number.isInteger(body.fibonacci) || body.fibonacci < 0) {
      return { valid: false, error: "fibonacci must be a non-negative integer" };
    }
    return { valid: true };
  }

  if (operation === "prime") {
    if (!Array.isArray(body.prime)) {
      return { valid: false, error: "prime must be an array" };
    }
    if (!body.prime.every((x: any) => Number.isInteger(x) && x > 0)) {
      return { valid: false, error: "prime array must contain only positive integers" };
    }
    if (body.prime.length === 0) {
      return { valid: false, error: "prime array cannot be empty" };
    }
    return { valid: true };
  }

  if (operation === "lcm") {
    if (!Array.isArray(body.lcm)) {
      return { valid: false, error: "lcm must be an array" };
    }
    if (!body.lcm.every((x: any) => Number.isInteger(x) && x > 0)) {
      return { valid: false, error: "lcm array must contain only positive integers" };
    }
    if (body.lcm.length === 0) {
      return { valid: false, error: "lcm array cannot be empty" };
    }
    return { valid: true };
  }

  if (operation === "hcf") {
    if (!Array.isArray(body.hcf)) {
      return { valid: false, error: "hcf must be an array" };
    }
    if (!body.hcf.every((x: any) => Number.isInteger(x) && x > 0)) {
      return { valid: false, error: "hcf array must contain only positive integers" };
    }
    if (body.hcf.length === 0) {
      return { valid: false, error: "hcf array cannot be empty" };
    }
    return { valid: true };
  }

  if (operation === "AI") {
    if (typeof body.AI !== "string" || body.AI.trim().length === 0) {
      return { valid: false, error: "AI must be a non-empty string" };
    }
    if (body.AI.length > 500) {
      return { valid: false, error: "AI question must not exceed 500 characters" };
    }
    return { valid: true };
  }

  return { valid: false, error: "Invalid operation" };
};
