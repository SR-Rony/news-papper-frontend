import { NextResponse } from "next/server";
import { advertiseInquirySchema } from "@/validations/contact.schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = advertiseInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  console.info("[advertise]", {
    company: parsed.data.company,
    name: parsed.data.name,
    email: parsed.data.email,
    budget: parsed.data.budget ?? null,
    messageLength: parsed.data.message.length,
  });

  return NextResponse.json({ ok: true });
}
