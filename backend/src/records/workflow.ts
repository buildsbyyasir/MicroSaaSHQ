export const transitions: Record<string, string> = {
  "research": "researching",
  "validate": "validated",
  "reject": "rejected",
  "start_build": "building"
};
export function resolveAction(action: string): string {
  const next = transitions[action];
  if (!next) throw new Error(`Unsupported workflow action: ${action}`);
  return next;
}
