import type { Metadata } from "next";
import Link from "next/link";
import { getServerLocale } from "@/lib/i18n/server-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { Button } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const dict = getDictionary(locale);
  return {
    title: dict.pages.about.title,
    description: dict.pages.about.metaDescription,
  };
}

export default async function AboutPage() {
  const locale = await getServerLocale();
  const { pages } = getDictionary(locale);
  const copy = pages.about;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-10 border-b border-border pb-8">
        <h1 className="mb-2 font-display text-3xl font-semibold sm:text-4xl">{copy.title}</h1>
        <p className="text-lg text-foreground-muted">{copy.subtitle}</p>
      </header>

      <section className="mb-10">
        <h2 className="mb-3 font-display text-2xl font-semibold">{copy.missionTitle}</h2>
        <p className="text-base leading-relaxed text-foreground">{copy.missionBody}</p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 font-display text-2xl font-semibold">{copy.standardsTitle}</h2>
        <ul className="space-y-3">
          {copy.standards.map((item) => (
            <li
              key={item}
              className="border-l-2 border-signal pl-4 text-sm leading-relaxed text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-3 font-display text-2xl font-semibold">{copy.newsroomTitle}</h2>
        <p className="text-base leading-relaxed text-foreground">{copy.newsroomBody}</p>
      </section>

      <section className="mb-12">
        <h2 className="mb-5 font-display text-2xl font-semibold">{copy.valuesTitle}</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {copy.values.map((value) => (
            <div key={value.title}>
              <h3 className="mb-1.5 text-sm font-bold uppercase tracking-wide text-foreground-muted">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-foreground">{value.body}</p>
            </div>
          ))}
        </div>
      </section>

      <aside className="border-t border-border pt-8">
        <h2 className="mb-2 font-display text-xl font-semibold">{copy.ctaTitle}</h2>
        <p className="mb-5 text-sm text-foreground-muted">{copy.ctaBody}</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contact">{copy.ctaContact}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/careers">{copy.ctaCareers}</Link>
          </Button>
        </div>
      </aside>
    </div>
  );
}
