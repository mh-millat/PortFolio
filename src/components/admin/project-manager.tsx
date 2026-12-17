"use client";

import { useEffect, useState } from "react";
import { adminUi } from "@/components/admin/admin-ui";
import { showConfirmAlert, showErrorAlert, showSuccessAlert } from "@/lib/alerts";

type Project = {
  id?: string; name: string; slug: string; subtitle: string; description: string;
  technologies: string[]; features: string[]; liveUrl: string; githubUrl: string;
  imageUrl?: string; featured: boolean; published: boolean; order: number;
  metaTitle?: string; metaDescription?: string; keywords: string[]; canonicalUrl?: string;
  ogTitle?: string; ogDescription?: string; ogImage?: string;
  twitterTitle?: string; twitterDescription?: string; twitterImage?: string;
  jsonLd?: unknown;
  sitemapInclude: boolean; sitemapPriority: number;
};

const blank: Project = {
  name: "", slug: "", subtitle: "", description: "", technologies: [], features: [],
  liveUrl: "#", githubUrl: "#", featured: true, published: true, order: 0,
  keywords: [], sitemapInclude: true, sitemapPriority: 0.8,
  jsonLd: {},
};

export function ProjectManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [draft, setDraft] = useState<Project>(blank);
  const [editing, setEditing] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [jsonLdText, setJsonLdText] = useState("{}");

  async function load() {
    const response = await fetch("/api/admin/projects");
    if (response.ok) setProjects((await response.json()).projects || []);
  }

  useEffect(() => { void (async () => { await load(); })(); }, []);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setFeedback("");
    let jsonLd: unknown;
    try {
      jsonLd = JSON.parse(jsonLdText);
    } catch {
      setFeedback("Project JSON-LD must be valid JSON.");
      return;
    }
    const isEditing = editing;
    let response: Response;
    try {
      response = await fetch("/api/admin/projects", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, jsonLd }),
      });
    } catch {
      const message = "Could not save this project. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Project save failed", message);
      return;
    }
    if (response.ok) {
      setDraft(blank);
      setJsonLdText("{}");
      setEditing(false);
      setFormOpen(false);
      setFeedback("Project saved.");
      await load();
      await showSuccessAlert(isEditing ? "Project updated" : "Project created");
    } else {
      const message = "Could not save this project. Check the fields and database connection.";
      setFeedback(message);
      await showErrorAlert("Project save failed", message);
    }
  }

  async function remove(project: Project) {
    if (!project.id || !(await showConfirmAlert(`Delete ${project.name}?`, "This action cannot be undone.", "Delete"))) return;
    try {
      const response = await fetch("/api/admin/projects", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: project.id, slug: project.slug }) });
      if (response.ok) {
        await load();
        await showSuccessAlert("Project deleted");
      } else {
        const message = "Could not delete the project.";
        setFeedback(message);
        await showErrorAlert("Project deletion failed", message);
      }
    } catch {
      const message = "Could not delete the project. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Project deletion failed", message);
    }
  }

  function edit(project: Project) {
    setDraft({
      ...project,
      imageUrl: project.imageUrl || "",
      metaTitle: project.metaTitle || "",
      metaDescription: project.metaDescription || "",
      canonicalUrl: project.canonicalUrl || "",
      ogTitle: project.ogTitle || "",
      ogDescription: project.ogDescription || "",
      ogImage: project.ogImage || "",
      twitterTitle: project.twitterTitle || "",
      twitterDescription: project.twitterDescription || "",
      twitterImage: project.twitterImage || "",
      jsonLd: project.jsonLd || {},
    });
    setJsonLdText(JSON.stringify(project.jsonLd || {}, null, 2));
    setEditing(true);
    setFeedback("");
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function toggle(project: Project, key: "featured" | "published") {
    if (!project.id) return;
    const updated = {
      ...project,
      imageUrl: project.imageUrl || "",
      metaTitle: project.metaTitle || "",
      metaDescription: project.metaDescription || "",
      canonicalUrl: project.canonicalUrl || "",
      ogTitle: project.ogTitle || "",
      ogDescription: project.ogDescription || "",
      ogImage: project.ogImage || "",
      twitterTitle: project.twitterTitle || "",
      twitterDescription: project.twitterDescription || "",
      twitterImage: project.twitterImage || "",
      [key]: !project[key],
    };
    try {
      const response = await fetch("/api/admin/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (response.ok) {
        await load();
        await showSuccessAlert("Project updated", `${key === "featured" ? "Featured" : "Publication"} status changed.`);
      } else {
        const message = `Could not update ${key} status.`;
        setFeedback(message);
        await showErrorAlert("Project update failed", message);
      }
    } catch {
      const message = `Could not update ${key} status. Check the connection and try again.`;
      setFeedback(message);
      await showErrorAlert("Project update failed", message);
    }
  }

  function field(key: keyof Project, value: string | boolean | number | string[]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="grid gap-4">
      <div className={adminUi.toolbar}>
        <p className={adminUi.toolbarText}>Manage project content, publication status, and search metadata.</p>
        <button className={adminUi.primaryButton} type="button" onClick={() => {
          if (formOpen && !editing) {
            setFormOpen(false);
          } else {
            setDraft(blank);
            setJsonLdText("{}");
            setEditing(false);
            setFeedback("");
            setFormOpen(true);
          }
        }}>{formOpen && !editing ? "Close form" : "+ Add New"}</button>
      </div>
      {feedback && <p className={adminUi.feedback} role="status">{feedback}</p>}
      {formOpen && <form className={`${adminUi.card} ${adminUi.formCard}`} onSubmit={save}>
        <div className={adminUi.recordHeading}>
          <div><p className={adminUi.recordKicker}>{editing ? "EDIT RECORD" : "NEW RECORD"}</p><h2 className={adminUi.recordTitle}>{editing ? `Edit ${draft.name}` : "Add project"}</h2></div>
          <button type="button" className={adminUi.textButton} onClick={() => { setFormOpen(false); setEditing(false); setDraft(blank); }}>Cancel</button>
        </div>
        <div className={adminUi.fields}>
          <label className={adminUi.fieldLabel}>Name<input className={adminUi.input} value={draft.name} onChange={(event) => field("name", event.target.value)} required /></label>
          <label className={adminUi.fieldLabel}>Slug<input className={adminUi.input} value={draft.slug} onChange={(event) => field("slug", event.target.value)} pattern="[a-z0-9-]+" required /></label>
          <label className={adminUi.fieldLabel}>Subtitle<input className={adminUi.input} value={draft.subtitle} onChange={(event) => field("subtitle", event.target.value)} required /></label>
          <label className={adminUi.fieldLabel}>Live URL<input className={adminUi.input} value={draft.liveUrl} onChange={(event) => field("liveUrl", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>GitHub URL<input className={adminUi.input} value={draft.githubUrl} onChange={(event) => field("githubUrl", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Order<input className={adminUi.input} type="number" value={draft.order} onChange={(event) => field("order", Number(event.target.value))} /></label>
          <label className={`${adminUi.fieldLabel} ${adminUi.fullField}`}>Description<textarea className={adminUi.textarea} value={draft.description} onChange={(event) => field("description", event.target.value)} required /></label>
          <label className={`${adminUi.fieldLabel} ${adminUi.fullField}`}>Technologies (comma-separated)<input className={adminUi.input} value={draft.technologies.join(",")} onChange={(event) => field("technologies", event.target.value.split(",").map((v) => v.trim()).filter(Boolean))} /></label>
          <label className={`${adminUi.fieldLabel} ${adminUi.fullField}`}>Features (one per line)<textarea className={adminUi.textarea} value={draft.features.join("\n")} onChange={(event) => field("features", event.target.value.split("\n").filter(Boolean))} /></label>
          <label className={adminUi.fieldLabel}>Meta Title<input className={adminUi.input} value={draft.metaTitle || ""} onChange={(event) => field("metaTitle", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Meta Description<input className={adminUi.input} value={draft.metaDescription || ""} onChange={(event) => field("metaDescription", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Keywords (comma-separated)<input className={adminUi.input} value={(draft.keywords || []).join(",")} onChange={(event) => field("keywords", event.target.value.split(",").map((v) => v.trim()).filter(Boolean))} /></label>
          <label className={adminUi.fieldLabel}>Canonical URL<input className={adminUi.input} value={draft.canonicalUrl || ""} onChange={(event) => field("canonicalUrl", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>OG Image URL<input className={adminUi.input} value={draft.ogImage || ""} onChange={(event) => field("ogImage", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>OG Title<input className={adminUi.input} value={draft.ogTitle || ""} onChange={(event) => field("ogTitle", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>OG Description<input className={adminUi.input} value={draft.ogDescription || ""} onChange={(event) => field("ogDescription", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Twitter Title<input className={adminUi.input} value={draft.twitterTitle || ""} onChange={(event) => field("twitterTitle", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Twitter Description<input className={adminUi.input} value={draft.twitterDescription || ""} onChange={(event) => field("twitterDescription", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Twitter Image URL<input className={adminUi.input} value={draft.twitterImage || ""} onChange={(event) => field("twitterImage", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Sitemap Priority<input className={adminUi.input} type="number" min="0" max="1" step="0.1" value={draft.sitemapPriority} onChange={(event) => field("sitemapPriority", Number(event.target.value))} /></label>
          <label className={`${adminUi.fieldLabel} ${adminUi.fullField}`}>Project JSON-LD<textarea className={`${adminUi.textarea} ${adminUi.jsonEditor} min-h-44`} value={jsonLdText} spellCheck={false} onChange={(event) => setJsonLdText(event.target.value)} /></label>
          <label className={adminUi.checkLabel}><input className={adminUi.checkbox} type="checkbox" checked={draft.featured} onChange={(event) => field("featured", event.target.checked)} /> Featured</label>
          <label className={adminUi.checkLabel}><input className={adminUi.checkbox} type="checkbox" checked={draft.published} onChange={(event) => field("published", event.target.checked)} /> Published</label>
          <label className={adminUi.checkLabel}><input className={adminUi.checkbox} type="checkbox" checked={draft.sitemapInclude} onChange={(event) => field("sitemapInclude", event.target.checked)} /> Include in sitemap</label>
        </div>
        <div className={adminUi.actions}><button className={adminUi.primaryButton} type="submit">{editing ? "Save Changes" : "Create Project"}</button></div>
      </form>}
      <div className={adminUi.grid}>
        {projects.map((project) => (
          <article className={adminUi.record} key={project.id || project.slug}>
            <div className={adminUi.recordHeading}>
              <div><p className={adminUi.recordKicker}>/{project.slug}</p><h2 className={adminUi.recordTitle}>{project.name}</h2></div>
              <span className={`${adminUi.badge} ${project.published ? adminUi.liveBadge : adminUi.draftBadge}`}>{project.published ? "Published" : "Draft"}</span>
            </div>
            <p className={adminUi.summary}>{project.subtitle}</p>
            <p className={adminUi.description}>{project.description}</p>
            <div className={adminUi.meta}><span>Order {project.order}</span><span>{project.technologies.slice(0, 3).join(" · ")}</span></div>
            <div className={adminUi.badges}>
              {project.featured && <span className={`${adminUi.badge} ${adminUi.featuredBadge}`}>Featured</span>}
              <span className={adminUi.badge}>{project.sitemapInclude ? "In sitemap" : "Hidden from sitemap"}</span>
            </div>
            <div className={adminUi.recordActions}>
              <button type="button" className={adminUi.secondaryButton} onClick={() => edit(project)}>Edit</button>
              <button type="button" className={adminUi.secondaryButton} onClick={() => toggle(project, "featured")}>{project.featured ? "Unfeature" : "Feature"}</button>
              <button type="button" className={adminUi.secondaryButton} onClick={() => toggle(project, "published")}>{project.published ? "Unpublish" : "Publish"}</button>
              <button type="button" className={adminUi.dangerButton} onClick={() => remove(project)}>Delete</button>
            </div>
          </article>
        ))}
        {!projects.length && <div className={adminUi.empty}>No projects yet. Add one to get started.</div>}
      </div>
    </div>
  );
}
