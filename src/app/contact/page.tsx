import type { Metadata } from "next";
import { Contact } from "@/views/SiteExtras";

export const metadata: Metadata = {
  title: "Contact & Inquiries",
};

export default function ContactPage() {
  return <Contact />;
}
