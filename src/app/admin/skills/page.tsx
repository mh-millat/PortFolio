"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { adminUi } from "@/components/admin/admin-ui";
import { showConfirmAlert, showErrorAlert, showSuccessAlert } from "@/lib/alerts";

type Item = { id?: string; name: string; category: string; order: number; published: boolean };

export default function AdminSkills() {
  const [items, setItems] = useState<Item[]>([]);
  const [draft, setDraft] = useState<Item>({ name: "", category: "Frontend", order: 0, published: true });
  const [formOpen, setFormOpen] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function load() { const response = await fetch("/api/admin/skills"); if (response.ok) setItems((await response.json()).items || []); }
  useEffect(() => {
    let active = true;
    fetch("/api/admin/skills").then(async (response) => {
      if (response.ok && active) setItems((await response.json()).items || []);
    });
    return () => { active = false; };
  }, []);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const isEditing = Boolean(draft.id);
    let response: Response;
    try {
      response = await fetch("/api/admin/skills", { method: isEditing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draft) });
    } catch {
      const message = "Could not save this skill. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Skill save failed", message);
      return;
    }
    if (!response.ok) {
      const message = "Could not save this skill. Check the database connection.";
      setFeedback(message);
      await showErrorAlert("Skill save failed", message);
      return;
    }
    setDraft({ name: "", category: "Frontend", order: 0, published: true });
    setFormOpen(false);
    setFeedback("Skill saved.");
    await load();
    await showSuccessAlert(isEditing ? "Skill updated" : "Skill created");
  }

  async function remove(id?: string) {
    if (!id || !(await showConfirmAlert("Delete this skill?", "This action cannot be undone.", "Delete"))) return;
    try {
      const response = await fetch("/api/admin/skills", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
      if (response.ok) {
        await load();
        await showSuccessAlert("Skill deleted");
      } else {
        const message = "Could not delete the skill.";
        setFeedback(message);
        await showErrorAlert("Skill deletion failed", message);
      }
    } catch {
      const message = "Could not delete the skill. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Skill deletion failed", message);
    }
  }

  async function togglePublished(item: Item) {
    if (!item.id) return;
    try {
      const response = await fetch("/api/admin/skills", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...item, published: !item.published }) });
      if (response.ok) {
        await load();
        await showSuccessAlert("Skill visibility updated");
      } else {
        const message = "Could not update skill visibility.";
        setFeedback(message);
        await showErrorAlert("Skill update failed", message);
      }
    } catch {
      const message = "Could not update skill visibility. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Skill update failed", message);
    }
  }

  return (
    <AdminShell>
      <header className={adminUi.header}><p className={adminUi.kicker}>/admin/skills</p><h1 className={adminUi.title}>Skills</h1></header>
      <div className={adminUi.toolbar}><p className={adminUi.toolbarText}>Organize your public skills by category and display order.</p><button className={adminUi.primaryButton} type="button" onClick={() => {
        if (formOpen && !draft.id) setFormOpen(false);
        else { setDraft({ name: "", category: "Frontend", order: items.length, published: true }); setFormOpen(true); }
      }}>{formOpen && !draft.id ? "Close form" : "+ Add New"}</button></div>
      {feedback && <p className={adminUi.feedback} role="status">{feedback}</p>}
      {formOpen && <form className={`${adminUi.card} ${adminUi.formCard}`} onSubmit={save}>
        <div className={adminUi.recordHeading}><div><p className={adminUi.recordKicker}>{draft.id ? "EDIT SKILL" : "NEW SKILL"}</p><h2 className={adminUi.recordTitle}>{draft.id ? `Edit ${draft.name}` : "Add skill"}</h2></div><button className={adminUi.textButton} type="button" onClick={() => { setFormOpen(false); setDraft({ name: "", category: "Frontend", order: 0, published: true }); }}>Cancel</button></div>
        <div className={adminUi.fields}>
          <label className={adminUi.fieldLabel}>Skill<input className={adminUi.input} value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} required /></label>
          <label className={adminUi.fieldLabel}>Category<select className={adminUi.select} value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })}><option>Frontend</option><option>Backend & DB</option><option>Tools & Deployment</option></select></label>
          <label className={adminUi.fieldLabel}>Display order<input className={adminUi.input} type="number" value={draft.order} onChange={(event) => setDraft({ ...draft, order: Number(event.target.value) })} /></label>
          <label className={adminUi.checkLabel}><input className={adminUi.checkbox} type="checkbox" checked={draft.published} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} /> Published</label>
        </div>
        <div className={adminUi.actions}><button className={adminUi.primaryButton} type="submit">{draft.id ? "Save Changes" : "Create Skill"}</button></div>
      </form>}
      <div className={adminUi.grid}>{items.map((item) => <article className={adminUi.record} key={item.id}>
        <div className={adminUi.recordHeading}><h2 className={adminUi.recordTitle}>{item.name}</h2><span className={`${adminUi.badge} ${item.published ? adminUi.liveBadge : adminUi.draftBadge}`}>{item.published ? "Published" : "Draft"}</span></div>
        <p className={adminUi.summary}>{item.category}</p><div className={adminUi.meta}><span>Display order {item.order}</span></div>
        <div className={adminUi.recordActions}><button className={adminUi.secondaryButton} type="button" onClick={() => { setDraft(item); setFormOpen(true); }}>Edit</button><button className={adminUi.secondaryButton} type="button" onClick={() => togglePublished(item)}>{item.published ? "Hide" : "Publish"}</button><button className={adminUi.dangerButton} type="button" onClick={() => remove(item.id)}>Delete</button></div>
      </article>)}
      {!items.length && <div className={adminUi.empty}>No saved skills. Configure the database and seed the starter data.</div>}</div>
    </AdminShell>
  );
}
