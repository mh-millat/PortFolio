export const instant = false;
import { requireAdmin } from "@/lib/auth";
import { AdminShell } from "@/components/admin-shell";
import { ProjectManager } from "@/components/admin/project-manager";
import { adminUi } from "@/components/admin/admin-ui";

export default async function AdminProjects() {
  await requireAdmin();
  return (
    <AdminShell>
      <header className={adminUi.header}><p className={adminUi.kicker}>/admin/projects</p><h1 className={adminUi.title}>Projects</h1></header>
      <ProjectManager />
    </AdminShell>
  );
}
