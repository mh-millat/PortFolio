"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { adminUi } from "@/components/admin/admin-ui";
import { showConfirmAlert, showErrorAlert, showSuccessAlert } from "@/lib/alerts";

type Item = { id?: string; role: string; organization: string; location: string; startDate: string; endDate: string; description: string; highlights: string[]; order: number; published: boolean };
type Education = { id?: string; title: string; institution: string; period: string; order: number; published: boolean };

export default function AdminExperience() {
  const [items, setItems] = useState<Item[]>([]);
  const [draft, setDraft] = useState<Item>({ role: "", organization: "", location: "", startDate: "", endDate: "", description: "", highlights: [], order: 0, published: true });
  const [education, setEducation] = useState<Education[]>([]);
  const [educationDraft, setEducationDraft] = useState<Education>({ title: "", institution: "", period: "", order: 0, published: true });
  const [formOpen, setFormOpen] = useState(false);
  const [educationFormOpen, setEducationFormOpen] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function load() {
    const response = await fetch("/api/admin/experience");
    if (response.ok) {
      const result = await response.json();
      setItems((result.items || []).map((item: Item) => ({ ...item, highlights: item.highlights || [] })));
    }
  }
  async function loadEducation() { const response = await fetch("/api/admin/education"); if (response.ok) setEducation((await response.json()).items || []); }
  useEffect(() => { void (async () => { await Promise.all([load(), loadEducation()]); })(); }, []);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const isEditing = Boolean(draft.id);
    let response: Response;
    try {
      response = await fetch("/api/admin/experience", { method: isEditing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draft) });
    } catch {
      const message = "Could not save this experience. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Experience save failed", message);
      return;
    }
    if (!response.ok) {
      const message = "Could not save this experience. Check the database connection.";
      setFeedback(message);
      await showErrorAlert("Experience save failed", message);
      return;
    }
    setDraft({ role: "", organization: "", location: "", startDate: "", endDate: "", description: "", highlights: [], order: 0, published: true });
    setFormOpen(false);
    setFeedback("Experience saved.");
    await load();
    await showSuccessAlert(isEditing ? "Experience updated" : "Experience created");
  }

  async function remove(id?: string) {
    if (!id || !(await showConfirmAlert("Delete this experience?", "This action cannot be undone.", "Delete"))) return;
    try {
      const response = await fetch("/api/admin/experience", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
      if (response.ok) {
        await load();
        await showSuccessAlert("Experience deleted");
      } else {
        const message = "Could not delete the experience.";
        setFeedback(message);
        await showErrorAlert("Experience deletion failed", message);
      }
    } catch {
      const message = "Could not delete the experience. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Experience deletion failed", message);
    }
  }

  async function saveEducation(event: React.FormEvent) {
    event.preventDefault();
    const isEditing = Boolean(educationDraft.id);
    let response: Response;
    try {
      response = await fetch("/api/admin/education", { method: isEditing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(educationDraft) });
    } catch {
      const message = "Could not save this education record. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Education save failed", message);
      return;
    }
    if (!response.ok) {
      const message = "Could not save this education record.";
      setFeedback(message);
      await showErrorAlert("Education save failed", message);
      return;
    }
    setEducationDraft({ title: "", institution: "", period: "", order: 0, published: true });
    setEducationFormOpen(false);
    setFeedback("Education saved.");
    await loadEducation();
    await showSuccessAlert(isEditing ? "Education updated" : "Education created");
  }

  async function removeEducation(id?: string) {
    if (!id || !(await showConfirmAlert("Delete this education record?", "This action cannot be undone.", "Delete"))) return;
    try {
      const response = await fetch("/api/admin/education", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
      if (response.ok) {
        await loadEducation();
        await showSuccessAlert("Education record deleted");
      } else {
        const message = "Could not delete this education record.";
        setFeedback(message);
        await showErrorAlert("Education deletion failed", message);
      }
    } catch {
      const message = "Could not delete this education record. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Education deletion failed", message);
    }
  }

  async function toggleExperience(item: Item) {
    if (!item.id) return;
    try {
      const response = await fetch("/api/admin/experience", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...item, published: !item.published }) });
      if (response.ok) {
        await load();
        await showSuccessAlert("Experience visibility updated");
      } else {
        const message = "Could not update experience visibility.";
        setFeedback(message);
        await showErrorAlert("Experience update failed", message);
      }
    } catch {
      const message = "Could not update experience visibility. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Experience update failed", message);
    }
  }

  async function toggleEducation(item: Education) {
    if (!item.id) return;
    try {
      const response = await fetch("/api/admin/education", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...item, published: !item.published }) });
      if (response.ok) {
        await loadEducation();
        await showSuccessAlert("Education visibility updated");
      } else {
        const message = "Could not update education visibility.";
        setFeedback(message);
        await showErrorAlert("Education update failed", message);
      }
    } catch {
      const message = "Could not update education visibility. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Education update failed", message);
    }
  }

  return (
    <AdminShell>
      <header className={adminUi.header}><p className={adminUi.kicker}>/admin/experience</p><h1 className={adminUi.title}>Experience & Education</h1></header>
      <section className={adminUi.section}>
      <div className={adminUi.toolbar}><p className={adminUi.toolbarText}>Highlight professional experience and training.</p><button className={adminUi.primaryButton} type="button" onClick={() => {
        if (formOpen && !draft.id) setFormOpen(false);
        else { setDraft({ role: "", organization: "", location: "", startDate: "", endDate: "", description: "", highlights: [], order: items.length, published: true }); setFormOpen(true); }
      }}>{formOpen && !draft.id ? "Close form" : "+ Add Experience"}</button></div>
      {feedback && <p className={adminUi.feedback} role="status">{feedback}</p>}
      {formOpen && <form className={`${adminUi.card} ${adminUi.formCard}`} onSubmit={save}>
        <div className={adminUi.recordHeading}><div><p className={adminUi.recordKicker}>{draft.id ? "EDIT EXPERIENCE" : "NEW EXPERIENCE"}</p><h2 className={adminUi.recordTitle}>{draft.id ? `Edit ${draft.role}` : "Add experience"}</h2></div><button className={adminUi.textButton} type="button" onClick={() => setFormOpen(false)}>Cancel</button></div>
        <div className={adminUi.fields}>
          <label className={adminUi.fieldLabel}>Role<input className={adminUi.input} value={draft.role} onChange={(event) => setDraft({ ...draft, role: event.target.value })} required /></label>
          <label className={adminUi.fieldLabel}>Organization<input className={adminUi.input} value={draft.organization} onChange={(event) => setDraft({ ...draft, organization: event.target.value })} required /></label>
          <label className={adminUi.fieldLabel}>Location<input className={adminUi.input} value={draft.location} onChange={(event) => setDraft({ ...draft, location: event.target.value })} /></label>
          <label className={adminUi.fieldLabel}>Start<input className={adminUi.input} value={draft.startDate} onChange={(event) => setDraft({ ...draft, startDate: event.target.value })} /></label>
          <label className={adminUi.fieldLabel}>End<input className={adminUi.input} value={draft.endDate} onChange={(event) => setDraft({ ...draft, endDate: event.target.value })} /></label>
          <label className={adminUi.fieldLabel}>Order<input className={adminUi.input} type="number" value={draft.order} onChange={(event) => setDraft({ ...draft, order: Number(event.target.value) })} /></label>
          <label className={`${adminUi.fieldLabel} ${adminUi.fullField}`}>Highlights / badges<input className={adminUi.input} value={draft.highlights.join(", ")} onChange={(event) => setDraft({ ...draft, highlights: event.target.value.split(",").map((value) => value.trim()).filter(Boolean) })} placeholder="Node.js, Express.js, MongoDB" /></label>
          <label className={`${adminUi.fieldLabel} ${adminUi.fullField}`}>Description<textarea className={adminUi.textarea} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} required /></label>
        </div>
        <div className={adminUi.actions}><button className={adminUi.primaryButton} type="submit">{draft.id ? "Save Changes" : "Create Experience"}</button></div>
      </form>}
      <div className={adminUi.grid}>{items.map((item) => <article className={adminUi.record} key={item.id}>
        <div className={adminUi.recordHeading}><div><p className={adminUi.recordKicker}>{item.organization}</p><h2 className={adminUi.recordTitle}>{item.role}</h2></div><span className={`${adminUi.badge} ${item.published ? adminUi.liveBadge : adminUi.draftBadge}`}>{item.published ? "Published" : "Draft"}</span></div>
        <p className={adminUi.summary}>{item.location} · {item.startDate} – {item.endDate}</p><p className={adminUi.description}>{item.description}</p>
        {!!item.highlights.length && <div className={adminUi.badges}>{item.highlights.map((highlight) => <span className={adminUi.badge} key={highlight}>{highlight}</span>)}</div>}
        <div className={`${adminUi.meta} mt-3`}><span>Display order {item.order}</span></div>
        <div className={adminUi.recordActions}><button className={adminUi.secondaryButton} type="button" onClick={() => { setDraft(item); setFormOpen(true); }}>Edit</button><button className={adminUi.secondaryButton} type="button" onClick={() => toggleExperience(item)}>{item.published ? "Hide" : "Publish"}</button><button className={adminUi.dangerButton} type="button" onClick={() => remove(item.id)}>Delete</button></div>
      </article>)}{!items.length && <div className={adminUi.empty}>No saved experience records yet.</div>}</div>
      </section>
      <section className={adminUi.section}>
      <div className={adminUi.toolbar}><div><h2 className={adminUi.toolbarTitle}>Education</h2><p className={adminUi.toolbarText}>Keep academic credentials current.</p></div><button className={adminUi.primaryButton} type="button" onClick={() => {
        if (educationFormOpen && !educationDraft.id) setEducationFormOpen(false);
        else { setEducationDraft({ title: "", institution: "", period: "", order: education.length, published: true }); setEducationFormOpen(true); }
      }}>{educationFormOpen && !educationDraft.id ? "Close form" : "+ Add Education"}</button></div>
      {educationFormOpen && <form className={`${adminUi.card} ${adminUi.formCard}`} onSubmit={saveEducation}>
        <div className={adminUi.recordHeading}><div><p className={adminUi.recordKicker}>{educationDraft.id ? "EDIT EDUCATION" : "NEW EDUCATION"}</p><h2 className={adminUi.recordTitle}>{educationDraft.id ? "Edit education" : "Add education"}</h2></div><button className={adminUi.textButton} type="button" onClick={() => setEducationFormOpen(false)}>Cancel</button></div>
        <div className={adminUi.fields}>
          <label className={adminUi.fieldLabel}>Title<input className={adminUi.input} value={educationDraft.title} onChange={(event) => setEducationDraft({ ...educationDraft, title: event.target.value })} required /></label>
          <label className={adminUi.fieldLabel}>Institution<input className={adminUi.input} value={educationDraft.institution} onChange={(event) => setEducationDraft({ ...educationDraft, institution: event.target.value })} required /></label>
          <label className={adminUi.fieldLabel}>Session / passing year and board details<input className={adminUi.input} value={educationDraft.period} onChange={(event) => setEducationDraft({ ...educationDraft, period: event.target.value })} /></label>
          <label className={adminUi.fieldLabel}>Order<input className={adminUi.input} type="number" value={educationDraft.order} onChange={(event) => setEducationDraft({ ...educationDraft, order: Number(event.target.value) })} /></label>
        </div>
        <div className={adminUi.actions}><button className={adminUi.primaryButton} type="submit">{educationDraft.id ? "Save Changes" : "Create Education"}</button></div>
      </form>}
      <div className={adminUi.grid}>{education.map((item) => <article className={adminUi.record} key={item.id}>
        <div className={adminUi.recordHeading}><h2 className={adminUi.recordTitle}>{item.title}</h2><span className={`${adminUi.badge} ${item.published ? adminUi.liveBadge : adminUi.draftBadge}`}>{item.published ? "Published" : "Draft"}</span></div>
        <p className={adminUi.summary}>{item.institution}</p><div className={adminUi.meta}><span>{item.period}</span><span>Order {item.order}</span></div>
        <div className={adminUi.recordActions}><button className={adminUi.secondaryButton} type="button" onClick={() => { setEducationDraft(item); setEducationFormOpen(true); }}>Edit</button><button className={adminUi.secondaryButton} type="button" onClick={() => toggleEducation(item)}>{item.published ? "Hide" : "Publish"}</button><button className={adminUi.dangerButton} type="button" onClick={() => removeEducation(item.id)}>Delete</button></div>
      </article>)}{!education.length && <div className={adminUi.empty}>No education records yet.</div>}</div>
      </section>
    </AdminShell>
  );
}
