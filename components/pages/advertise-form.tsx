"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  advertiseInquirySchema,
  type AdvertiseInquiryInput,
} from "@/validations/contact.schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/auth/form-error";
import { useLocale } from "@/providers/locale-provider";

export function AdvertiseForm() {
  const { t } = useLocale();
  const copy = t.pages.advertise;
  const [apiError, setApiError] = React.useState<string | null>(null);
  const [sent, setSent] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdvertiseInquiryInput>({ resolver: zodResolver(advertiseInquirySchema) });

  const onSubmit = async (data: AdvertiseInquiryInput) => {
    setApiError(null);
    try {
      const res = await fetch("/api/advertise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("request failed");
      setSent(true);
    } catch {
      setApiError(copy.errorGeneric);
    }
  };

  if (sent) {
    return (
      <div className="rounded-sm border border-border bg-muted/40 px-5 py-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 size-8 text-success" aria-hidden />
        <p className="font-display text-lg font-semibold">{copy.successTitle}</p>
        <p className="mt-1 text-sm text-foreground-muted">{copy.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <Label htmlFor="ad-company">{copy.companyLabel}</Label>
        <Input id="ad-company" autoComplete="organization" className="mt-1.5" {...register("company")} />
        <FormError message={errors.company?.message} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="ad-name">{copy.nameLabel}</Label>
          <Input id="ad-name" autoComplete="name" className="mt-1.5" {...register("name")} />
          <FormError message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="ad-email">{copy.emailLabel}</Label>
          <Input
            id="ad-email"
            type="email"
            autoComplete="email"
            className="mt-1.5"
            {...register("email")}
          />
          <FormError message={errors.email?.message} />
        </div>
      </div>
      <div>
        <Label htmlFor="ad-budget">{copy.budgetLabel}</Label>
        <Input
          id="ad-budget"
          placeholder={copy.budgetPlaceholder}
          className="mt-1.5"
          {...register("budget")}
        />
      </div>
      <div>
        <Label htmlFor="ad-message">{copy.messageLabel}</Label>
        <Textarea
          id="ad-message"
          placeholder={copy.messagePlaceholder}
          className="mt-1.5 min-h-32"
          {...register("message")}
        />
        <FormError message={errors.message?.message} />
      </div>
      <FormError message={apiError ?? undefined} />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        {isSubmitting ? copy.sending : copy.submit}
      </Button>
    </form>
  );
}
