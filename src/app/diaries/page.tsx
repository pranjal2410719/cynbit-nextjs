import type { Metadata } from "next";
import { Diaries } from "@/views/Diaries";

export const metadata: Metadata = {
  title: "Student Diaries · Unheard Stories",
};

export default function DiariesPage() {
  return <Diaries />;
}
