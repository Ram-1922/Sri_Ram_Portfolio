import type { Metadata } from "next";
import NotFoundView from "@/components/sections/NotFoundView";

export const metadata: Metadata = {
  title: "404 — Off Route | Sri Ram M",
  description: "Hey buddy, you are on the wrong page! Head back to Sri Ram M's portfolio.",
};

export default function NotFound() {
  return <NotFoundView />;
}
