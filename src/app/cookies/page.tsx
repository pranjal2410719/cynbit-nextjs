import type { Metadata } from "next";
import { Legal } from "@/views/SiteExtras";

export const metadata: Metadata = {
  title: "Cookie Policy",
};

export default function CookiesPage() {
  return <Legal page="cookies" />;
}
