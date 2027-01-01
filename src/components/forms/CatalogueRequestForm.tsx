"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/config/site";
import { collections } from "@/data/collections";

interface CatalogueRequestFormProps {
  defaultCollection?: string;
}

export function CatalogueRequestForm({
  defaultCollection = "",
}: CatalogueRequestFormProps) {
  const searchParams = useSearchParams();
  const resolvedCollection =
    searchParams.get("collection") || defaultCollection;

  return (
    <CatalogueRequestFormFields
      key={resolvedCollection}
      defaultCollection={resolvedCollection}
    />
  );
}

function CatalogueRequestFormFields({
  defaultCollection = "",
}: CatalogueRequestFormProps) {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (String(formData.get("bot-field") || "").trim().length > 0) {
      setStatus("error");
      setErrorMessage("Submission could not be processed.");
      return;
    }

    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();

    if (!fullName || !email) {
      setStatus("error");
      setErrorMessage("Please provide your name and email address.");
      return;
    }

    try {
      const body = new URLSearchParams();
      formData.forEach((value, key) => {
        body.append(key, String(value));
      });

      const response = await fetch(siteConfig.forms.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error(`Submission returned ${response.status}`);
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Your catalogue request could not be delivered right now. On Netlify deployment this submits directly to Ancient Art Gallery."
      );
    }
  }

  return (
    <form name="catalogue-request" onSubmit={handleSubmit} className="space-y-6 font-sans">
      <input type="hidden" name="form-name" value="catalogue-request" />
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this field blank: <input name="bot-field" tabIndex={-1} />
        </label>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="cat-fullName"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Full Name <span className="text-bronze">*</span>
          </label>
          <input
            id="cat-fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>

        <div>
          <label
            htmlFor="cat-organisation"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Company / Practice (If Applicable)
          </label>
          <input
            id="cat-organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            placeholder="Gallery, interior studio or private collector"
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="cat-email"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Email Address <span className="text-bronze">*</span>
          </label>
          <input
            id="cat-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@domain.com"
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>

        <div>
          <label
            htmlFor="cat-country"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Country
          </label>
          <input
            id="cat-country"
            name="country"
            type="text"
            autoComplete="country-name"
            placeholder="Country of residence or business"
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="cat-collectionInterest"
          className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
        >
          Collection Focus
        </label>
        <select
          id="cat-collectionInterest"
          name="collectionInterest"
          defaultValue={defaultCollection || "Complete Gallery Catalogue"}
          className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal focus:border-charcoal rounded-none"
        >
          <option value="Complete Gallery Catalogue">
            Complete Gallery Catalogue
          </option>
          {collections.map((c) => (
            <option key={c.slug} value={c.title}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="cat-notes"
          className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
        >
          Notes or Specific Requests
        </label>
        <textarea
          id="cat-notes"
          name="notes"
          rows={4}
          placeholder="Let us know if you are preparing an architectural project, gallery exhibition or private acquisition."
          className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="p-4 border border-olive/40 bg-ivory-soft text-sm text-charcoal"
        >
          Thank you. Your catalogue request has been submitted to Ancient Art
          Gallery.
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="p-4 border border-umber/50 bg-parchment/80 text-sm text-umber"
        >
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 bg-charcoal text-ivory font-sans text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-umber disabled:opacity-60 transition-colors duration-300"
      >
        {status === "submitting" ? "Sending Request..." : "Request Catalogue"}
      </button>
    </form>
  );
}
