import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | M.J. Gestión Inmobiliaria",
  robots: "noindex, nofollow",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
