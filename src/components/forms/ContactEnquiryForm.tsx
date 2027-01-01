"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/config/site";

interface ContactEnquiryFormProps {
  defaultPiece?: string;
  defaultSubject?: string;
}

export function ContactEnquiryForm({
  defaultPiece = "",
  defaultSubject = "",
}: ContactEnquiryFormProps) {
  const searchParams = useSearchParams();
  const resolvedPiece = searchParams.get("piece") || defaultPiece;
  const resolvedSubject = searchParams.get("subject") || defaultSubject;

  return (
    <ContactEnquiryFormFields
      key={`${resolvedPiece}::${resolvedSubject}`}
      defaultPiece={resolvedPiece}
      defaultSubject={resolvedSubject}
    />
  );
}

function ContactEnquiryFormFields({
  defaultPiece = "",
  defaultSubject = "",
}: ContactEnquiryFormProps) {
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

    // Honeypot check
    if (String(formData.get("bot-field") || "").trim().length > 0) {
      setStatus("error");
      setErrorMessage("Submission could not be processed.");
      return;
    }

    const email = String(formData.get("email") || "").trim();
    const fullName = String(formData.get("fullName") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!fullName || !email || !message) {
      setStatus("error");
      setErrorMessage("Please complete all required fields before submitting.");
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
        throw new Error(`Form endpoint returned status ${response.status}`);
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Your enquiry could not be transmitted right now. When live on Netlify, submissions route directly to Ancient Art Gallery. Please try again later or reach the gallery using the direct contact options on this page."
      );
    }
  }

  return (
    <form
      name="contact-enquiry"
      onSubmit={handleSubmit}
      className="space-y-6 font-sans"
      noValidate={false}
    >
      <input type="hidden" name="form-name" value="contact-enquiry" />
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this field blank: <input name="bot-field" tabIndex={-1} />
        </label>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Full Name <span className="text-bronze">*</span>
          </label>
          <input
            id="contact-fullName"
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
            htmlFor="contact-email"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Email Address <span className="text-bronze">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@domain.com"
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Telephone / WhatsApp (Optional)
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+44 / +1 / +91 ..."
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-enquiryType"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Enquiry Nature
          </label>
          <select
            id="contact-enquiryType"
            name="enquiryType"
            defaultValue={
              defaultPiece ? "Object / Collection Enquiry" : "General Gallery Enquiry"
            }
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal focus:border-charcoal rounded-none"
          >
            <option value="General Gallery Enquiry">
              General Gallery Enquiry
            </option>
            <option value="Object / Collection Enquiry">
              Object / Collection Enquiry
            </option>
            <option value="Trade & Interior Project">
              Trade &amp; Interior Project
            </option>
            <option value="Catalogue Request">Catalogue Request</option>
            <option value="Private Visit — Mahabalipuram">
              Private Visit — Mahabalipuram
            </option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-subject"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            defaultValue={
              defaultSubject ||
              (defaultPiece ? `Enquiry regarding ${defaultPiece}` : "")
            }
            placeholder="Brief subject of your enquiry"
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-pieceReference"
            className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
          >
            Piece or Collection Reference
          </label>
          <input
            id="contact-pieceReference"
            name="pieceReference"
            type="text"
            defaultValue={defaultPiece}
            placeholder="e.g. Sculptural Objects / AAG-SC-01"
            className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] uppercase tracking-[0.2em] text-umber mb-2"
        >
          Message <span className="text-bronze">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Please share details of the collection, piece or project you are enquiring about."
          className="w-full min-h-[46px] bg-ivory-soft border border-umber/25 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal/40 focus:border-charcoal rounded-none"
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="p-4 border border-olive/40 bg-ivory-soft text-sm text-charcoal"
        >
          Thank you. Your enquiry has been submitted to Ancient Art Gallery
          (Baba Enterprises). Our team will respond directly.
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
        {status === "submitting" ? "Submitting Enquiry..." : "Send Enquiry"}
      </button>
    </form>
  );
}
