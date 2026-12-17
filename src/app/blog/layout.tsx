import type { Metadata } from "next";
import { DATA } from "@/data/resume";

export const metadata: Metadata = {
  title: "Blog",
  description: `Articles by ${DATA.name} about software development, coding, and learning in public.`,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Blog | ${DATA.name}`,
    description: `Articles by ${DATA.name} about software development, coding, and learning in public.`,
    url: `${DATA.url}/blog`,
    type: "website",
  },
};

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
