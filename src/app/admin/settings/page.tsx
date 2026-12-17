"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { adminUi } from "@/components/admin/admin-ui";
import { showErrorAlert, showSuccessAlert } from "@/lib/alerts";

type Profile = { id?: string; name: string; alternateName: string; role: string; location: string; email: string; phone: string; portraitUrl: string; resumeUrl: string; githubUrl: string; linkedinUrl: string; instagramUrl: string; twitterUrl: string; stats: unknown };

const defaultPortraitUrl = "/images/portrait.jpg";

export default function AdminSettings() {
  const [data, setData] = useState<Profile | null>(null);

  useEffect(() => {
    fetch("/api/admin/settings").then(async (response) => {
      if (response.ok) {
        const result: { item: Profile | null } = await response.json();
        const item = result.item;
        if (item) setData({ ...item, portraitUrl: item.portraitUrl || defaultPortraitUrl });
      }
    });
  }, []);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!data) return;
    const updated = { ...data, portraitUrl: data.portraitUrl || defaultPortraitUrl };
    setData(updated);
    try {
      const response = await fetch("/api/admin/settings", { method: data.id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(updated) });
      if (!response.ok) {
        await showErrorAlert("Settings save failed", "Could not save profile settings. Check the database connection.");
        return;
      }
      await showSuccessAlert("Settings saved", "Profile settings have been updated.");
    } catch {
      await showErrorAlert("Settings save failed", "Could not save profile settings. Check the connection and try again.");
    }
  }

  if (!data) return <AdminShell><main className={adminUi.card}>Loading settings… or configure DATABASE_URL.</main></AdminShell>;

  const field = (key: keyof Profile, value: string) => setData({ ...data, [key]: value });

  return (
    <AdminShell>
      <header className={adminUi.header}><p className={adminUi.kicker}>/admin/settings</p><h1 className={adminUi.title}>Profile Settings</h1></header>
      <form className={`${adminUi.card} grid gap-5`} onSubmit={save}>
        <div className={adminUi.fields}>
          <label className={adminUi.fieldLabel}>Name<input className={adminUi.input} value={data.name || ""} onChange={(event) => field("name", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Alternate Name<input className={adminUi.input} value={data.alternateName || ""} onChange={(event) => field("alternateName", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Role<input className={adminUi.input} value={data.role || ""} onChange={(event) => field("role", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Location<input className={adminUi.input} value={data.location || ""} onChange={(event) => field("location", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Email<input className={adminUi.input} value={data.email || ""} onChange={(event) => field("email", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Phone<input className={adminUi.input} value={data.phone || ""} onChange={(event) => field("phone", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Portrait URL<input className={adminUi.input} value={data.portraitUrl || defaultPortraitUrl} onChange={(event) => field("portraitUrl", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Resume URL<input className={adminUi.input} value={data.resumeUrl || ""} onChange={(event) => field("resumeUrl", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>GitHub<input className={adminUi.input} value={data.githubUrl || ""} onChange={(event) => field("githubUrl", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>LinkedIn<input className={adminUi.input} value={data.linkedinUrl || ""} onChange={(event) => field("linkedinUrl", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Instagram<input className={adminUi.input} value={data.instagramUrl || ""} onChange={(event) => field("instagramUrl", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Twitter / X<input className={adminUi.input} value={data.twitterUrl || ""} onChange={(event) => field("twitterUrl", event.target.value)} /></label>
        </div>
        <button className={adminUi.primaryButton} type="submit">Save settings</button>
      </form>
    </AdminShell>
  );
}
