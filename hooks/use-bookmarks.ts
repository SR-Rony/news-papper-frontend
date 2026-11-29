"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { QUERY_KEYS } from "@/lib/constants";
import { useAuth } from "@/hooks/use-auth";
import type { Bookmark } from "@/types/bookmark";

export function useBookmarks() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: [QUERY_KEYS.bookmarks, user?.id],
    queryFn: () => apiClient.get<Bookmark[]>("/bookmarks"),
    enabled: !!user,
  });

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.bookmarks] });

  const isBookmarked = (articleId: string) =>
    (query.data ?? []).some((b) => b.articleId === articleId);

  const add = async (articleId: string) => {
    await apiClient.post(`/bookmarks/${articleId}`);
    await invalidate();
  };

  const remove = async (articleId: string) => {
    await apiClient.delete(`/bookmarks/${articleId}`);
    await invalidate();
  };

  const toggle = async (articleId: string) => {
    if (isBookmarked(articleId)) await remove(articleId);
    else await add(articleId);
  };

  return {
    bookmarks: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    isBookmarked,
    add,
    remove,
    toggle,
    invalidate,
  };
}

export function useBookmarkStatus(articleId: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.bookmarks, "status", articleId, user?.id],
    queryFn: () =>
      apiClient.get<{ bookmarked: boolean }>(`/bookmarks/${articleId}/status`),
    enabled: !!user && !!articleId,
    select: (data) => data.bookmarked,
  });
}
