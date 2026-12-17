"use client";

import { FormEvent, useState } from "react";
import { PortfolioIcon } from "@/components/portfolio-icon";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error("Unable to send");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="grid gap-3 rounded-xl border border-white/10 bg-[#111827] p-4 sm:grid-cols-2 sm:p-5" onSubmit={submit}>
      <label className="grid gap-1.5 text-[0.7rem] text-slate-400">Name<input className="h-11 w-full rounded-md border border-white/10 bg-slate-800/60 px-3 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/15" name="name" placeholder="Your name" minLength={2} maxLength={80} required /></label>
      <label className="grid gap-1.5 text-[0.7rem] text-slate-400">Email<input className="h-11 w-full rounded-md border border-white/10 bg-slate-800/60 px-3 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/15" name="email" type="email" placeholder="you@example.com" maxLength={120} required /></label>
      <label className="grid gap-1.5 text-[0.7rem] text-slate-400 sm:col-span-2">Message<textarea className="min-h-28 w-full resize-y rounded-md border border-white/10 bg-slate-800/60 p-3 text-sm leading-6 text-slate-100 outline-none placeholder:text-slate-500 focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/15" name="message" placeholder="Tell me about your project" minLength={10} maxLength={2000} required /></label>
      <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-cyan-300 px-4 text-sm font-semibold text-[#07151b] transition-transform hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : <>send_message(); <PortfolioIcon name="arrowRight" size={17} /></>}
      </button>
      {status === "success" && <p className="m-0 text-sm text-emerald-300 sm:col-span-2" role="status">Thanks. Your message has been received.</p>}
      {status === "error" && <p className="m-0 text-sm text-rose-300 sm:col-span-2" role="alert">The message could not be sent. Please try again.</p>}
    </form>
  );
}
