import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="mx-auto grid min-h-[70vh] w-full max-w-[1180px] content-center justify-items-start gap-4 px-3 py-12 sm:px-4">
      <p className="m-0 rounded-full border border-white/10 bg-[#111827] px-3 py-1.5 font-mono text-xs text-slate-400">404 // project_not_found</p>
      <h1 className="m-0 text-3xl font-semibold tracking-tight text-slate-100">Project unavailable</h1>
      <p className="m-0 max-w-xl text-sm leading-6 text-slate-400">The project you requested does not exist or has not been published.</p>
      <Link className="inline-flex min-h-11 items-center justify-center rounded-md bg-cyan-300 px-4 text-sm font-semibold text-[#07151b] transition-transform hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none" href="/#projects">Back to Projects</Link>
    </main>
  );
}
