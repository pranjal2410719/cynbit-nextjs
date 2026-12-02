import type { Metadata } from "next";
import { NavigationMap } from "@/views/SiteExtras";

export const metadata: Metadata = {
  title: "Navigation Map",
};

export default function NavigationPage() {
  return <NavigationMap />;
}
