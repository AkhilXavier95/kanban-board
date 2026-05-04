"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axiosIntercepter";
import { queryKeys } from "@/lib/query-keys";

const PLACEHOLDER_API = "https://jsonplaceholder.typicode.com";

/** Example query — TanStack Query cache + axios interceptors live in `@/lib/axiosIntercepter`. */
export function useDemoPostQuery(postId: number) {
  return useQuery({
    queryKey: queryKeys.demoPost(postId),
    queryFn: async () => {
      const { data } = await api.get<{ title?: string }>(
        `${PLACEHOLDER_API}/posts/${postId}`,
      );
      return data;
    },
  });
}

/** Example mutation — POST triggers success toast from axios interceptor by default. */
export function useCreateDemoPostMutation() {
  return useMutation({
    mutationFn: () =>
      api.post(`${PLACEHOLDER_API}/posts`, {
        title: "Demo post",
        body: "axios + TanStack Query",
        userId: 1,
      }),
  });
}
