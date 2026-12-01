"use client";

import { useState, type FormEvent } from "react";

type Labels = {
  name: string;
  email: string;
  message: string;
  send: string;
  sending: string;
  success: string;
  error: string;
  subject: string;
};

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full rounded-2xl border border-line bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15";

// Formulaire envoyé à Web3Forms (https://web3forms.com) : aucun serveur requis.
export function ContactForm({ labels, accessKey }: { labels: Labels; accessKey: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!accessKey) {
      console.error("NEXT_PUBLIC_WEB3FORMS_KEY n'est pas définie.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    const data = new FormData(form);
    data.append("access_key", accessKey);
    data.append("subject", labels.subject);
    data.append("from_name", "johannsourou.ca");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("Web3Forms error");
      form.reset();
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      {/* Piège à robots : laissé vide par les humains. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          {labels.name}
          <input name="name" type="text" required autoComplete="name" maxLength={100} className={field} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          {labels.email}
          <input name="email" type="email" required autoComplete="email" maxLength={150} className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
        {labels.message}
        <textarea name="message" required rows={4} maxLength={2000} className={`${field} resize-y`} />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start h-12 rounded-full bg-accent px-7 text-[15px] font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
      >
        {status === "sending" ? labels.sending : labels.send}
      </button>

      <p aria-live="polite" className="min-h-6 text-[15px]">
        {status === "success" && <span className="text-success">{labels.success}</span>}
        {status === "error" && <span className="text-error">{labels.error}</span>}
      </p>
    </form>
  );
}
