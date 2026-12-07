"use client";

import { FormEvent, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCircleCheck } from "@fortawesome/free-solid-svg-icons";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      full_name: String(data.get("full_name") ?? "").trim(),
      organization: String(data.get("organization") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      technical_brief: String(data.get("technical_brief") ?? "").trim(),
    };

    if (
      !payload.full_name ||
      !payload.organization ||
      !payload.email ||
      !payload.phone ||
      !payload.technical_brief
    ) {
      setStatus("error");
      setError("Please fill in all required fields.");
      return;
    }

    // Backend wiring (Supabase) deferred — show confirmation for now
    form.reset();
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="arch-card flex flex-col items-start justify-center gap-3 p-6 sm:p-8 lg:col-span-7 lg:p-10">
        <FontAwesomeIcon
          icon={faCircleCheck}
          className="size-8 text-geo-teal"
        />
        <h3 className="text-xl font-bold text-geo-obsidian sm:text-2xl">
          Inquiry received
        </h3>
        <p className="text-sm text-geo-muted sm:text-base">
          Thank you. Our Kolkata technical desk will review your brief and
          respond shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-geo-teal hover:text-geo-teal-dark"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="arch-card space-y-4 p-6 sm:p-8 lg:col-span-7 lg:p-10"
    >
      <div className="mb-2 border-b border-geo-rule pb-5">
        <h3 className="text-xl font-bold text-geo-obsidian sm:text-2xl">
          Technical Consultation &amp; Proposal Form
        </h3>
        <p className="mt-1 text-sm text-geo-muted">
          Specify your division, commodity, or training requirement for prompt
          review by our Kolkata technical desk.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block font-mono text-xs font-bold uppercase text-geo-obsidian">
            Full Name *
          </span>
          <input
            name="full_name"
            type="text"
            required
            placeholder="Dr. / Mr. / Ms. Full Name"
            className="w-full border border-geo-rule bg-geo-stone px-4 py-3 text-sm focus:border-geo-teal focus:bg-white focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-mono text-xs font-bold uppercase text-geo-obsidian">
            Organization *
          </span>
          <input
            name="organization"
            type="text"
            required
            placeholder="Mining Company / Govt. Dept"
            className="w-full border border-geo-rule bg-geo-stone px-4 py-3 text-sm focus:border-geo-teal focus:bg-white focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block font-mono text-xs font-bold uppercase text-geo-obsidian">
            Email *
          </span>
          <input
            name="email"
            type="email"
            required
            placeholder="official@organization.com"
            className="w-full border border-geo-rule bg-geo-stone px-4 py-3 text-sm focus:border-geo-teal focus:bg-white focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-mono text-xs font-bold uppercase text-geo-obsidian">
            Phone *
          </span>
          <input
            name="phone"
            type="tel"
            required
            placeholder="+91 98312 XXXXX"
            className="w-full border border-geo-rule bg-geo-stone px-4 py-3 text-sm focus:border-geo-teal focus:bg-white focus:outline-none"
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block font-mono text-xs font-bold uppercase text-geo-obsidian">
          Technical Brief *
        </span>
        <textarea
          name="technical_brief"
          rows={4}
          required
          placeholder="Outline your exploration stage, drilling meterage, RQP report requirement, or Geo-Python batch inquiry..."
          className="w-full border border-geo-rule bg-geo-stone px-4 py-3 text-sm focus:border-geo-teal focus:bg-white focus:outline-none"
        />
      </label>

      {status === "error" && (
        <p className="border border-red-200 bg-red-50 px-3 py-2 font-mono text-xs text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="flex w-full items-center justify-center gap-2 bg-geo-ochre px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-geo-ochre-hover disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
      >
        {status === "loading"
          ? "Sending…"
          : "Transmit Inquiry to Natsol Desk"}
        {status !== "loading" && (
          <FontAwesomeIcon icon={faArrowRight} className="size-4" />
        )}
      </button>
    </form>
  );
}
