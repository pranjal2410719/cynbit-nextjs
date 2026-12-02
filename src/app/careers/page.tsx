import type { Metadata } from "next";
import { Careers } from "@/views/Work";

export const metadata: Metadata = {
  title: "Careers & Openings",
};

export default function CareersPage() {
  return <Careers />;
}
