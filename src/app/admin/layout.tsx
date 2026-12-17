import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export const instant = false;

async function RequestTimeContent({ children }: { children: React.ReactNode }) {
  await connection();
  return children;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <RequestTimeContent>{children}</RequestTimeContent>
    </Suspense>
  );
}
