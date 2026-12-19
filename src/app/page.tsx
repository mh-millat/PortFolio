import { Navbar } from "@/components/navbar";
import { ContactForm } from "@/components/contact-form";
import { Portrait } from "@/components/portrait";
import { HeroHeadline } from "@/components/hero-headline";
import { PortfolioIcon, type IconName } from "@/components/portfolio-icon";
import { ScrollReveal } from "@/components/scroll-reveal";
import { getEducation, getExperiences, getProfile, getProjects, getSeoSettings, getSkillGroups } from "@/lib/portfolio-data";

const certifications = [
  {
    title: "Complete Web Development Course",
    issuer: "Programming Hero",
    detail: "Batch 11 · Certificate of completion with excellence",
    image: "/images/certificates/programming-hero.png",
    alt: "Programming Hero Complete Web Development Course certificate, Batch 11",
  },
  {
    title: "Foundation English Test",
    issuer: "British Council",
    detail: "CEFR A2 · 48/80 · 28 March 2024",
    image: "/images/certificates/british-council.jpg",
    alt: "British Council Foundation English Test candidate report, A2, 48 out of 80, dated 28 March 2024",
  },
  {
    title: "Digital Content Creation",
    issuer: "ICT Division / Bangladesh Hi-Tech Park Authority",
    detail: "216-hour course delivered by Digicon Technologies, FIFOTECH and MStudio",
    image: "/images/certificates/digital-content.jpg",
    alt: "Digital Content Creation course certificate issued under Bangladesh Hi-Tech Park Authority",
  },
];

const pageShell = "mx-auto w-full max-w-[1180px] px-3 sm:px-4";
const primaryButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-cyan-300 px-4 text-sm font-semibold text-[#07151b] transition-transform hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none";
const secondaryButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/10 bg-[#111827] px-4 text-sm font-semibold text-slate-100 transition-transform hover:-translate-y-0.5 hover:border-cyan-300/40 hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none";
const iconLink =
  "grid size-11 place-items-center rounded-md border border-white/10 bg-[#111827] text-slate-200 transition-transform hover:-translate-y-0.5 hover:border-cyan-300/40 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none";

export default async function Home() {
  const [profile, projects, skillGroups, experiences, education, seo] = await Promise.all([
    getProfile(), getProjects(), getSkillGroups(), getExperiences(), getEducation(), getSeoSettings(),
  ]);
  const defaultPersonSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Millat Sarker Himel",
    alternateName: "MD. MILLAT SARKER HIMEL",
    jobTitle: "Full-Stack / MERN Stack Developer",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://millat-portfolio.vercel.app",
    address: { "@type": "PostalAddress", addressLocality: "Rangpur", addressCountry: "Bangladesh" },
    sameAs: [profile.githubUrl, profile.instagramUrl, profile.linkedinUrl].filter(Boolean),
  };
  const personSchema =
    seo?.personJsonLd && typeof seo.personJsonLd === "object"
      ? { "@context": "https://schema.org", "@type": "Person", ...seo.personJsonLd }
      : defaultPersonSchema;
  const customJsonLd = seo?.customJsonLd;
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Millat Sarker Himel Portfolio",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://millat-portfolio.vercel.app",
    inLanguage: "en",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }} />
      {customJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(customJsonLd).replace(/</g, "\\u003c") }} />}
      <Navbar />
      <main>
        <section className={`${pageShell} pt-9 sm:pt-12 lg:pt-[76px]`} id="top">
          <div className="grid min-h-[430px] grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] md:gap-[clamp(28px,5vw,68px)]">
            <div className="min-w-0 max-[768px]:grid max-[768px]:justify-items-center max-[768px]:text-center">
              <p className="mb-5 w-fit max-w-full break-words rounded-full border border-white/10 bg-[#111827] px-3 py-1.5 font-mono text-[clamp(0.58rem,1.2vw,0.72rem)] text-slate-400">const developer = {"{"} name: &apos;Millat Sarker Himel&apos;, role: &apos;MERN Stack&apos; {"}"};</p>
              <HeroHeadline />
              <p className="mt-5 max-w-[610px] text-[clamp(0.94rem,1.35vw,1.04rem)] leading-7 text-slate-400 max-[560px]:text-sm max-[560px]:leading-6">Hi, I&apos;m {profile.name} — {profile.role} based in {profile.location}. I craft production-grade, scalable web systems using React, Next.js, Node.js, and MongoDB.</p>
              <div className="mt-6 flex flex-wrap items-center gap-2 max-[768px]:justify-center max-[560px]:grid max-[560px]:w-full max-[560px]:grid-cols-2 max-[560px]:justify-items-center">
                <a className={`${primaryButton} max-[560px]:col-span-2 max-[560px]:w-full`} href="#projects">View Projects <PortfolioIcon name="arrowRight" /></a>
                <a className={`${secondaryButton} max-[560px]:col-span-2 max-[560px]:w-full`} href={profile.resumeUrl || "#"} aria-disabled={!profile.resumeUrl || profile.resumeUrl === "#"}>
                  Download Resume <PortfolioIcon name="fileDown" size={17} />
                </a>
                <a className={iconLink} href={profile.githubUrl || "#"} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <PortfolioIcon name="github" size={19} />
                </a>
                <a className={iconLink} href={`mailto:${profile.email || "millatsarkerhimel@example.com"}`} aria-label="Email Millat Sarker Himel">
                  <PortfolioIcon name="mail" size={18} />
                </a>
              </div>
            </div>
            <div className="relative grid min-h-[370px] place-items-center max-[768px]:min-h-[310px] max-[560px]:min-h-[270px]" aria-label="Portrait of Millat Sarker Himel">
              <Portrait src={profile.portraitUrl || "/images/portrait.jpg"} />
              <span className="absolute right-0 top-[14%] inline-grid min-h-[34px] min-w-[90px] auto-cols-max grid-flow-col place-items-center gap-1.5 rounded-lg border border-white/10 bg-[#101b2b] px-2 text-[0.63rem] text-slate-200 max-[560px]:right-[3%] max-[560px]:top-[13%] max-[560px]:min-h-[30px] max-[560px]:min-w-[70px] max-[560px]:gap-1"><PortfolioIcon name="react" size={17} />React</span>
              <span className="absolute left-0 top-[32%] inline-grid min-h-[34px] min-w-[90px] auto-cols-max grid-flow-col place-items-center gap-1.5 rounded-lg border border-white/10 bg-[#101b2b] px-2 text-[0.63rem] text-slate-200 max-[560px]:left-[2%] max-[560px]:top-[31%] max-[560px]:min-h-[30px] max-[560px]:min-w-[70px] max-[560px]:gap-1"><PortfolioIcon name="next" size={17} />Next.js</span>
              <span className="absolute bottom-[17%] left-[2%] inline-grid min-h-[34px] min-w-[90px] auto-cols-max grid-flow-col place-items-center gap-1.5 rounded-lg border border-white/10 bg-[#101b2b] px-2 text-[0.63rem] text-slate-200 max-[560px]:bottom-[17%] max-[560px]:left-[4%] max-[560px]:min-h-[30px] max-[560px]:min-w-[70px] max-[560px]:gap-1"><PortfolioIcon name="node" size={17} />Node.js</span>
              <span className="absolute bottom-[12%] right-[1%] inline-grid min-h-[34px] min-w-[90px] auto-cols-max grid-flow-col place-items-center gap-1.5 rounded-lg border border-white/10 bg-[#101b2b] px-2 text-[0.63rem] text-slate-200 max-[560px]:right-[2%] max-[560px]:bottom-[13%] max-[560px]:min-h-[30px] max-[560px]:min-w-[70px] max-[560px]:gap-1"><PortfolioIcon name="mongo" size={17} />MongoDB</span>
            </div>
          </div>

          <div className="mt-6 flex min-h-[58px] items-center justify-between gap-5 overflow-x-auto border-y border-white/10 text-sm text-slate-300 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-[768px]:justify-start" aria-label="Core technologies">
            {["React", "Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Prisma", "Git"].map((item) => (
              <span className="inline-flex flex-none items-center gap-2 whitespace-nowrap" key={item}>
                <PortfolioIcon className="text-cyan-300" name={getTechIcon(item)} size={18} />
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5 sm:mt-12" aria-label="Portfolio statistics">
            {profile.stats.map((stat) => (
              <div className="grid min-h-[92px] grid-cols-1 justify-items-center gap-1.5 rounded-xl border border-white/10 bg-[#111827] p-3 text-center sm:min-h-[102px] sm:grid-cols-[36px_1fr] sm:grid-rows-2 sm:content-center sm:justify-items-start sm:gap-x-3 sm:gap-y-1 sm:p-4 sm:text-left" key={stat.label}>
                <PortfolioIcon className="text-cyan-300 sm:row-span-2 sm:self-center" name={getStatIcon(stat.label)} size={20} />
                <strong className="text-[clamp(1.35rem,2.4vw,1.9rem)] leading-none text-cyan-300 max-[560px]:text-[1.38rem]">{stat.value}</strong>
                <span className="max-w-[150px] text-[0.68rem] leading-5 text-slate-400 max-[560px]:text-[0.64rem]">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <ScrollReveal>
          <section className={`${pageShell} scroll-mt-7 pt-[76px] pb-2 max-[560px]:pt-[52px]`} id="projects">
            <SectionHeading number="01" title="Featured Projects" subtitle="Selected applications built from interface to deployment" />
            <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => {
                const imgSrc = project.imageUrl;
                return (
                <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#111827] shadow-lg shadow-black/15 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-cyan-300/40 motion-reduce:transform-none motion-reduce:transition-none" key={project.slug}>
                  <div className="h-[198px] flex-none border-b border-white/10 bg-[#16202d] px-[18px] pt-5" role="img" aria-label={`${project.name} application preview`}>
                    <div className="h-[177px] overflow-hidden rounded-t-lg border border-slate-300/70 bg-slate-50 shadow-lg shadow-black/30">
                      {imgSrc ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={imgSrc}
                          alt={`${project.name} preview`}
                          className="block size-full object-cover transition-transform duration-200 hover:scale-[1.025]"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <>
                          <div className="flex h-[25px] items-center gap-2 border-b border-slate-200 bg-white px-2">
                            <span className="grid size-3.5 flex-none place-items-center rounded bg-cyan-300 text-[0.52rem] font-extrabold text-[#07151b]">{project.name.charAt(0)}</span>
                            <strong className="text-[0.55rem] font-bold text-slate-700">{project.name}</strong>
                            <span className="ml-auto grid size-4 place-items-center rounded-full bg-slate-100 text-[0.42rem] font-bold text-slate-500">MS</span>
                          </div>
                          <div className="grid h-[calc(100%-25px)] grid-cols-[19%_81%]">
                            <aside className="grid content-start gap-3 border-r border-slate-200 bg-slate-100 px-2 py-3"><b className="mb-1 block h-1 w-4/5 rounded bg-cyan-500" /><i className="block h-1 w-2/3 rounded bg-slate-300" /><i className="block h-1 w-2/3 rounded bg-slate-300" /><i className="block h-1 w-2/3 rounded bg-slate-300" /><i className="block h-1 w-2/3 rounded bg-slate-300" /></aside>
                            <div className="grid content-start gap-2 bg-slate-50 p-2.5">
                              <div className="flex justify-between text-[0.5rem] text-slate-500"><b className="text-[0.55rem] text-slate-800">Overview</b><span>•••</span></div>
                              <div className="grid grid-cols-3 gap-1"><i className="h-6 rounded border border-slate-200 bg-slate-100" /><i className="h-6 rounded border border-slate-200 bg-slate-100" /><i className="h-6 rounded border border-slate-200 bg-slate-100" /></div>
                              <div className="flex h-10 items-end gap-2 rounded border border-slate-200 bg-white px-2 py-1">
                                <span className="h-[35%] w-[9%] rounded-t bg-cyan-600" /><span className="h-[52%] w-[9%] rounded-t bg-cyan-600" /><span className="h-[44%] w-[9%] rounded-t bg-cyan-600" /><span className="h-[76%] w-[9%] rounded-t bg-cyan-600" /><span className="h-[61%] w-[9%] rounded-t bg-cyan-600" /><span className="h-[92%] w-[9%] rounded-t bg-cyan-600" />
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="m-0 text-sm font-semibold leading-6 text-slate-100"><a className="hover:text-cyan-200" href={`/projects/${project.slug}`}>{project.name}</a><span className="mt-1 block text-xs font-normal text-slate-400">— {project.subtitle}</span></h3>
                    <p className="my-3 flex min-h-8 items-start gap-1.5 text-[0.68rem] leading-5 text-slate-500"><PortfolioIcon className="mt-0.5 flex-none text-cyan-300" name="code" size={14} />{project.technologies.join(" · ")}</p>
                    <ul className="mb-2 min-h-20 list-disc pl-4 text-xs leading-6 text-slate-300 marker:text-cyan-300">{project.features.slice(0, 3).map((feature) => <li key={feature}>{feature}</li>)}</ul>
                    <div className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-3">
                      <a className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-white/10 bg-[#0c1624] px-2.5 text-[0.68rem] text-cyan-100 transition-colors hover:border-cyan-300/40 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300" href={`/projects/${project.slug}`}><PortfolioIcon name="layers" size={14} />Details</a>
                      <a className={`inline-flex min-h-8 items-center gap-1.5 rounded-md border border-white/10 bg-[#0c1624] px-2.5 text-[0.68rem] text-cyan-100 transition-colors hover:border-cyan-300/40 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300 ${project.liveUrl === "#" ? "cursor-not-allowed text-slate-500" : ""}`} href={project.liveUrl === "#" ? undefined : project.liveUrl} aria-disabled={project.liveUrl === "#"}>
                        <PortfolioIcon name="externalLink" size={14} />Live
                      </a>
                      <a className={`inline-flex min-h-8 items-center gap-1.5 rounded-md border border-white/10 bg-[#0c1624] px-2.5 text-[0.68rem] text-cyan-100 transition-colors hover:border-cyan-300/40 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300 ${project.githubUrl === "#" ? "cursor-not-allowed text-slate-500" : ""}`} href={project.githubUrl === "#" ? undefined : project.githubUrl} aria-disabled={project.githubUrl === "#"}>
                        <PortfolioIcon name="code" size={14} />Code
                      </a>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className={`${pageShell} scroll-mt-7 pt-[76px] pb-2 max-[560px]:pt-[52px]`} id="skills">
            <SectionHeading number="02" title="Tech Stack" subtitle="Tools I use to design, build, and ship" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {skillGroups.map((group) => (
                <article className="min-h-44 rounded-xl border border-white/10 bg-[#111827] p-5 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-cyan-300/40 motion-reduce:transform-none motion-reduce:transition-none" key={group.category}>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-100"><PortfolioIcon className="text-cyan-300" name={getCategoryIcon(group.category)} size={19} />{group.category}</h3>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                    {group.skills.map((skill) => (
                      <span className="flex min-h-[68px] min-w-0 flex-col items-center justify-center gap-2 rounded-md border border-white/10 bg-[#0c1421] px-1 py-2 text-center text-[0.65rem] text-slate-300" key={skill}>
                        <PortfolioIcon className="text-cyan-300" name={getTechIcon(skill)} size={17} />
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className={`${pageShell} scroll-mt-7 pt-[76px] pb-2 max-[560px]:pt-[52px]`} id="experience">
            <SectionHeading number="03" title="Experience" subtitle="Professional training and practical delivery" />
            <div className="ml-3 grid gap-3 border-l border-white/10 pl-5">
              {experiences.map((item) => (
                <article className="relative pl-2 transition-transform duration-200 hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" key={item.role}>
                  <span className="absolute -left-[31px] top-4 grid size-6 place-items-center rounded-full border border-cyan-300/40 bg-[#111827] text-cyan-300"><PortfolioIcon name="briefcase" size={15} /></span>
                  <div className="w-full rounded-xl border border-white/10 bg-[#111827] p-4 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-cyan-300/40 max-[560px]:p-3.5 motion-reduce:transform-none motion-reduce:transition-none">
                    <h3 className="mb-2 text-sm font-semibold text-slate-100">{item.role}</h3>
                    <p className="mb-1.5 flex items-center gap-1.5 text-xs text-slate-500"><PortfolioIcon name="building" size={14} />{item.organization} · {item.location}</p>
                    <span className="mb-2 flex items-center gap-1.5 text-xs text-cyan-300"><PortfolioIcon name="calendar" size={14} />{item.startDate} – {item.endDate}</span>
                    <p className="mb-3 text-xs leading-6 text-slate-300">{item.description}</p>
                    {!!item.highlights.length && (
                      <div className="flex flex-wrap gap-2" aria-label="Key skills and focus areas">
                        {item.highlights.map((highlight) => <span className="rounded-full border border-white/10 bg-[#0b0f17] px-2.5 py-1 text-[0.65rem] leading-5 text-slate-300" key={highlight}>{highlight}</span>)}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div className="ml-8 mt-1">
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">Education</h3>
              <div className="grid gap-2.5 md:grid-cols-2">
                {education.map((item) => (
                  <article className="flex min-w-0 items-start gap-2.5 rounded-lg border border-white/10 bg-[#111827] p-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-cyan-300/40 motion-reduce:transform-none motion-reduce:transition-none" key={item.title}>
                    <PortfolioIcon className="mt-0.5 flex-none text-cyan-300" name="building" size={17} />
                    <span className="grid min-w-0 gap-1.5"><strong className="text-xs leading-5 text-slate-200">{item.title}</strong><small className="text-[0.68rem] leading-5 text-slate-400">{item.institution} · {item.period}</small></span>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className={`${pageShell} scroll-mt-7 pt-[76px] pb-2 max-[560px]:pt-[52px]`} id="certifications">
            <SectionHeading number="04" title="Certifications" subtitle="Selected training and credentials" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {certifications.map((certification) => (
                <article className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#111827] transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-cyan-300/40 motion-reduce:transform-none motion-reduce:transition-none" key={certification.title}>
                  <a
                    className="grid aspect-[1.55/1] place-items-center overflow-hidden border-b border-white/10 bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-cyan-300 max-[560px]:aspect-[1.7/1]"
                    href={certification.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View certificate: ${certification.title}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="block size-full object-contain transition-transform duration-200 hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none" src={certification.image} alt={certification.alt} loading="lazy" decoding="async" />
                  </a>
                  <div className="grid gap-2 p-4">
                    <p className="m-0 flex items-start gap-2 text-[0.68rem] leading-5 text-cyan-300"><PortfolioIcon className="mt-0.5 flex-none" name="award" size={15} />{certification.issuer}</p>
                    <h3 className="m-0 text-sm font-semibold leading-5 text-slate-200">{certification.title}</h3>
                    <span className="text-xs leading-5 text-slate-400">{certification.detail}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section className={`${pageShell} scroll-mt-7 pt-[76px] pb-2 max-[560px]:pt-[52px]`} id="contact">
            <SectionHeading number="05" title="Get in Touch" subtitle="Let&apos;s build something remarkable together" />
            <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(240px,0.7fr)]">
              <ContactForm />
              <address className="grid content-center gap-2 not-italic">
                <a className="flex min-h-12 items-center gap-3 rounded-lg border border-white/10 bg-[#111827] px-3 text-sm text-slate-200 transition-colors hover:border-cyan-300/40 hover:text-cyan-200" href={`mailto:${profile.email || "millatsarkerhimel@example.com"}`}>
                  <PortfolioIcon className="flex-none text-cyan-300" name="mail" /><span className="break-all">{profile.email || "millatsarkerhimel@example.com"}</span>
                </a>
                <a className="flex min-h-12 items-center gap-3 rounded-lg border border-white/10 bg-[#111827] px-3 text-sm text-slate-200 transition-colors hover:border-cyan-300/40 hover:text-cyan-200" href={`tel:${(profile.phone || "+8801405688224").replace(/\s/g, "")}`}>
                  <PortfolioIcon className="flex-none text-cyan-300" name="phone" /><span>{profile.phone || "+880 1405-688224"}</span>
                </a>
                <span className="flex min-h-12 items-center gap-3 rounded-lg border border-white/10 bg-[#111827] px-3 text-sm text-slate-200"><PortfolioIcon className="flex-none text-cyan-300" name="mapPin" /><span>{profile.location || "Rangpur, Bangladesh"}</span></span>
              </address>
            </div>
          </section>
        </ScrollReveal>
      </main>
      <footer className={`${pageShell} mt-10 grid min-h-16 place-items-center border-t border-white/10 text-center text-xs text-slate-500 max-[560px]:mt-7`}>
        <span>© 2026 Millat Sarker · Built with Next.js</span>
      </footer>
    </>
  );
}

function getStatIcon(label: string): IconName {
  const value = label.toLowerCase();
  if (value.includes("project")) return "folder";
  if (value.includes("year") || value.includes("experience")) return "calendar";
  if (value.includes("commit")) return "gitCommit";
  if (value.includes("uptime") || value.includes("code")) return "gauge";
  return "activity";
}

function getCategoryIcon(category: string): IconName {
  const value = category.toLowerCase();
  if (value.includes("front")) return "code";
  if (value.includes("back") || value.includes("database")) return "database";
  return "wrench";
}

function getTechIcon(technology: string): IconName {
  const value = technology.toLowerCase();
  if (value.includes("react")) return "react";
  if (value.includes("next")) return "next";
  if (value.includes("node")) return "node";
  if (value.includes("mongo")) return "mongo";
  if (value.includes("tailwind")) return "tailwind";
  if (value.includes("git") || value.includes("github")) return "github";
  if (value.includes("prisma") || value.includes("database") || value.includes("express")) return "database";
  return "code";
}

function SectionHeading({ number, title, subtitle }: { number: string; title: string; subtitle: string }) {
  return (
    <header className="mb-6">
      <p className="mb-2 text-base font-extrabold uppercase tracking-wide text-slate-100 max-[560px]:text-sm"><span className="font-mono font-medium text-cyan-300">{number}</span>{" // "}{title}</p>
      <h2 className="m-0 text-sm font-normal leading-6 text-slate-400">{subtitle}</h2>
    </header>
  );
}
