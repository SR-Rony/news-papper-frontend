"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Category } from "@/types/category";
import { categoryLabel } from "@/lib/i18n/dictionary";
import { useLocale } from "@/providers/locale-provider";

export function ArticleBreadcrumb({ category, title }: { category: Category; title: string }) {
  const { locale, t } = useLocale();

  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex min-w-0 items-center gap-1.5 overflow-hidden text-xs text-foreground-muted">
      <Link href="/" className="shrink-0 hover:text-foreground">
        {t.common.home}
      </Link>
      <ChevronRight className="size-3 shrink-0" />
      <Link href={`/category/${category.slug}`} className="shrink-0 hover:text-foreground">
        {categoryLabel(locale, category.slug, category.name)}
      </Link>
      <ChevronRight className="size-3 shrink-0" />
      <span className="min-w-0 flex-1 truncate text-foreground-muted/70" aria-current="page">
        {title}
      </span>
    </nav>
  );
}
