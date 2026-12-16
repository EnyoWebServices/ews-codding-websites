"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { SERVICE_OPTIONS, SITE } from "@/data/site";

const field =
  "w-full rounded-2xl border border-brand-purple/15 bg-white px-4 py-3 text-ink placeholder:text-slate-400 focus:border-brand-violet focus:outline-none focus:ring-2 focus:ring-brand-violet/30";

// Form ka data Google Sheet mein jata hai, phir customer Thank You page par pahunchta hai.
export default function ConsultForm({ id = "consult-form", onSuccess }) {
  const router = useRouter();
  const [status, setStatus] = useState("idle");
  const [messageLength, setMessageLength] = useState(0);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const url = process.env.NEXT_PUBLIC_SHEETS_URL;
    if (!url) return setStatus("error");

    const fd = new FormData(form);
    if (fd.get("botcheck")) return; // spam bot

    const body = new URLSearchParams();
    for (const [k, v] of fd.entries()) body.append(k, String(v));
    body.append("page", window.location.href);
    const firstName = String(fd.get("name") || "").trim().split(" ")[0];

    setStatus("sending");
    try {
      // no-cors: browser Google ka jawab padh nahi sakta, par request chali jati hai.
      await fetch(url, { method: "POST", mode: "no-cors", body });
      try {
        sessionStorage.setItem("enyo_lead_name", firstName);
        sessionStorage.setItem("enyo_lead_pending", "1");
      } catch {}
      onSuccess?.();
      router.push("/thank-you/");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form id={id} onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <label className="block"><span className="sr-only">Name</span><input className={field} name="name" placeholder="Name" required autoComplete="name" /></label>
      <label className="block"><span className="sr-only">Phone</span><input className={field} name="phone" type="tel" placeholder="Phone" required autoComplete="tel" /></label>
      <label className="block"><span className="sr-only">Email</span><input className={field} name="email" type="email" placeholder="Email" required autoComplete="email" /></label>
      <label className="block"><span className="sr-only">Budget</span><input className={field} name="budget" placeholder="Budget" /></label>
      <label className="block md:col-span-2">
        <span className="sr-only">Which type of services are you looking?</span>
        <select className={field} name="service" required defaultValue="">
          <option value="" disabled>Which type of services are you looking? *</option>
          {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label className="block md:col-span-2">
        <span className="sr-only">Project details</span>
        <textarea
          className={field}
          name="message"
          rows={4}
          maxLength={100}
          onChange={(event) => setMessageLength(event.target.value.length)}
          placeholder="Please explain a bit about your project or the type of website you want.."
        />
        <span
          className={`ml-auto mt-1 flex w-fit rounded-full border border-brand-purple/15 bg-white px-2.5 py-1 text-xs font-bold shadow-sm ${
            messageLength >= 100
              ? "border-red-300 text-red-700"
              : messageLength >= 90
                ? "border-amber-300 text-amber-700"
                : "border-brand-purple/20 text-brand-purple"
          }`}
        >
          {messageLength}/100 characters
        </span>
      </label>
      <div className="md:col-span-2">
        <button className="btn disabled:opacity-60" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Submit"}
        </button>
        {status === "error" && (
          <p role="alert" className="mt-3 text-sm font-semibold text-red-600">
            Message not sent. Please check your internet and try again, or call us on{" "}
            <a href={SITE.phoneHref} className="underline">{SITE.phone}</a>.
          </p>
        )}
      </div>
    </form>
  );
}