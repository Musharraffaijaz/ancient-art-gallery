"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { collections } from "@/data/collections";

const BUSINESS_TYPES = [
  "Art Gallery",
  "Interior Design Studio",
  "Architecture Practice",
  "Luxury Home & Lifestyle Retailer",
  "Hospitality & Boutique Hotel",
  "Importer / Distributor",
  "Private Collector",
  "Museum / Cultural Institution",
  "Other",
];

export function TradeEnquiryForm() {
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
    const companyName = String(formData.get("companyName") || "").trim();
    const businessEmail = String(formData.get("businessEmail") || "").trim();
    const country = String(formData.get("country") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!fullName || !companyName || !businessEmail || !country || !message) {
      setStatus("error");
      setErrorMessage("Please complete all required fields.");
      return;
    }

    try {
      const body = new URLSearchParams();
      formData.forEach((value, key) => {
        body.append(key, String(value));
      });
      if (!formData.has("requestCatalogue")) {
        body.append("requestCatalogue", "No");
      }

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
        "Your trade enquiry could not be delivered right now. On Netlify deployment this submits directly to Ancient Art Gallery; during local preview, please contact us directly once gallery email details are configured."
      );
    }
  }

  return (
    <form name="trade-enquiry" onSubmit={handleSubmit} className="space-y-6 font-sans">
      <input type="hidden" name="form-name" value="trade-enquiry" />
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this field blank: <input name="bot-field" tabIndex={-1} />
        </label>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="trade-fullName"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Full Name <span className="text-bronze">*</span>
          </label>
          <input
            id="trade-fullName"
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
            htmlFor="trade-companyName"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Business / Company Name <span className="text-bronze">*</span>
          </label>
          <input
            id="trade-companyName"
            name="companyName"
            type="text"
            required
            autoComplete="organization"
            placeholder="Gallery, studio or company"
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="trade-businessEmail"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Business Email <span className="text-bronze">*</span>
          </label>
          <input
            id="trade-businessEmail"
            name="businessEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>

        <div>
          <label
            htmlFor="trade-country"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Country <span className="text-bronze">*</span>
          </label>
          <input
            id="trade-country"
            name="country"
            type="text"
            required
            autoComplete="country-name"
            placeholder="e.g. United Kingdom, France, UAE, USA"
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="trade-businessType"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Business Type <span className="text-bronze">*</span>
          </label>
          <select
            id="trade-businessType"
            name="businessType"
            required
            defaultValue=""
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal focus:border-charcoal rounded-none"
          >
            <option value="" disabled>
              Select your business category
            </option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="trade-areaOfInterest"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Area of Interest <span className="text-bronze">*</span>
          </label>
          <select
            id="trade-areaOfInterest"
            name="areaOfInterest"
            required
            defaultValue=""
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal focus:border-charcoal rounded-none"
          >
            <option value="" disabled>
              Select collection or area of interest
            </option>
            <option value="Full Gallery Portfolio">Full Gallery Portfolio</option>
            {collections.map((col) => (
              <option key={col.slug} value={col.title}>
                {col.title}
              </option>
            ))}
            <option value="Bespoke / Project Curation">
              Bespoke / Project Curation
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="trade-message"
          className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
        >
          Message &amp; Project Context <span className="text-bronze">*</span>
        </label>
        <textarea
          id="trade-message"
          name="message"
          rows={5}
          required
          placeholder="Please outline your gallery, design, retail or hospitality requirements."
          className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
        />
      </div>

      <div className="flex items-start gap-3.5 pt-1">
        <input
          id="trade-requestCatalogue"
          name="requestCatalogue"
          type="checkbox"
          value="Yes"
          className="mt-0.5 h-5 w-5 shrink-0 accent-charcoal border-umber/40"
        />
        <label
          htmlFor="trade-requestCatalogue"
          className="text-sm text-charcoal/85 leading-relaxed cursor-pointer py-0.5"
        >
          Please include the latest Ancient Art Gallery catalogue PDF when
          responding to this enquiry.
        </label>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="p-4 border border-olive/40 bg-ivory-soft text-sm text-charcoal"
        >
          Thank you for your trade enquiry. Our team at Baba Enterprises —
          Ancient Art Gallery will review your details and reply personally.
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
        {status === "submitting"
          ? "Submitting Trade Enquiry..."
          : "Submit Trade Enquiry"}
      </button>
    </form>
  );
}
