import { requireAdmin } from "@/lib/auth";
import { AdminShell } from "@/components/admin-shell";
import { adminUi } from "@/components/admin/admin-ui";
import { prisma } from "@/lib/db";
import Link from "next/link";

export const instant = false;

export default async function AdminDashboard() {
  await requireAdmin();
  let counts = { projects: 0, messages: 0, unread: 0 };
  if (prisma) {
    try {
      counts = {
        projects: await prisma.project.count(),
        messages: await prisma.contactMessage.count(),
        unread: await prisma.contactMessage.count({ where: { read: false } }),
      };
    } catch {}
  }

  return (
    <AdminShell>
      <header className={adminUi.header}><p className={adminUi.kicker}>/admin</p><h1 className={adminUi.title}>Dashboard</h1></header>
      <div className={adminUi.stats}>
        <article className={adminUi.stat}><strong className={adminUi.statValue}>{counts.projects}</strong><span className={adminUi.statLabel}>Projects</span></article>
        <article className={adminUi.stat}><strong className={adminUi.statValue}>{counts.messages}</strong><span className={adminUi.statLabel}>Messages</span></article>
        <article className={adminUi.stat}><strong className={adminUi.statValue}>{counts.unread}</strong><span className={adminUi.statLabel}>Unread</span></article>
      </div>
      <section className={adminUi.section}>
        <div className={adminUi.toolbar}><div><h2 className={adminUi.toolbarTitle}>Manage portfolio</h2><p className={adminUi.toolbarText}>Choose an area to update your public portfolio.</p></div></div>
        <div className={adminUi.dashboardGrid}>
          {[
            ["/admin/projects", "Projects", "Add work, refine descriptions, and manage publishing."],
            ["/admin/skills", "Skills", "Organize your tools and technical strengths."],
            ["/admin/experience", "Experience & Education", "Keep your career timeline and education current."],
            ["/admin/seo", "SEO Manager", "Edit search snippets, social previews, and schema."],
            ["/admin/settings", "Profile Settings", "Update contact details, portrait, resume, and links."],
            ["/admin/messages", "Messages", "Review contact requests and mark them as read."],
          ].map(([href, title, description]) => <Link className={`${adminUi.record} block text-inherit`} href={href} key={href}>
            <span className={adminUi.recordKicker}>OPEN MANAGER ↗</span><h2 className={`${adminUi.recordTitle} mt-2`}>{title}</h2><p className={adminUi.description}>{description}</p>
          </Link>)}
        </div>
      </section>
    </AdminShell>
  );
}
