"use client";

import { FormEvent, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { adminUi } from "@/components/admin/admin-ui";
import { showErrorAlert, showSuccessAlert } from "@/lib/alerts";

type SeoData = {
  id?: string;
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  sitemapInclude: boolean;
  sitemapPriority: number;
  googleVerification: string;
  bingVerification: string;
  personJsonLd: Record<string, unknown>;
  customJsonLd: unknown;
};

const initialData: SeoData = {
  title: "", description: "", keywords: [], canonicalUrl: "",
  ogTitle: "", ogDescription: "", ogImage: "",
  twitterTitle: "", twitterDescription: "", twitterImage: "",
  robotsIndex: true, robotsFollow: true, sitemapInclude: true, sitemapPriority: 1,
  googleVerification: "", bingVerification: "",
  personJsonLd: {
    "@type": "Person",
    name: "Millat Sarker Himel",
    alternateName: "MD. MILLAT SARKER HIMEL",
    jobTitle: "Full-Stack / MERN Stack Developer",
  },
  customJsonLd: {},
};

type Group = "core" | "social" | "crawl" | "schema";

function toSeoData(value: Partial<SeoData> | null): SeoData {
  return {
    ...initialData,
    ...value,
    keywords: value?.keywords || [],
    personJsonLd: value?.personJsonLd || initialData.personJsonLd,
    customJsonLd: value?.customJsonLd || {},
  };
}

export default function AdminSeo() {
  const [data, setData] = useState<SeoData>(initialData);
  const [editing, setEditing] = useState<Group | null>(null);
  const [feedback, setFeedback] = useState<{ group: Group; type: "success" | "error"; message: string } | null>(null);
  const [customJsonText, setCustomJsonText] = useState("{}");

  useEffect(() => {
    void (async () => {
      try {
        const response = await fetch("/api/admin/seo");
        if (response.ok) {
          const result = await response.json();
          const seo = toSeoData(result.seo);
          setData(seo);
          setCustomJsonText(JSON.stringify(seo.customJsonLd, null, 2));
        }
      } catch {
        setFeedback({ group: "core", type: "error", message: "Could not load SEO settings." });
      }
    })();
  }, []);

  function field(key: keyof SeoData, value: unknown) {
    setData((current) => ({ ...current, [key]: value }));
  }

  function personField(key: string, value: string) {
    setData((current) => ({ ...current, personJsonLd: { ...current.personJsonLd, "@context": "https://schema.org", "@type": "Person", [key]: value } }));
  }

  function startEdit(group: Group) {
    setEditing(group);
    setFeedback(null);
    if (group === "schema") setCustomJsonText(JSON.stringify(data.customJsonLd || {}, null, 2));
  }

  async function save(event: FormEvent<HTMLFormElement>, group: Group) {
    event.preventDefault();
    setFeedback(null);

    let customJsonLd = data.customJsonLd;
    if (group === "schema") {
      try {
        customJsonLd = JSON.parse(customJsonText);
      } catch {
        setFeedback({ group, type: "error", message: "Custom JSON-LD must be valid JSON." });
        return;
      }
    }

    const payload = {
      ...data,
      customJsonLd,
      personJsonLd: {
        ...data.personJsonLd,
        "@context": "https://schema.org",
        "@type": "Person",
      },
    };

    try {
      const response = await fetch("/api/admin/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error || "SEO settings could not be saved.");
      }
      const result = await response.json();
      setData(toSeoData(result.seo));
      setEditing(null);
      setFeedback({ group, type: "success", message: "Changes saved and public metadata refreshed." });
      await showSuccessAlert("SEO settings saved", "Public metadata has been refreshed.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "SEO settings could not be saved.";
      setFeedback({ group, type: "error", message });
      await showErrorAlert("SEO settings save failed", message);
    }
  }

  function groupCard(group: Group, title: string, description: string, content: React.ReactNode) {
    const isEditing = editing === group;
    return (
      <section className={`${adminUi.seoCard} ${isEditing ? "border-cyan-300/35" : ""}`} key={group}>
        <header className={adminUi.seoHeader}>
          <div><p className={adminUi.recordKicker}>SEO SETTINGS</p><h2 className={adminUi.recordTitle}>{title}</h2><p className={`${adminUi.description} mb-0`}>{description}</p></div>
          {isEditing ? <button className={adminUi.secondaryButton} type="button" onClick={() => setEditing(null)}>Cancel</button> : <button className={adminUi.secondaryButton} type="button" onClick={() => startEdit(group)}>Edit</button>}
        </header>
        {feedback?.group === group && <p className={`${adminUi.feedback} ${feedback.type === "error" ? adminUi.error : ""} px-5 pt-4`} role={feedback.type === "error" ? "alert" : "status"}>{feedback.message}</p>}
        <form className={adminUi.seoContent} onSubmit={(event) => save(event, group)}>
          <fieldset className={adminUi.fieldset} disabled={!isEditing}>{content}</fieldset>
          {isEditing && <div className={`${adminUi.actions} mt-4`}><button className={adminUi.primaryButton} type="submit">Save Changes</button></div>}
        </form>
      </section>
    );
  }

  return (
    <AdminShell>
      <header className={adminUi.header}><p className={adminUi.kicker}>/admin/seo</p><h1 className={adminUi.title}>SEO Manager</h1><p className={adminUi.lede}>Manage how your portfolio appears in search results, social previews, and structured data.</p></header>
      <div className={adminUi.seoStack}>
        {groupCard("core", "Core Search Metadata", "The primary search result title, summary, and preferred URL.", <>
          <label className={adminUi.fieldLabel}>Meta title<span className={adminUi.fieldHint}>Keep the title clear and descriptive for search results.</span><input className={adminUi.input} value={data.title} onChange={(event) => field("title", event.target.value)} maxLength={70} /></label>
          <label className={adminUi.fieldLabel}>Meta description<span className={adminUi.fieldHint}>A concise summary used in search snippets.</span><textarea className={adminUi.textarea} value={data.description} onChange={(event) => field("description", event.target.value)} maxLength={180} /></label>
          <label className={adminUi.fieldLabel}>Keywords<span className={adminUi.fieldHint}>Separate keywords with commas.</span><input className={adminUi.input} value={data.keywords.join(", ")} onChange={(event) => field("keywords", event.target.value.split(",").map((word) => word.trim()).filter(Boolean))} /></label>
          <label className={adminUi.fieldLabel}>Canonical URL<span className={adminUi.fieldHint}>Use a full URL or a path such as /.</span><input className={adminUi.input} value={data.canonicalUrl} onChange={(event) => field("canonicalUrl", event.target.value)} /></label>
        </>)}

        {groupCard("social", "Open Graph & Social Sharing", "Preview and tune cards shared on social networks.", <>
          <label className={adminUi.fieldLabel}>Open Graph title<input className={adminUi.input} value={data.ogTitle} onChange={(event) => field("ogTitle", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Open Graph description<textarea className={adminUi.textarea} value={data.ogDescription} onChange={(event) => field("ogDescription", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Open Graph image URL<span className={adminUi.fieldHint}>Recommended image ratio: 1200 × 630.</span><input className={adminUi.input} type="url" value={data.ogImage} onChange={(event) => field("ogImage", event.target.value)} /></label>
          <div className={`${adminUi.preview} col-span-full`} aria-label="Open Graph image preview" style={data.ogImage ? { backgroundImage: `url("${data.ogImage}")` } : undefined}>
            {!data.ogImage && <span>Default portfolio social image preview</span>}
            {data.ogImage && <span>{data.ogTitle || data.title || "Social preview"}</span>}
          </div>
          <label className={adminUi.fieldLabel}>Twitter title<input className={adminUi.input} value={data.twitterTitle} onChange={(event) => field("twitterTitle", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Twitter description<textarea className={adminUi.textarea} value={data.twitterDescription} onChange={(event) => field("twitterDescription", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Twitter image URL<input className={adminUi.input} type="url" value={data.twitterImage} onChange={(event) => field("twitterImage", event.target.value)} /></label>
        </>)}

        {groupCard("crawl", "Crawling & Indexing", "Control search engine access, sitemap participation, and verification.", <>
          <div className={`${adminUi.toggleGrid} col-span-full`}>
            <label className={adminUi.toggle}><input className={adminUi.checkbox} type="checkbox" checked={data.robotsIndex} onChange={(event) => field("robotsIndex", event.target.checked)} /><span className={adminUi.toggleCopy}><strong className="text-sm text-slate-200">Allow indexing</strong><small className="text-xs leading-5 text-slate-500">Include this site in search results.</small></span></label>
            <label className={adminUi.toggle}><input className={adminUi.checkbox} type="checkbox" checked={data.robotsFollow} onChange={(event) => field("robotsFollow", event.target.checked)} /><span className={adminUi.toggleCopy}><strong className="text-sm text-slate-200">Allow link following</strong><small className="text-xs leading-5 text-slate-500">Permit crawlers to follow page links.</small></span></label>
            <label className={adminUi.toggle}><input className={adminUi.checkbox} type="checkbox" checked={data.sitemapInclude} onChange={(event) => field("sitemapInclude", event.target.checked)} /><span className={adminUi.toggleCopy}><strong className="text-sm text-slate-200">Include homepage in sitemap</strong><small className="text-xs leading-5 text-slate-500">List the homepage in sitemap.xml.</small></span></label>
          </div>
          <label className={adminUi.fieldLabel}>Sitemap priority<span className={adminUi.fieldHint}>Homepage priority from 0.0 to 1.0.</span><input className={adminUi.input} type="number" min="0" max="1" step="0.1" value={data.sitemapPriority} onChange={(event) => field("sitemapPriority", Number(event.target.value))} /></label>
          <label className={adminUi.fieldLabel}>Google Search Console verification<span className={adminUi.fieldHint}>Paste the verification token, not the full meta tag.</span><input className={adminUi.input} value={data.googleVerification} onChange={(event) => field("googleVerification", event.target.value)} /></label>
          <label className={adminUi.fieldLabel}>Bing verification token<input className={adminUi.input} value={data.bingVerification} onChange={(event) => field("bingVerification", event.target.value)} /></label>
        </>)}

        {groupCard("schema", "Structured Data (JSON-LD)", "Structured data helps search engines understand the person and portfolio.", <>
          <div className={`${adminUi.fields} col-span-full`}>
            <label className={adminUi.fieldLabel}>Person name<input className={adminUi.input} value={String(data.personJsonLd.name || "")} onChange={(event) => personField("name", event.target.value)} /></label>
            <label className={adminUi.fieldLabel}>Alternate name<input className={adminUi.input} value={String(data.personJsonLd.alternateName || "")} onChange={(event) => personField("alternateName", event.target.value)} /></label>
            <label className={adminUi.fieldLabel}>Job title<input className={adminUi.input} value={String(data.personJsonLd.jobTitle || "")} onChange={(event) => personField("jobTitle", event.target.value)} /></label>
            <label className={adminUi.fieldLabel}>Profile URL<input className={adminUi.input} value={String(data.personJsonLd.url || "")} onChange={(event) => personField("url", event.target.value)} /></label>
          </div>
          <label className={`${adminUi.fieldLabel} col-span-full`}>Custom JSON-LD<span className={adminUi.fieldHint}>Enter a valid JSON object for additional site-level structured data. Project-specific JSON-LD remains editable with each project.</span><textarea className={`${adminUi.textarea} ${adminUi.jsonEditor} min-h-44`} spellCheck={false} value={customJsonText} onChange={(event) => setCustomJsonText(event.target.value)} /></label>
        </>)}
      </div>
    </AdminShell>
  );
}
