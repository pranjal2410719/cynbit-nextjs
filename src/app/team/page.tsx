import type { Metadata } from "next";
import { Team } from "@/views/Company";

export const metadata: Metadata = {
  title: "Leadership Team",
};

export default function TeamPage() {
  return <Team />;
}
