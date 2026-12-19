import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { getProfile, getProjects } from "@/lib/portfolio-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const primaryButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-cyan-300 px-4 text-sm font-semibold text-[#07151b] transition-transform hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none";
const secondaryButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/10 bg-[#111827] px-4 text-sm font-semibold text-slate-100 transition-transform hover:-translate-y-0.5 hover:border-cyan-300/40 hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none";

export async function generateStaticParams() {
  return (await getProjects()).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getProjects()).find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found", robots: { index: false, follow: false } };
  }

  const title = ("metaTitle" in project && project.metaTitle) ? project.metaTitle : `${project.name} — ${project.subtitle}`;
  const description = ("metaDescription" in project && project.metaDescription) ? project.metaDescription : project.description;
  const canonical = ("canonicalUrl" in project && project.canonicalUrl) ? project.canonicalUrl : `/projects/${project.slug}`;
  const keywords = ("keywords" in project && project.keywords?.length)
    ? project.keywords
    : [project.name, ...project.technologies, "Millat Sarker Himel"];
  const ogImage = "ogImage" in project ? project.ogImage : undefined;
  const ogTitle = "ogTitle" in project && project.ogTitle ? project.ogTitle : title;
  const ogDescription = "ogDescription" in project && project.ogDescription ? project.ogDescription : description;
  const twitterTitle = "twitterTitle" in project && project.twitterTitle ? project.twitterTitle : title;
  const twitterDescription = "twitterDescription" in project && project.twitterDescription ? project.twitterDescription : description;
  const twitterImage = "twitterImage" in project ? project.twitterImage : undefined;

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      images: [{ url: ogImage || "/opengraph-image", width: 1200, height: 630, alt: `${project.name} project preview` }],
    },
    twitter: { card: "summary_large_image", title: twitterTitle, description: twitterDescription, images: twitterImage ? [twitterImage] : undefined },
  };
}

export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-[1180px] px-3 pt-8 sm:px-4" aria-busy="true"><p className="text-sm text-slate-400">Loading project…</p></main>}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}

async function ProjectDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const [portfolioProjects, profile] = await Promise.all([getProjects(), getProfile()]);
  const project = portfolioProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://millat-portfolio.vercel.app";
  const defaultProjectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    url: `${baseUrl}/projects/${project.slug}`,
    keywords: project.technologies.join(", "),
    author: {
      "@type": "Person",
      name: "Millat Sarker Himel",
      alternateName: "MD. MILLAT SARKER HIMEL",
      url: baseUrl,
    },
  };
  const projectSchema =
    "jsonLd" in project && project.jsonLd && typeof project.jsonLd === "object"
      ? { "@context": "https://schema.org", ...project.jsonLd }
      : defaultProjectSchema;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main className="mx-auto w-full max-w-[1180px] px-3 pt-8 sm:px-4">
        <Link className="inline-flex items-center gap-2 text-sm text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300" href="/#projects">← Back to Projects</Link>
        <header className="py-10">
          <p className="mb-5 w-fit rounded-full border border-white/10 bg-[#111827] px-3 py-1.5 font-mono text-xs text-slate-400">/projects/{project.slug}</p>
          <h1 className="mb-3 text-[clamp(2.4rem,6vw,4rem)] font-semibold tracking-tight text-slate-100">{project.name}</h1>
          <p className="m-0 max-w-3xl text-lg leading-7 text-slate-400">{project.subtitle}</p>
        </header>

        <div className="grid h-[min(360px,65vw)] min-h-[220px] place-items-start overflow-hidden rounded-xl border border-white/10 bg-[#16202d] p-5 max-[560px]:p-3.5" role="img" aria-label={`${project.name} interface preview`}>
          <div className="h-full w-full overflow-hidden rounded-t-lg border border-slate-300/70 bg-slate-50 shadow-lg shadow-black/30">
            <div className="flex h-7 items-center justify-end gap-1.5 border-b border-slate-200 bg-white px-3"><i className="size-1.5 rounded-full bg-slate-400" /><i className="size-1.5 rounded-full bg-slate-400" /><i className="size-1.5 rounded-full bg-slate-400" /></div>
            <div className="grid h-[calc(100%-28px)] grid-cols-[24%_76%]">
              <aside className="border-r border-slate-200 bg-slate-100" />
              <div className="grid content-start gap-3 bg-slate-50 p-4">
                <b className="h-2 w-2/5 rounded bg-slate-500" /><span className="h-1.5 w-3/4 rounded bg-slate-300" /><span className="h-1.5 w-2/3 rounded bg-slate-300" />
                <div className="mt-1 grid grid-cols-3 gap-2"><i className="h-14 rounded-md bg-slate-200" /><i className="h-14 rounded-md bg-slate-200" /><i className="h-14 rounded-md bg-slate-200" /></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
          <section className="rounded-xl border border-white/10 bg-[#111827] p-5 sm:p-6">
            <h2 className="mb-2 text-base font-semibold text-slate-100">Overview</h2>
            <p className="mb-6 text-sm leading-7 text-slate-400">{project.description}</p>

            <h2 className="mb-2 text-base font-semibold text-slate-100">Problem</h2>
            <p className="mb-6 text-sm leading-7 text-slate-400">{"problem" in project ? project.problem : "This project addresses a practical workflow gap for its target users."}</p>

            <h2 className="mb-2 text-base font-semibold text-slate-100">Solution</h2>
            <p className="m-0 text-sm leading-7 text-slate-400">{"solution" in project ? project.solution : "The platform combines a focused interface with reliable full-stack workflows."}</p>
          </section>

          <aside className="rounded-xl border border-white/10 bg-[#111827] p-5 sm:p-6">
            <h2 className="mb-2 text-base font-semibold text-slate-100">Key Features</h2>
            <ul className="mb-6 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300 marker:text-cyan-300">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>

            <h2 className="mb-3 text-base font-semibold text-slate-100">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">{project.technologies.map((technology) => <span className="rounded-full border border-white/10 bg-[#0b0f17] px-3 py-1.5 text-xs text-slate-300" key={technology}>{technology}</span>)}</div>

            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <a className={`${primaryButton} ${project.liveUrl === "#" ? "cursor-not-allowed opacity-50" : ""}`} href={project.liveUrl === "#" ? undefined : project.liveUrl} aria-disabled={project.liveUrl === "#"}>Live Demo</a>
              <a className={`${secondaryButton} ${project.githubUrl === "#" ? "cursor-not-allowed opacity-50" : ""}`} href={project.githubUrl === "#" ? undefined : project.githubUrl} aria-disabled={project.githubUrl === "#"}>GitHub</a>
            </div>
          </aside>
        </div>

        <footer className="my-8 border-t border-white/10 py-6 text-sm">
          <a className="text-cyan-300 hover:text-cyan-200" href={`mailto:${profile.email}`}>Interested in this project? Let&apos;s talk</a>
        </footer>
      </main>
    </>
  );
}
