const button =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-md border px-4 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-60";

const input =
  "min-h-10 w-full rounded-md border border-white/10 bg-[#0b1424] px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/15";

export const adminUi = {
  frame: "min-h-screen bg-[#080d19] text-slate-100 lg:grid lg:grid-cols-[240px_minmax(0,1fr)]",
  sidebar:
    "sticky top-0 z-30 flex max-h-screen flex-col gap-5 overflow-y-auto border-b border-white/10 bg-[#0d1629] p-4 sm:p-5 lg:h-screen lg:border-b-0 lg:border-r",
  brand: "grid w-fit gap-1 text-slate-100",
  brandName: "text-sm font-bold tracking-wide",
  brandSub: "font-mono text-[0.65rem] text-slate-400",
  nav: "grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1",
  navLink:
    "flex min-h-10 items-center rounded-md px-3 text-sm text-slate-400 transition-colors hover:bg-cyan-300/10 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300",
  navActive: "bg-cyan-300/10 text-cyan-200",
  main: "min-w-0 p-4 sm:p-6 lg:p-8",
  header: "mb-6",
  kicker: "mb-2 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-cyan-200",
  title: "m-0 text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl",
  lede: "mt-3 max-w-3xl text-sm leading-6 text-slate-400",
  section: "mt-8 grid gap-4",
  toolbar:
    "my-2 flex items-center justify-between gap-4 max-[680px]:items-start max-[680px]:flex-col",
  toolbarTitle: "m-0 text-lg font-semibold text-slate-100",
  toolbarText: "m-0 text-sm leading-6 text-slate-400",
  stats: "grid gap-3 sm:grid-cols-3",
  stat:
    "grid min-h-28 place-content-center gap-1 rounded-xl border border-white/10 bg-[#111827] p-4 text-center",
  statValue: "text-3xl font-semibold text-cyan-300",
  statLabel: "text-xs text-slate-400",
  card:
    "min-w-0 rounded-xl border border-white/10 bg-[#111827] p-5 shadow-lg shadow-black/10",
  formCard: "grid gap-4 border-cyan-300/25",
  fields: "grid gap-3 sm:grid-cols-2",
  fieldLabel: "grid min-w-0 content-start gap-1.5 text-xs text-slate-400",
  input,
  textarea: `${input} min-h-24 resize-y leading-6`,
  select: input,
  fullField: "sm:col-span-2",
  checkLabel: "flex items-center gap-2 text-xs text-slate-300",
  checkbox: "size-4 accent-cyan-300",
  actions: "mt-2 flex flex-wrap items-center gap-2",
  primaryButton:
    `${button} border-cyan-300/40 bg-cyan-300 text-[#07151b] hover:bg-cyan-200`,
  secondaryButton:
    `${button} border-white/10 bg-[#151e2b] text-slate-200 hover:border-cyan-300/40 hover:text-cyan-100`,
  dangerButton:
    `${button} border-red-300/25 bg-red-950/30 text-red-200 hover:border-red-300/50 hover:bg-red-950/50`,
  textButton:
    "min-h-9 rounded px-2 text-xs text-slate-400 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300",
  grid: "grid gap-4 md:grid-cols-2",
  dashboardGrid: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
  record:
    "min-w-0 rounded-xl border border-white/10 bg-[#111827] p-5 shadow-lg shadow-black/10 transition-transform duration-150 hover:-translate-y-0.5 hover:border-cyan-300/35 motion-reduce:transform-none motion-reduce:transition-none",
  recordHeading: "flex items-start justify-between gap-3",
  recordTitle: "m-0 text-base font-semibold leading-6 text-slate-100",
  recordKicker: "mb-1.5 font-mono text-[0.65rem] text-cyan-200",
  summary: "my-2 text-sm font-medium leading-6 text-slate-200",
  description: "my-2 text-xs leading-6 text-slate-400",
  meta: "flex flex-wrap gap-x-4 gap-y-2 text-[0.7rem] text-slate-500",
  badges: "mt-3 flex flex-wrap gap-2",
  badge:
    "inline-flex min-h-6 items-center rounded-full border border-white/10 bg-[#0c1525] px-2.5 py-1 text-[0.65rem] font-semibold text-slate-300",
  liveBadge: "border-cyan-300/25 bg-cyan-300/10 text-cyan-200",
  draftBadge: "border-amber-300/25 bg-amber-300/10 text-amber-200",
  featuredBadge: "border-sky-300/25 bg-sky-300/10 text-sky-200",
  recordActions: "mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3",
  empty:
    "col-span-full rounded-xl border border-dashed border-slate-700 px-5 py-8 text-center text-sm text-slate-400",
  feedback: "m-0 text-sm text-emerald-300",
  error: "text-rose-300",
  seoStack: "grid gap-4",
  seoCard: "overflow-hidden rounded-xl border border-white/10 bg-[#111827]",
  seoHeader:
    "flex items-start justify-between gap-4 border-b border-white/10 p-4 sm:p-5",
  seoContent: "p-4 sm:p-5",
  fieldset:
    "grid min-w-0 grid-cols-1 gap-4 border-0 p-0 md:grid-cols-2",
  fieldHint: "text-[0.68rem] font-normal leading-5 text-slate-500",
  toggleGrid: "grid gap-3 md:grid-cols-3",
  toggle:
    "flex min-h-20 items-start gap-3 rounded-lg border border-white/10 bg-[#0b1424] p-3",
  toggleCopy: "grid gap-1",
  preview:
    "flex min-h-40 items-end rounded-lg border border-white/10 bg-cover bg-center p-4 text-sm font-semibold text-slate-100",
  jsonEditor: "font-mono text-xs text-emerald-200",
} as const;
