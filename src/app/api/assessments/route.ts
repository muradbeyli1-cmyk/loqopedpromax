import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { assessments } from "@/db/schema";
import { buildReport, referenceNo, type DomainId, type OroStatus } from "@/lib/assessment";

export const dynamic = "force-dynamic";

interface Body {
  childName: string;
  age: number;
  sex: string;
  language: string;
  examiner: string;
  setting: string;
  notes?: string;
  answers: Record<string, number>;
  orofacial: Record<string, { status: OroStatus; note: string }>;
}

export async function GET() {
  const rows = await db.select().from(assessments).orderBy(assessments.createdAt).limit(30);
  return NextResponse.json({ items: rows });
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Yanlış sorğu formatı" }, { status: 400 });
  }

  if (!body?.childName || !body?.answers) {
    return NextResponse.json({ error: "Uşaq məlumatları və ballar tələb olunur" }, { status: 400 });
  }

  const report = buildReport(body.answers, body.orofacial ?? {});
  const now = new Date();

  const inserted = await db
    .insert(assessments)
    .values({
      ref: `TMP-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
      childName: body.childName,
      age: Number(body.age) || 0,
      sex: body.sex || "—",
      language: body.language || "Azərbaycan dili",
      examiner: body.examiner || "—",
      setting: body.setting || "Klinika",
      notes: body.notes ?? "",
      answers: body.answers,
      orofacial: (body.orofacial ?? {}) as Record<string, { status: string; note: string }>,
      result: report as unknown as Record<string, unknown>,
      createdAt: now,
    })
    .returning();

  // Referans nömrəsini id-yə uyğunlaşdır
  const row = inserted[0];
  const ref = referenceNo(row.id, now);
  await db.update(assessments).set({ ref }).where(eq(assessments.id, row.id));

  return NextResponse.json({ ...row, ref }, { status: 201 });
}

export type { DomainId };
