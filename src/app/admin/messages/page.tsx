"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin-shell";
import { adminUi } from "@/components/admin/admin-ui";
import { showConfirmAlert, showErrorAlert, showSuccessAlert } from "@/lib/alerts";

type Message = { id: string; name: string; email: string; message: string; read: boolean; createdAt: string };

export default function AdminMessages() {
  const [items, setItems] = useState<Message[]>([]);
  const [feedback, setFeedback] = useState("");

  async function load() {
    const response = await fetch("/api/admin/messages");
    if (response.ok) setItems((await response.json()).items || []);
  }
  useEffect(() => { void (async () => { await load(); })(); }, []);

  async function action(id: string, read: boolean) {
    try {
      const response = await fetch("/api/admin/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, read }) });
      if (response.ok) {
        await load();
        await showSuccessAlert(read ? "Message marked as read" : "Message marked as unread");
      } else {
        const message = "Could not update the message.";
        setFeedback(message);
        await showErrorAlert("Message update failed", message);
      }
    } catch {
      const message = "Could not update the message. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Message update failed", message);
    }
  }

  async function remove(id: string) {
    if (!(await showConfirmAlert("Delete this message?", "This action cannot be undone.", "Delete"))) return;
    try {
      const response = await fetch("/api/admin/messages", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
      if (response.ok) {
        await load();
        await showSuccessAlert("Message deleted");
      } else {
        const message = "Could not delete the message.";
        setFeedback(message);
        await showErrorAlert("Message deletion failed", message);
      }
    } catch {
      const message = "Could not delete the message. Check the connection and try again.";
      setFeedback(message);
      await showErrorAlert("Message deletion failed", message);
    }
  }

  return (
    <AdminShell>
      <header className={adminUi.header}><p className={adminUi.kicker}>/admin/messages</p><h1 className={adminUi.title}>Contact Messages</h1></header>
      <div className={adminUi.toolbar}><p className={adminUi.toolbarText}>Review incoming notes and mark messages as read when handled.</p><span className={adminUi.badge}>{items.filter((item) => !item.read).length} unread</span></div>
      {feedback && <p className={`${adminUi.feedback} ${adminUi.error}`} role="alert">{feedback}</p>}
      <div className={adminUi.grid}>
        {items.map((item) => (
          <article key={item.id} className={`${adminUi.record} flex flex-col ${item.read ? "" : "border-cyan-300/35"}`}>
            <div className={adminUi.recordHeading}><div><p className={adminUi.recordKicker}>{new Date(item.createdAt).toLocaleString()}</p><h2 className={adminUi.recordTitle}>{item.name}</h2></div><span className={`${adminUi.badge} ${item.read ? "" : adminUi.liveBadge}`}>{item.read ? "Read" : "Unread"}</span></div>
            <a className="mt-2 inline-block w-fit break-all text-sm text-cyan-200 hover:text-cyan-100" href={`mailto:${item.email}`}>{item.email}</a>
            <p className={`${adminUi.description} my-4 flex-1 whitespace-pre-wrap break-words`}>{item.message}</p>
            <div className={adminUi.recordActions}><button className={adminUi.secondaryButton} type="button" onClick={() => action(item.id, !item.read)}>{item.read ? "Mark Unread" : "Mark Read"}</button><button className={adminUi.dangerButton} type="button" onClick={() => remove(item.id)}>Delete</button></div>
          </article>
        ))}
        {!items.length && <div className={adminUi.empty}>No contact messages yet.</div>}
      </div>
    </AdminShell>
  );
}
