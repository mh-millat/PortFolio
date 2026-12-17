"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { adminUi } from "@/components/admin/admin-ui";

const links = [
  ["/admin", "Overview"],
  ["/admin/projects", "Projects"],
  ["/admin/skills", "Skills"],
  ["/admin/experience", "Experience"],
  ["/admin/settings", "Settings"],
  ["/admin/seo", "SEO Manager"],
  ["/admin/messages", "Messages"],
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className={adminUi.frame}>
      <aside className={adminUi.sidebar}>
        <Link className={adminUi.brand} href="/"><strong className={adminUi.brandName}>MILLAT SARKER</strong><span className={adminUi.brandSub}>admin_console</span></Link>
        <nav className={adminUi.nav} aria-label="Admin navigation">
          {links.map(([href, label]) => (
            <Link className={`${adminUi.navLink} ${pathname === href ? adminUi.navActive : ""}`} href={href} key={href}>{label}</Link>
          ))}
        </nav>
        <button
          type="button"
          className={`${adminUi.secondaryButton} w-full lg:mt-auto`}
          onClick={async () => {
            await fetch("/api/admin/logout", { method: "POST" });
            router.push("/admin/login");
          }}
        >
          Sign out
        </button>
      </aside>
      <main className={adminUi.main}>{children}</main>
    </div>
  );
}
