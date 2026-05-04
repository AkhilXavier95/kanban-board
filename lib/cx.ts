/** Concatenate classNames; skips falsy entries. No extra deps. */
export function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}
