import type { Metadata } from "next";
import { getServerLocale } from "@/lib/i18n/server-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { ContactForm } from "@/components/pages/contact-form";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const dict = getDictionary(locale);
  return {
    title: dict.pages.contact.title,
    description: dict.pages.contact.metaDescription,
  };
}

export default async function ContactPage() {
  const locale = await getServerLocale();
  const { pages } = getDictionary(locale);
  const copy = pages.contact;

  const channels = [
    {
      title: copy.newsroomTitle,
      email: copy.newsroomEmail,
      note: copy.newsroomNote,
    },
    {
      title: copy.pressTitle,
      email: copy.pressEmail,
      note: copy.pressNote,
    },
    {
      title: copy.supportTitle,
      email: copy.supportEmail,
      note: copy.supportNote,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-10 max-w-3xl">
        <h1 className="mb-2 font-display text-3xl font-semibold sm:text-4xl">{copy.title}</h1>
        <p className="text-lg text-foreground-muted">{copy.subtitle}</p>
      </header>

      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="space-y-8 lg:col-span-2">
          {channels.map((channel) => (
            <div key={channel.title}>
              <h2 className="mb-1 text-xs font-bold uppercase tracking-wide text-foreground-muted">
                {channel.title}
              </h2>
              <a
                href={`mailto:${channel.email}`}
                className="font-semibold text-accent hover:underline"
              >
                {channel.email}
              </a>
              <p className="mt-1 text-sm text-foreground-muted">{channel.note}</p>
            </div>
          ))}

          <div>
            <h2 className="mb-1 text-xs font-bold uppercase tracking-wide text-foreground-muted">
              {copy.officeTitle}
            </h2>
            <p className="text-sm text-foreground">{copy.officeAddress}</p>
            <p className="mt-1 text-sm text-foreground-muted">{copy.officeHours}</p>
          </div>

          <aside className="border-l-2 border-signal pl-4">
            <p className="text-sm font-semibold">{copy.tipTitle}</p>
            <p className="mt-1 text-sm text-foreground-muted">{copy.tipBody}</p>
          </aside>
        </div>

        <div className="lg:col-span-3">
          <h2 className="mb-2 font-display text-2xl font-semibold">{copy.formTitle}</h2>
          <p className="mb-6 text-sm text-foreground-muted">{copy.formBody}</p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
