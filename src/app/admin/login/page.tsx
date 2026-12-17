"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PortfolioIcon } from "@/components/portfolio-icon";
import { adminUi } from "@/components/admin/admin-ui";
import { showErrorAlert, showSuccessAlert } from "@/lib/alerts";

export default function AdminLogin() {
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  return (
    <main className="grid min-h-screen place-items-center bg-[#080d19] p-5">
      <form
        className={`${adminUi.card} grid w-full max-w-[420px] gap-3`}
        onSubmit={async (event) => {
          event.preventDefault();
          setError("");
          const form = event.currentTarget;
          const body = Object.fromEntries(new FormData(form));
          try {
            const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
            if (!response.ok) {
              const message = response.status === 401
                ? "Invalid administrator credentials."
                : "Could not complete sign-in. Please try again.";
              setError(message);
              await showErrorAlert("Sign-in failed", message);
              return;
            }
            await showSuccessAlert("Welcome back!", "Logged in successfully.");
            router.push("/admin");
          } catch {
            const message = "Could not complete sign-in. Please try again.";
            setError(message);
            await showErrorAlert("Sign-in unavailable", message);
          }
        }}
      >
        <p className={adminUi.kicker}>/admin/login</p>
        <h1 className={`${adminUi.title} mb-2`}>Administrator</h1>
        <label className={adminUi.fieldLabel}>Email<input className={adminUi.input} name="email" type="email" autoComplete="username" required /></label>
        <div className="grid gap-1.5">
          <label className={adminUi.fieldLabel} htmlFor="admin-password">Password</label>
          <div className="relative">
            <input
              className={`${adminUi.input} pr-12`}
              id="admin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
            />
            <button
              className="absolute right-1 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded text-slate-400 transition-colors hover:bg-cyan-300/10 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-cyan-300"
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              aria-controls="admin-password"
              onClick={() => setShowPassword((visible) => !visible)}
            >
              <PortfolioIcon name={showPassword ? "eyeOff" : "eye"} size={18} />
            </button>
          </div>
        </div>
        {error && <p className="text-sm text-rose-300" role="alert">{error}</p>}
        <button className={`${adminUi.primaryButton} mt-2`} type="submit">Sign in</button>
      </form>
    </main>
  );
}
