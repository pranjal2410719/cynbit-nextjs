import type { Metadata } from "next";
import { Legal } from "@/views/SiteExtras";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return <Legal page="privacy" />;
}
