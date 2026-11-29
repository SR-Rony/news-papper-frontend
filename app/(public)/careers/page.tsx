import type { Metadata } from "next";
import { getServerLocale } from "@/lib/i18n/server-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { Button } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const dict = getDictionary(locale);
  return {
    title: dict.pages.careers.title,
    description: dict.pages.careers.metaDescription,
  };
}

export default async function CareersPage() {
  const locale = await getServerLocale();
  const { pages } = getDictionary(locale);
  const copy = pages.careers;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-10 border-b border-border pb-8">
        <h1 className="mb-2 font-display text-3xl font-semibold sm:text-4xl">{copy.title}</h1>
        <p className="text-lg text-foreground-muted">{copy.subtitle}</p>
      </header>

      <p className="mb-10 text-base leading-relaxed text-foreground">{copy.intro}</p>

      <section className="mb-12">
        <h2 className="mb-5 font-display text-2xl font-semibold">{copy.openRolesTitle}</h2>
        <ul className="divide-y divide-border border-y border-border">
          {copy.roles.map((role) => (
            <li key={role.title} className="py-6">
              <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-xl font-semibold">{role.title}</h3>
                <span className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
                  {role.type}
                </span>
              </div>
              <p className="mb-2 text-xs text-foreground-muted">{role.location}</p>
              <p className="text-sm leading-relaxed text-foreground">{role.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-3 font-display text-2xl font-semibold">{copy.howTitle}</h2>
        <p className="mb-5 text-sm leading-relaxed text-foreground">{copy.howBody}</p>
        <Button asChild>
          <a href="mailto:careers@dailycolumn.test">{copy.applyCta}</a>
        </Button>
      </section>

      <section className="border-t border-border pt-8">
        <h2 className="mb-4 font-display text-xl font-semibold">{copy.benefitsTitle}</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {copy.benefits.map((benefit) => (
            <li key={benefit} className="text-sm text-foreground before:mr-2 before:text-signal before:content-['—']">
              {benefit}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
