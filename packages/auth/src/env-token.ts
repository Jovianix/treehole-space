export const TREEHOLE_TOKEN_ENV = 'TREEHOLE_TOKEN';

/**
 * Read the optional CLI session token from an environment object.
 * Whitespace-only values are treated as missing so callers can fail early.
 */
export function readTreeHoleToken(
  environment: NodeJS.ProcessEnv = process.env,
): string | undefined {
  const token = environment[TREEHOLE_TOKEN_ENV]?.trim();
  return token || undefined;
}

export function requireTreeHoleToken(environment: NodeJS.ProcessEnv = process.env): string {
  const token = readTreeHoleToken(environment);
  if (!token) {
    throw new Error(
      `missing ${TREEHOLE_TOKEN_ENV}; set it before running an authenticated command`,
    );
  }
  return token;
}
