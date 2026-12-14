import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Backoffice CMS — DedeOS",
  description: "Kelola konten portofolio Dede Fernanda secara langsung.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
