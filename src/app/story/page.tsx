import type { Metadata } from "next";
import { Story } from "@/views/Company";

export const metadata: Metadata = {
  title: "Our Story",
};

export default function StoryPage() {
  return <Story />;
}
