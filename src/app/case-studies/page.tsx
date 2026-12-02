import type { Metadata } from "next";
import { CaseStudies } from "@/views/Work";

export const metadata: Metadata = {
  title: "Case Studies",
};

export default function CaseStudiesPage() {
  return <CaseStudies />;
}
