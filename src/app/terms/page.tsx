import type { Metadata } from "next";
import { Legal } from "@/views/SiteExtras";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return <Legal page="terms" />;
}
