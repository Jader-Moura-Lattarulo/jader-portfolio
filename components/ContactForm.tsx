"use client";

import { useState, type FormEvent } from "react";
import type { UI } from "@/lib/content";

type Status = "idle" | "sending" | "ok" | "invalid" | "fail";

export default function ContactForm({ t, email }: { t: UI["form"]; email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setStatus("invalid");
      form.reportValidity();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/contato.php", { method: "POST", body: new FormData(form) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; erro?: string };
      if (res.ok && data.ok) {
        form.reset();
        setStatus("ok");
      } else {
        setStatus(data.erro === "invalido" ? "invalid" : "fail");
      }
    } catch {
      setStatus("fail");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="f-nome">{t.name}</label>
        <input id="f-nome" name="nome" type="text" autoComplete="name" required maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="f-email">{t.email}</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required maxLength={160} />
      </div>
      <div className="field">
        <label htmlFor="f-msg">{t.message}</label>
        <textarea id="f-msg" name="mensagem" rows={6} required maxLength={5000} />
      </div>
      {/* Campo isca para robôs: pessoas não veem nem preenchem. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-site">Site</label>
        <input id="f-site" name="site" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.send}
      </button>
      <p className="form-status" role="status" aria-live="polite" data-status={status}>
        {status === "ok" && t.ok}
        {status === "invalid" && t.invalid}
        {status === "fail" && (
          <>
            {t.fail} <a href={`mailto:${email}`}>{email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
