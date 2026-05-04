/** Central place for React Query keys — keeps cache invalidation predictable. */
export const queryKeys = {
  all: ["api"] as const,
  demoPost: (id: number) => [...queryKeys.all, "demo", "post", id] as const,
} as const;
