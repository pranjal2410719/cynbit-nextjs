import type { Metadata } from "next";
import { diaryEntries } from "@/data";
import { DiaryDetail } from "@/views/Diaries";

export function generateStaticParams() {
  return diaryEntries.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = diaryEntries.find((d) => d.slug === slug);
  return {
    title: entry ? `${entry.tag} Diary` : "Student Diary",
  };
}

export default async function DiaryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DiaryDetail slug={slug} />;
}
