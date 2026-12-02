import type { Metadata } from "next";
import { Services } from "@/views/Solutions";

export const metadata: Metadata = {
  title: "AI Automation & Software Services",
};

export default function ServicesPage() {
  return <Services />;
}
