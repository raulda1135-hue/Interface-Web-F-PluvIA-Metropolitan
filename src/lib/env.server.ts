export function env(key: string): string | undefined {
  const v = process.env[key]?.trim();
  return v || undefined;
}

/**
 * Preview do workspace versus app implantado. O deployer grava GROK_PROJECT_ID em
 * toda publicação; o preview do sandbox nunca tem esse valor. Fonte única da verdade
 * da divisão — audiência do gate, endpoints do gate e a semântica do token de
 * conector dependem todos deste predicado.
 */
export function isWorkspacePreview(): boolean {
  return !env("GROK_PROJECT_ID");
}
