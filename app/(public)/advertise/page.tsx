import type { Metadata } from "next";
import { getServerLocale } from "@/lib/i18n/server-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { AdvertiseForm } from "@/components/pages/advertise-form";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const dict = getDictionary(locale);
  return {
    title: dict.pages.advertise.title,
    description: dict.pages.advertise.metaDescription,
  };
}

export default async function AdvertisePage() {
  const locale = await getServerLocale();
  const { pages } = getDictionary(locale);
  const copy = pages.advertise;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-10 max-w-3xl">
        <h1 className="mb-2 font-display text-3xl font-semibold sm:text-4xl">{copy.title}</h1>
        <p className="text-lg text-foreground-muted">{copy.subtitle}</p>
      </header>

      <p className="mb-12 max-w-3xl text-base leading-relaxed text-foreground">{copy.intro}</p>

      <section className="mb-14">
        <h2 className="mb-6 font-display text-2xl font-semibold">{copy.formatsTitle}</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {copy.formats.map((format) => (
            <div key={format.title} className="border-t border-border pt-4">
              <h3 className="mb-2 font-semibold">{format.title}</h3>
              <p className="text-sm leading-relaxed text-foreground-muted">{format.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-12 border-t border-border pt-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <h2 className="mb-4 font-display text-xl font-semibold">{copy.whyTitle}</h2>
          <ul className="mb-8 space-y-2">
            {copy.why.map((item) => (
              <li
                key={item}
                className="text-sm text-foreground before:mr-2 before:text-signal before:content-['—']"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mb-8">
            <a
              href={`mailto:${copy.contactEmail}`}
              className="font-semibold text-accent hover:underline"
            >
              {copy.contactEmail}
            </a>
            <p className="mt-1 text-sm text-foreground-muted">{copy.contactNote}</p>
          </div>

          <aside className="border-l-2 border-border-strong pl-4">
            <p className="text-sm font-semibold">{copy.guidelinesTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-foreground-muted">{copy.guidelines}</p>
          </aside>
        </div>

        <div className="lg:col-span-3">
          <h2 className="mb-2 font-display text-2xl font-semibold">{copy.formTitle}</h2>
          <p className="mb-6 text-sm text-foreground-muted">{copy.formBody}</p>
          <AdvertiseForm />
        </div>
      </div>
    </div>
  );
}
