"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Phone, ArrowLeft, Download } from "lucide-react";
import { buildWhatsAppUrl } from "../../lib/whatsapp";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

const PHONE_DISPLAY = "9333 74 9333";
const PHONE_HREF = "tel:+919333749333";

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.414 0 .004 5.408 0 12.044c0 2.123.555 4.197 1.608 6.02L0 24l6.128-1.608a11.847 11.847 0 0 0 5.922 1.583h.005c6.637 0 12.046-5.41 12.051-12.048a11.82 11.82 0 0 0-3.526-8.528" />
    </svg>
  );
}

type RequestDetails = {
  event: string;
  city: string;
  guests: string;
  name: string;
  company: string;
};

function ThankYouContent() {
  const params = useSearchParams();
  const isChat = params.get("chat") === "1";

  const [details, setDetails] = useState<RequestDetails>({
    event: params.get("event") || "",
    city: params.get("city") || "",
    guests: params.get("guests") || "",
    name: params.get("name") || "",
    company: params.get("company") || "",
  });

  useEffect(() => {
    // Hydrate from sessionStorage if URL params are absent
    if (!details.event && !details.city && !details.guests) {
      try {
        const saved = sessionStorage.getItem("bmcp_last_request");
        if (saved) {
          const parsed = JSON.parse(saved);
          setDetails({
            event: parsed.event || "",
            city: parsed.city || "",
            guests: parsed.guests || "",
            name: parsed.name || "",
            company: parsed.company || "",
          });
        }
      } catch {}
    }
  }, [details.event, details.city, details.guests]);

  const requestSummary = [
    details.event,
    details.city,
    details.guests ? `${details.guests} guests` : "",
  ]
    .filter(Boolean)
    .join(", ");

  const waMessage = requestSummary
    ? `Hi! I just requested 5 quotes for: ${requestSummary}.${
        details.name ? ` Name: ${details.name}` : ""
      }${details.company ? ` (${details.company})` : ""}. Here is my budget and preferred venue type: `
    : undefined;

  const waHref = buildWhatsAppUrl(waMessage);

  useEffect(() => {
    // Fire Google Ads conversion for every lead
    if (typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-17399689995/wQ54CMLrsqAcEIvm6OhA",
        value: 1.0,
        currency: "INR",
      });
    }
  }, []);

  useEffect(() => {
    if (isChat) {
      const timer = setTimeout(() => {
        window.location.href = waHref;
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isChat, waHref]);

  return (
    <div
      className="flex min-h-screen flex-col overflow-x-hidden text-white antialiased"
      style={{
        fontFamily: "var(--font-dm-sans), sans-serif",
        background:
          "radial-gradient(800px 420px at 80% 10%, rgba(255, 224, 214, 0.1) 0%, transparent 65%), linear-gradient(165deg, #8B2B21 0%, #78231A 55%, #6A1D15 100%)",
      }}
    >
      {/* Minimal Header */}
      <header className="border-b border-[#EFE9E7] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-[72px]">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Book My Corporate Party Home">
            <img
              src="/images/bmcp-logo-img.png"
              alt="Book My Corporate Party"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>
          <a
            href={PHONE_HREF}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#D9CFCD] bg-white px-4 text-sm font-semibold text-[#80281F] transition hover:border-[#80281F] hover:bg-[#FBF3F1] active:scale-[0.98]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
            <span>Call us</span>
          </a>
        </div>
      </header>

      {/* Main Confirmation */}
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16">
        <div className="bmcp-pop-in mb-6 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/95">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1 className="text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px]">
          Thank you. Your 5 quotes are on the way.
        </h1>

        <p className="mt-4 text-[16px] leading-relaxed text-white/90 sm:text-[17px]">
          {isChat
            ? "We've received your details. Redirecting you to WhatsApp now…"
            : "We will send them on WhatsApp within 30 minutes."}
        </p>

        {/* Request Card */}
        <div className="mt-8 rounded-2xl bg-white p-5 text-[#1B1615] shadow-[0_24px_60px_rgba(32,9,7,0.3)] sm:p-6">
          <p className="text-[13px] font-semibold text-[#6B5F5D]">Your request</p>
          <p className="mt-1 text-[18px] font-bold leading-snug text-[#1B1615] sm:text-[19px]">
            {requestSummary || "Corporate party venue enquiry"}
          </p>

          <p className="mt-4 text-[14.5px] leading-[1.55] text-[#4F4543]">
            For a closer match, message us your budget and the type of venue you like.
          </p>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-5 text-[15.5px] font-bold text-white shadow-[0_6px_18px_rgba(22,101,52,0.28)] transition hover:bg-[#14532D] active:scale-[0.985]"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Open WhatsApp chat</span>
          </a>
        </div>

        <p className="mt-7 text-[15.5px] text-white/90">
          Prefer to talk? Call{" "}
          <a
            href={PHONE_HREF}
            className="font-bold text-white underline underline-offset-4 transition hover:text-[#FDE68A]"
          >
            {PHONE_DISPLAY}
          </a>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-[13.5px] text-white/75">
          <Link href="/" className="inline-flex items-center gap-1.5 transition hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to home</span>
          </Link>
          <a
            href="/api/download-pdf"
            download="bookmycorporateparty.pdf"
            className="inline-flex items-center gap-1.5 transition hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download brochure (PDF)</span>
          </a>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-4 pb-6 text-[12px] text-white/60 sm:px-6">
        © 2026 BookMyCorporateParty.com. All rights reserved.
      </footer>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense>
      <ThankYouContent />
    </Suspense>
  );
}
