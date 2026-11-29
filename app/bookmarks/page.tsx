"use client";

import Link from "next/link";
import { Bookmark, Loader2 } from "lucide-react";
import { HorizontalNewsCard } from "@/components/news/horizontal-news-card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useLocale } from "@/providers/locale-provider";

export default function BookmarksPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { t } = useLocale();
  const copy = t.pages.bookmarks;
  const { bookmarks, isLoading, isError, refetch, remove } = useBookmarks();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-10">
      <header className="mb-8 border-b border-border pb-6">
        <h1 className="mb-1 flex items-center gap-2 font-display text-3xl font-semibold">
          <Bookmark className="size-7" aria-hidden />
          {copy.title}
        </h1>
        <p className="text-sm text-foreground-muted">{copy.subtitle}</p>
      </header>

      {authLoading || (user && isLoading) ? (
        <div className="flex justify-center py-16">
          <Loader2 className="size-6 animate-spin text-foreground-muted" aria-label={copy.loading} />
        </div>
      ) : !user ? (
        <div className="flex flex-col items-center py-16 text-center">
          <Bookmark className="mb-3 size-8 text-foreground-muted" aria-hidden />
          <p className="font-semibold">{copy.signInTitle}</p>
          <p className="mt-1 max-w-sm text-sm text-foreground-muted">{copy.signInBody}</p>
          <Button asChild className="mt-5">
            <Link href="/auth/login">{copy.signInCta}</Link>
          </Button>
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center py-16 text-center">
          <p className="font-semibold">{copy.errorTitle}</p>
          <p className="mt-1 text-sm text-foreground-muted">{copy.errorBody}</p>
          <Button type="button" variant="outline" className="mt-5" onClick={() => refetch()}>
            {t.common.tryAgain}
          </Button>
        </div>
      ) : bookmarks.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <Bookmark className="mb-3 size-8 text-foreground-muted" aria-hidden />
          <p className="font-semibold">{copy.emptyTitle}</p>
          <p className="mt-1 max-w-sm text-sm text-foreground-muted">{copy.emptyBody}</p>
          <Button asChild variant="outline" className="mt-5">
            <Link href="/">{copy.browseCta}</Link>
          </Button>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {bookmarks.map((b) => (
            <div key={b.id} className="relative flex flex-col gap-2 py-1 sm:block sm:pr-24">
              <HorizontalNewsCard article={b.article} />
              <button
                type="button"
                onClick={() => remove(b.articleId)}
                className="self-end pb-2 text-xs font-semibold text-signal hover:underline sm:absolute sm:right-0 sm:top-5 sm:self-auto sm:pb-0"
              >
                {copy.remove}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
