import type { Metadata } from "next";
import { Products } from "@/views/Solutions";

export const metadata: Metadata = {
  title: "Product Suite · Studio, TenantEase, Revio",
};

export default function ProductsPage() {
  return <Products />;
}
