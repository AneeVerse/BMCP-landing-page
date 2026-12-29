"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Phone,
  ArrowRight,
  ChevronRight,
  Clock,
  ShieldCheck,
  MessageCircle,
  Loader2,
  MapPin,
  Mail,
} from "lucide-react";
import useGeoLocation from "../hooks/useGeoLocation";
import { WA } from "../lib/whatsapp";

const PHONE_DISPLAY = "9333 74 9333";
const PHONE_HREF = "tel:+919333749333";

const CITIES = ["Mumbai", "Navi Mumbai", "Pune", "Thane", "Other"] as const;
const GUEST_RANGES = ["20–50", "51–150", "151–500", "500+"] as const;
const EVENT_TYPES = [
  "Office party",
  "Team offsite",
  "Annual day",
  "Family day",
  "Catering",
] as const;

const REVIEWS = [
  {
    quote:
      "We not only got the right pricing and a good venue, but a lot of our requirements were taken care of by Book My Corporate Party team.",
    author: "Sonali Ramaiya",
    context: "company new year party",
    initial: "S",
    badgeBg: "#4F46E5",
  },
  {
    quote:
      "Their professionalism and seamless coordination has made our events smooth and successful, and saved a lot of our time on logistics.",
    author: "Rakshavati Poojari",
    context: "corporate events",
    initial: "R",
    badgeBg: "#9333EA",
  },
  {
    quote:
      "They planned our corporate outing, it was really well planned and executed.",
    author: "Esha Kamble",
    context: "corporate outing",
    initial: "E",
    badgeBg: "#DC2626",
  },
] as const;

const VENUES = [
  {
    name: "Nightclubs",
    capacity: "30 to 200+ guests",
    img: "/images/what-you-can-book/nightclubs.png",
  },
  {
    name: "Banquets",
    capacity: "100 to 2,000+ guests",
    img: "/images/what-you-can-book/banquets.png",
  },
  {
    name: "Villas",
    capacity: "20 to 150 guests",
    img: "/images/what-you-can-book/villas.png",
  },
  {
    name: "Open lawns",
    capacity: "100 to 2,000+ guests",
    img: "/images/what-you-can-book/open-lawn.png",
  },
] as const;

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Send your details",
    desc: "City, guests and event type. It takes 30 seconds.",
  },
  {
    step: "2",
    title: "Compare 5 quotes on WhatsApp",
    desc: "Photos, inclusions and per-person prices, side by side.",
  },
  {
    step: "3",
    title: "Pick one, we run the rest",
    desc: "Menu, DJ, decor and activities, with one contact for everything.",
  },
] as const;

const FAQS = [
  {
    q: "Can I visit the venue first?",
    a: "Yes. We arrange site visits for corporate clients before you finalise.",
  },
  {
    q: "Can I book for 15 to 20 people?",
    a: "Yes. Cafes, lounges and private dining rooms work well for smaller groups.",
  },
  {
    q: "Do you plan the full event?",
    a: "Yes. Venue only, or venue with food, DJ, stage, branding and team activities.",
  },
] as const;

const BRAND_LOGOS = [
  {
    name: "Accenture",
    node: (
      <img
        src="/images/logos/new/Accenture_logo.svg"
        alt="Accenture"
        className="h-6 sm:h-7 w-auto max-w-[120px] object-contain"
      />
    ),
  },
  {
    name: "IBM",
    node: (
      <img
        src="/images/logos/new/ibm-logo.png"
        alt="IBM"
        className="h-12 sm:h-14 w-auto max-w-[128px] object-contain"
      />
    ),
  },
  {
    name: "JSW",
    node: (
      <img
        src="/images/logos/new/jsw.png"
        alt="JSW"
        className="h-7 sm:h-8 w-auto max-w-[92px] object-contain"
      />
    ),
  },
  {
    name: "Maersk",
    node: (
      <img
        src="/images/logos/maersk.jpg"
        alt="Maersk"
        className="h-6 sm:h-7 w-auto max-w-[120px] object-contain mix-blend-multiply"
      />
    ),
  },
  {
    name: "WeWork",
    node: (
      <img
        src="/images/logos/wework.jpg"
        alt="WeWork"
        className="h-6 sm:h-7 w-auto max-w-[116px] object-contain mix-blend-multiply"
      />
    ),
  },
  {
    name: "CDSL",
    node: (
      <img
        src="/images/logos/new/CDSL Logo.png"
        alt="CDSL"
        className="h-8 sm:h-9 w-auto max-w-[112px] object-contain"
      />
    ),
  },
  {
    name: "Intuit",
    node: (
      <svg
        width="92"
        height="22"
        viewBox="0 0 260 53"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Intuit"
        className="h-5 sm:h-[22px] w-auto"
      >
        <path
          d="M133.457 30.1055C133.457 42.7658 143.954 52.0264 157.29 52.0264C170.625 52.0264 181.134 42.7658 181.134 30.1055V1.01878H168.221V28.6059C168.221 35.4397 163.482 40.0414 157.255 40.0414C151.028 40.0414 146.289 35.4626 146.289 28.6059V1.01878H133.377L133.457 30.1055ZM215.635 12.6603H231.042V51.0648H243.954V12.6603H259.362V0.995884H215.635V12.6603ZM207.29 0.995884H194.378V51.0648H207.29V0.995884ZM81.2933 12.6603H96.7008V51.0648H109.613V12.6603H125.009V0.995884H81.2933V12.6603ZM13.5502 0.995884H0.638062V51.0648H13.5502V0.995884ZM74.4938 21.9095C74.4938 9.24913 63.9969 0 50.6498 0C37.3026 0 26.8058 9.24913 26.8058 21.9095V51.0648H39.7179V23.4777C39.7179 16.6439 44.457 12.0422 50.6841 12.0422C56.9112 12.0422 61.6503 16.621 61.6503 23.4777V51.0648H74.5624L74.4823 21.9095H74.4938Z"
          fill="#236CFF"
        />
      </svg>
    ),
  },
  {
    name: "WTW",
    node: (
      <img
        src="/images/logos/wtw.jpg"
        alt="WTW"
        className="h-7 sm:h-8 w-auto max-w-[92px] object-contain mix-blend-multiply"
      />
    ),
  },
];

function GoogleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.414 0 .004 5.408 0 12.044c0 2.123.555 4.197 1.608 6.02L0 24l6.128-1.608a11.847 11.847 0 0 0 5.922 1.583h.005c6.637 0 12.046-5.41 12.051-12.048a11.82 11.82 0 0 0-3.526-8.528" />
    </svg>
  );
}

function sanitizePhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits.slice(0, 10);
}

export default function BMCPLanding() {
  const router = useRouter();
  const userGeo = useGeoLocation();

  const [step, setStep] = useState<1 | 2>(1);
  const [city, setCity] = useState<string>("");
  const [otherCity, setOtherCity] = useState<string>("");
  const [guests, setGuests] = useState<string>("");
  const [eventType, setEventType] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  const [whatsappNumber, setWhatsappNumber] = useState<string>("");

  const [step1Error, setStep1Error] = useState<string>("");
  const [step2Error, setStep2Error] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scrolledPastHero, setScrolledPastHero] = useState<boolean>(false);
  const [formHighlight, setFormHighlight] = useState<boolean>(false);

  const [utmData, setUtmData] = useState({
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    utmContent: "",
    gclid: "",
    source: "",
  });

  const formCardRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const visitorTracked = useRef(false);
  const isSubmittedRef = useRef(false);
  const partialSentRef = useRef(false);
  const latestRef = useRef({
    city: "",
    otherCity: "",
    guests: "",
    eventType: "",
    name: "",
    companyName: "",
    whatsappNumber: "",
    utmData,
    userGeo,
  });

  useEffect(() => {
    latestRef.current = {
      city,
      otherCity,
      guests,
      eventType,
      name,
      companyName,
      whatsappNumber,
      utmData,
      userGeo,
    };
  }, [city, otherCity, guests, eventType, name, companyName, whatsappNumber, utmData, userGeo]);

  // Capture UTM params on mount
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const src = p.get("utm_source") || "";
    const srcLower = src.toLowerCase();
    const mapped = srcLower.includes("google")
      ? "Google"
      : srcLower.includes("instagram")
        ? "Instagram"
        : srcLower.includes("facebook")
          ? "Facebook"
          : srcLower.includes("whatsapp")
            ? "WhatsApp"
            : srcLower.includes("friend") || srcLower.includes("referral")
              ? "Friend"
              : src
                ? "Other"
                : "";

    setUtmData({
      utmSource: src,
      utmMedium: p.get("utm_medium") || "",
      utmCampaign: p.get("utm_campaign") || "",
      utmTerm: p.get("utm_term") || "",
      utmContent: p.get("utm_content") || "",
      gclid: p.get("gclid") || "",
      source: mapped,
    });
  }, []);

  // Track visitor once geo resolves
  useEffect(() => {
    if (!userGeo || visitorTracked.current) return;
    visitorTracked.current = true;
    fetch("/api/track-visitor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ip: userGeo.ip,
        city: userGeo.city,
        region: userGeo.region,
        country: userGeo.country,
        pincode: userGeo.pincode,
        pageUrl: window.location.href,
        referrer: document.referrer || "Direct",
        userAgent: navigator.userAgent,
      }),
    }).catch(() => {});
  }, [userGeo]);

  // Subtle desktop header CTA visibility after scrolling past form
  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Partial lead capture on tab close/hide once name + 10-digit phone exist
  useEffect(() => {
    const sendPartial = () => {
      if (partialSentRef.current || isSubmittedRef.current) return;
      const d = latestRef.current;
      if (!d.name.trim() || d.whatsappNumber.length !== 10) return;

      partialSentRef.current = true;
      const resolvedCity =
        d.city === "Other" && d.otherCity.trim() ? d.otherCity.trim() : d.city || "Mumbai";

      fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          isPartial: true,
          eventType: d.eventType || "Corporate event",
          occasion: d.eventType || "Corporate event",
          city: resolvedCity,
          guests: d.guests,
          name: d.name.trim(),
          companyName: d.companyName.trim(),
          phone: d.whatsappNumber,
          source: d.utmData.source || "Website",
          whatsapp: true,
          event: d.eventType || "Corporate Party Enquiry",
          userLocation: d.userGeo
            ? `${d.userGeo.city}, ${d.userGeo.region}, ${d.userGeo.country}`
            : "Unknown",
          userPincode: d.userGeo ? d.userGeo.pincode : "Unknown",
          userIp: d.userGeo ? d.userGeo.ip : "Unknown",
          utmSource: d.utmData.utmSource,
          utmMedium: d.utmData.utmMedium,
          utmCampaign: d.utmData.utmCampaign,
          utmTerm: d.utmData.utmTerm,
          utmContent: d.utmData.utmContent,
          gclid: d.utmData.gclid,
        }),
      }).catch(() => {});
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") sendPartial();
    };
    window.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("beforeunload", sendPartial);
    return () => {
      window.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("beforeunload", sendPartial);
    };
  }, []);

  const displayCity = city === "Other" && otherCity.trim() ? otherCity.trim() : city;
  const summaryLine = [eventType, displayCity, guests ? `${guests} guests` : ""]
    .filter(Boolean)
    .join(", ");

  const scrollToForm = () => {
    const el = formCardRef.current;
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      setFormHighlight(true);
      setTimeout(() => setFormHighlight(false), 1200);
      if (step === 2) {
        setTimeout(() => nameInputRef.current?.focus(), 420);
      }
    }
  };

  const handleNext = () => {
    if (!city) {
      setStep1Error("Please pick a city to continue.");
      return;
    }
    if (!guests) {
      setStep1Error("Please select your expected guest count.");
      return;
    }
    if (!eventType) {
      setStep1Error("Please choose the type of event.");
      return;
    }
    setStep1Error("");
    setStep2Error("");
    setStep(2);
    setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 180);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanPhone = sanitizePhoneInput(whatsappNumber);

    if (!trimmedName) {
      setStep2Error("Please enter your name.");
      nameInputRef.current?.focus();
      return;
    }
    if (cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      setStep2Error("Please enter a valid 10-digit Indian WhatsApp number.");
      return;
    }

    setStep2Error("");
    setSubmitting(true);
    isSubmittedRef.current = true;

    const finalCity = displayCity || "Mumbai";
    const finalEvent = eventType || "Office party";
    const finalGuests = guests || "51–150";

    try {
      const res = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: finalEvent,
          occasion: finalEvent,
          event: finalEvent,
          city: finalCity,
          guests: finalGuests,
          name: trimmedName,
          companyName: companyName.trim(),
          phone: cleanPhone,
          source: utmData.source || "Website",
          whatsapp: true,
          userLocation: userGeo
            ? `${userGeo.city}, ${userGeo.region}, ${userGeo.country}`
            : "Unknown",
          userPincode: userGeo ? userGeo.pincode : "Unknown",
          userIp: userGeo ? userGeo.ip : "Unknown",
          utmSource: utmData.utmSource,
          utmMedium: utmData.utmMedium,
          utmCampaign: utmData.utmCampaign,
          utmTerm: utmData.utmTerm,
          utmContent: utmData.utmContent,
          gclid: utmData.gclid,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        isSubmittedRef.current = false;
        setStep2Error(data.message || "Could not send your request. Please try again.");
        setSubmitting(false);
        return;
      }

      try {
        sessionStorage.setItem(
          "bmcp_last_request",
          JSON.stringify({
            event: finalEvent,
            city: finalCity,
            guests: finalGuests,
            name: trimmedName,
            company: companyName.trim(),
          })
        );
      } catch {}

      const qs = new URLSearchParams({
        event: finalEvent,
        city: finalCity,
        guests: finalGuests,
        name: trimmedName,
        ...(companyName.trim() ? { company: companyName.trim() } : {}),
      });
      router.push(`/thank-you?${qs.toString()}`);
    } catch {
      isSubmittedRef.current = false;
      setStep2Error("Network error. Please try again or call us directly.");
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-white text-[#1B1615] antialiased selection:bg-[#80281F] selection:text-white"
      style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
    >
      {/* ===== HEADER ===== */}
      <header className="sticky top-0 z-40 border-b border-[#EFE9E7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-[72px]">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Book My Corporate Party Home">
            <img
              src="/images/bmcp-logo-img.png"
              alt="Book My Corporate Party"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {scrolledPastHero && (
              <button
                type="button"
                onClick={scrollToForm}
                className="hidden h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#C62828] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#AD1F1F] active:scale-[0.98] md:inline-flex"
              >
                Get 5 quotes
              </button>
            )}
            <a
              href={PHONE_HREF}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#D9CFCD] bg-white px-4 text-sm font-semibold text-[#80281F] transition hover:border-[#80281F] hover:bg-[#FBF3F1] active:scale-[0.98]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
              <span>Call us</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ===== HERO + 2-STEP LEAD FORM ===== */}
        <section
          className="relative overflow-hidden text-white"
          style={{
            background:
              "radial-gradient(900px 480px at 85% 15%, rgba(255, 224, 214, 0.12) 0%, transparent 65%), linear-gradient(160deg, #8B2B21 0%, #78231A 55%, #6A1D15 100%)",
          }}
        >
          <div className="mx-auto max-w-6xl px-4 pb-8 pt-5 sm:px-6 sm:pt-10 md:pb-16 md:pt-14 lg:py-16">
            <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-12">
              {/* Left: Headline & Trust */}
              <div className="lg:col-span-6 xl:col-span-7">
                <h1 className="text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[48px] xl:text-[52px]">
                  Get 5 corporate party venue quotes in 30 minutes
                </h1>

                <div className="mt-3 inline-flex flex-wrap items-center gap-2 text-[14px] font-medium text-white/95 sm:mt-5 sm:text-base">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1">
                    <GoogleIcon className="h-3.5 w-3.5" />
                    <span className="font-bold tabular-nums">4.8</span>
                    <span className="text-white/95">on Google</span>
                  </span>
                  <span className="text-white/90">Trusted by 500+ brands.</span>
                </div>

                {/* Desktop value cues — keeps mobile clean above the fold */}
                <ul className="mt-8 hidden space-y-3.5 text-[15px] text-white/90 lg:block">
                  {[
                    {
                      icon: <Clock className="h-4 w-4 text-[#FCD34D]" />,
                      text: "Side-by-side photos, inclusions & per-person pricing in 30 minutes",
                    },
                    {
                      icon: <ShieldCheck className="h-4 w-4 text-[#86EFAC]" />,
                      text: "100% free for HR & Admin teams — zero hidden markup",
                    },
                    {
                      icon: <MessageCircle className="h-4 w-4 text-[#86EFAC]" />,
                      text: "Delivered directly on WhatsApp — no endless cold calls",
                    },
                  ].map((item) => (
                    <li key={item.text} className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10">
                        {item.icon}
                      </span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: White 2-Step Lead Form Card */}
              <div className="lg:col-span-6 xl:col-span-5">
                <div
                  id="quote-form"
                  ref={formCardRef}
                  className={`scroll-mt-24 rounded-2xl bg-white p-4 text-[#1B1615] shadow-[0_24px_60px_rgba(32,9,7,0.3)] transition-all duration-300 sm:p-6 ${
                    formHighlight ? "ring-4 ring-white/50" : ""
                  }`}
                >
                  {/* Card Header + Progress */}
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#1B1615] sm:text-[20px]">
                      {step === 1 ? "Tell us about the event" : "Your contact details"}
                    </h2>
                    <span className="shrink-0 text-[12.5px] font-medium text-[#6B5F5D] tabular-nums sm:text-[13px]">
                      Step {step} of 2
                    </span>
                  </div>

                  {/* Sleek 2-segment progress bar */}
                  <div className="mt-2.5 mb-4 grid grid-cols-2 gap-1.5 sm:mt-3 sm:mb-5" aria-hidden="true">
                    <div className="h-1 rounded-full bg-[#80281F]" />
                    <div
                      className={`h-1 rounded-full transition-colors duration-300 ${
                        step === 2 ? "bg-[#80281F]" : "bg-[#EFE6E4]"
                      }`}
                    />
                  </div>

                  {step === 1 ? (
                    <div key="step-1" className="bmcp-step-in space-y-3.5 sm:space-y-4">
                      {/* City */}
                      <div>
                        <p className="mb-1.5 text-[14px] font-semibold text-[#1B1615] sm:mb-2 sm:text-[14.5px]">
                          Which city?
                        </p>
                        <div className="grid grid-cols-[1fr_1.45fr_0.85fr] gap-2">
                          {CITIES.slice(0, 3).map((item) => {
                            const active = city === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => {
                                  setCity(item);
                                  setStep1Error("");
                                }}
                                aria-pressed={active}
                                className={`flex min-h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border px-2 py-2 text-[12.5px] font-semibold transition-all duration-150 active:scale-[0.97] sm:min-h-[44px] sm:text-[13.5px] ${
                                  active
                                    ? "border-[#80281F] bg-[#FBF3F1] text-[#80281F] ring-1 ring-[#80281F]"
                                    : "border-[#D8D0CE] bg-white text-[#1B1615] hover:border-[#A89693] hover:bg-[#FAF7F6]"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {CITIES.slice(3).map((item) => {
                            const active = city === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => {
                                  setCity(item);
                                  setStep1Error("");
                                }}
                                aria-pressed={active}
                                className={`flex min-h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border px-3 py-2 text-[12.5px] font-semibold transition-all duration-150 active:scale-[0.97] sm:min-h-[44px] sm:text-[13.5px] ${
                                  active
                                    ? "border-[#80281F] bg-[#FBF3F1] text-[#80281F] ring-1 ring-[#80281F]"
                                    : "border-[#D8D0CE] bg-white text-[#1B1615] hover:border-[#A89693] hover:bg-[#FAF7F6]"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>

                        {city === "Other" && (
                          <div className="bmcp-step-in mt-2.5">
                            <input
                              type="text"
                              value={otherCity}
                              onChange={(e) => setOtherCity(e.target.value)}
                              placeholder="Enter city name (optional)"
                              aria-label="Enter city name"
                              className="h-11 w-full rounded-xl border border-[#D8D0CE] bg-white px-3.5 text-[14px] text-[#1B1615] outline-none placeholder:text-[#9A8E8C] transition focus:border-[#80281F] focus:ring-2 focus:ring-[#80281F]/15"
                            />
                          </div>
                        )}
                      </div>

                      {/* Guests */}
                      <div>
                        <p className="mb-1.5 text-[14px] font-semibold text-[#1B1615] sm:mb-2 sm:text-[14.5px]">
                          How many guests?
                        </p>
                        <div className="grid grid-cols-4 gap-2">
                          {GUEST_RANGES.map((item) => {
                            const active = guests === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => {
                                  setGuests(item);
                                  setStep1Error("");
                                }}
                                aria-pressed={active}
                                className={`flex min-h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border px-1 py-2 text-[12.5px] font-semibold tabular-nums transition-all duration-150 active:scale-[0.97] sm:min-h-[44px] sm:text-[13.5px] ${
                                  active
                                    ? "border-[#80281F] bg-[#FBF3F1] text-[#80281F] ring-1 ring-[#80281F]"
                                    : "border-[#D8D0CE] bg-white text-[#1B1615] hover:border-[#A89693] hover:bg-[#FAF7F6]"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Event type */}
                      <div>
                        <p className="mb-1.5 text-[14px] font-semibold text-[#1B1615] sm:mb-2 sm:text-[14.5px]">
                          What type of event?
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {EVENT_TYPES.slice(0, 3).map((item) => {
                            const active = eventType === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => {
                                  setEventType(item);
                                  setStep1Error("");
                                }}
                                aria-pressed={active}
                                className={`flex min-h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border px-1.5 py-2 text-[12.5px] font-semibold transition-all duration-150 active:scale-[0.97] sm:min-h-[44px] sm:text-[13.5px] ${
                                  active
                                    ? "border-[#80281F] bg-[#FBF3F1] text-[#80281F] ring-1 ring-[#80281F]"
                                    : "border-[#D8D0CE] bg-white text-[#1B1615] hover:border-[#A89693] hover:bg-[#FAF7F6]"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {EVENT_TYPES.slice(3).map((item) => {
                            const active = eventType === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => {
                                  setEventType(item);
                                  setStep1Error("");
                                }}
                                aria-pressed={active}
                                className={`flex min-h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border px-3 py-2 text-[12.5px] font-semibold transition-all duration-150 active:scale-[0.97] sm:min-h-[44px] sm:text-[13.5px] ${
                                  active
                                    ? "border-[#80281F] bg-[#FBF3F1] text-[#80281F] ring-1 ring-[#80281F]"
                                    : "border-[#D8D0CE] bg-white text-[#1B1615] hover:border-[#A89693] hover:bg-[#FAF7F6]"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {step1Error && (
                        <p
                          role="alert"
                          className="rounded-lg bg-[#FEF2F2] px-3 py-2 text-[13px] font-medium text-[#B91C1C]"
                        >
                          {step1Error}
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={handleNext}
                        className="mt-1 flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C62828] text-[16px] font-bold text-white shadow-[0_6px_18px_rgba(198,40,40,0.28)] transition hover:bg-[#AD1F1F] active:scale-[0.985]"
                      >
                        <span>Next</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                      </button>

                      <p className="text-center text-[13px] text-[#6B5F5D]">
                        Free for HR teams. We reply on WhatsApp.
                      </p>
                    </div>
                  ) : (
                    <form key="step-2" onSubmit={handleSubmit} className="bmcp-step-in space-y-4" noValidate>
                      {/* Selected summary pill */}
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F0DCD7] bg-[#FBF3F1] px-3.5 py-2.5">
                        <p className="text-[13.5px] font-semibold leading-snug text-[#1B1615]">
                          {summaryLine}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setStep2Error("");
                            setStep(1);
                          }}
                          className="shrink-0 cursor-pointer text-[13px] font-semibold text-[#80281F] underline underline-offset-2 transition hover:text-[#5C1A13]"
                        >
                          Change
                        </button>
                      </div>

                      {/* Name */}
                      <div>
                        <label
                          htmlFor="lead-name"
                          className="mb-1.5 block text-[14px] font-semibold text-[#1B1615]"
                        >
                          Your name
                        </label>
                        <input
                          ref={nameInputRef}
                          id="lead-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            setStep2Error("");
                          }}
                          placeholder="e.g. Priya Sharma"
                          className="h-[46px] w-full rounded-xl border border-[#D8D0CE] bg-white px-3.5 text-[15px] text-[#1B1615] outline-none placeholder:text-[#9A8E8C] transition focus:border-[#80281F] focus:ring-2 focus:ring-[#80281F]/15"
                        />
                      </div>

                      {/* Company name */}
                      <div>
                        <label
                          htmlFor="lead-company"
                          className="mb-1.5 block text-[14px] font-semibold text-[#1B1615]"
                        >
                          Company name
                        </label>
                        <input
                          id="lead-company"
                          type="text"
                          autoComplete="organization"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g. Accenture India"
                          className="h-[46px] w-full rounded-xl border border-[#D8D0CE] bg-white px-3.5 text-[15px] text-[#1B1615] outline-none placeholder:text-[#9A8E8C] transition focus:border-[#80281F] focus:ring-2 focus:ring-[#80281F]/15"
                        />
                      </div>

                      {/* WhatsApp number */}
                      <div>
                        <label
                          htmlFor="lead-phone"
                          className="mb-1.5 block text-[14px] font-semibold text-[#1B1615]"
                        >
                          WhatsApp number
                        </label>
                        <div className="flex h-[46px] overflow-hidden rounded-xl border border-[#D8D0CE] bg-white transition focus-within:border-[#80281F] focus-within:ring-2 focus-within:ring-[#80281F]/15">
                          <span className="flex shrink-0 items-center border-r border-[#EAE2E0] bg-[#FAF7F6] px-3 text-[14px] font-semibold text-[#645957] tabular-nums">
                            +91
                          </span>
                          <input
                            id="lead-phone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            maxLength={14}
                            value={whatsappNumber}
                            onChange={(e) => {
                              setWhatsappNumber(sanitizePhoneInput(e.target.value));
                              setStep2Error("");
                            }}
                            placeholder="10-digit mobile number"
                            className="h-full w-full min-w-0 bg-transparent px-3.5 text-[15px] text-[#1B1615] outline-none tabular-nums placeholder:text-[#9A8E8C]"
                          />
                        </div>
                      </div>

                      {step2Error && (
                        <p
                          role="alert"
                          className="rounded-lg bg-[#FEF2F2] px-3 py-2 text-[13px] font-medium text-[#B91C1C]"
                        >
                          {step2Error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="mt-1 flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C62828] text-[16px] font-bold text-white shadow-[0_6px_18px_rgba(198,40,40,0.28)] transition hover:bg-[#AD1F1F] active:scale-[0.985] disabled:cursor-wait disabled:opacity-80"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending request…</span>
                          </>
                        ) : (
                          <span>Send me 5 quotes</span>
                        )}
                      </button>

                      <p className="text-center text-[13px] text-[#6B5F5D]">
                        Free for HR teams. We reply on WhatsApp.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== COMPANIES THAT HAVE BOOKED WITH US ===== */}
        <section className="border-b border-[#F1EAE8] bg-white py-10 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-center text-[14px] font-semibold text-[#645957] sm:text-[15px]">
              Companies that have booked with us
            </p>
            <div className="mt-6 grid grid-cols-2 items-center justify-items-center gap-x-6 gap-y-6 sm:grid-cols-4 lg:gap-x-10">
              {BRAND_LOGOS.map((brand) => (
                <div
                  key={brand.name}
                  className="flex h-12 w-full items-center justify-center opacity-90 grayscale-[15%] transition duration-200 hover:opacity-100 hover:grayscale-0"
                  title={brand.name}
                >
                  {brand.node}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== GOOGLE REVIEWS ===== */}
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#1B1615] sm:text-[32px]">
                What HR teams say on Google
              </h2>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#EAE2E0] bg-[#FAF7F6] px-3.5 py-1.5 text-[13px] font-semibold text-[#1B1615]">
                <GoogleIcon className="h-4 w-4" />
                <span className="tabular-nums">4.8</span>
                <span className="text-[#F59E0B]" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
              </div>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-3 md:gap-6">
              {REVIEWS.map((review) => (
                <article
                  key={review.author}
                  className="flex flex-col justify-between rounded-2xl border border-[#EFE7E5] bg-[#FFFCFB] p-5 transition duration-200 hover:border-[#DEC9C4] hover:shadow-[0_10px_28px_rgba(128,40,31,0.06)] sm:p-6"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[14px] tracking-wide text-[#F59E0B]" aria-hidden="true">
                        ★★★★★
                      </span>
                      <GoogleIcon className="h-4 w-4 opacity-80" />
                    </div>
                    <p className="text-[15.5px] leading-[1.58] text-[#1B1615]">
                      “{review.quote}”
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-3 border-t border-[#F3ECEA] pt-4">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white"
                      style={{ backgroundColor: review.badgeBg }}
                      aria-hidden="true"
                    >
                      {review.initial}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-[#1B1615]">
                        {review.author}
                      </p>
                      <p className="truncate text-[13px] text-[#645957]">
                        {review.context}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== VENUES ===== */}
        <section className="bg-[#FBF3F1] py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#1B1615] sm:text-[32px]">
              Venues for 20 to 2,000 guests
            </h2>

            <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {VENUES.map((venue) => (
                <button
                  key={venue.name}
                  type="button"
                  onClick={scrollToForm}
                  className="group cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#80281F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF3F1] rounded-2xl"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E8DCD8] shadow-[0_6px_18px_rgba(27,22,21,0.08)]">
                    <img
                      src={venue.img}
                      alt={venue.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3 className="mt-3 text-[17px] font-bold tracking-[-0.015em] text-[#1B1615] transition group-hover:text-[#80281F] sm:text-[18px]">
                    {venue.name}
                  </h3>
                  <p className="mt-0.5 text-[14px] text-[#645957] tabular-nums">
                    {venue.capacity}
                  </p>
                </button>
              ))}
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-[#4F4543] sm:text-[15.5px]">
              Also lounges, sports bars, yachts, water parks and office catering.
            </p>
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#1B1615] sm:text-[32px]">
              How it works
            </h2>

            <ol className="mt-7 grid gap-6 md:grid-cols-3 md:gap-8">
              {HOW_IT_WORKS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-4 md:flex-col md:gap-3.5 md:rounded-2xl md:border md:border-[#EFE7E5] md:bg-[#FFFCFB] md:p-6"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FBF3F1] text-[16px] font-bold text-[#80281F] tabular-nums ring-1 ring-[#EAD3CE]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold leading-snug text-[#1B1615] sm:text-[18px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.55] text-[#645957]">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== COMMON QUESTIONS ===== */}
        <section className="border-t border-[#F1EAE8] bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-6xl">
            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#1B1615] sm:text-[32px]">
              Common questions
            </h2>

            <div className="mt-5 divide-y divide-[#EAE2E0] border-y border-[#EAE2E0]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-4.5 text-left transition hover:text-[#80281F] sm:py-5"
                    >
                      <span className="flex items-center gap-2.5 text-[16px] font-bold text-[#1B1615] sm:text-[17px]">
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 text-[#80281F] transition-transform duration-200 ${
                            isOpen ? "rotate-90" : ""
                          }`}
                          strokeWidth={2.5}
                        />
                        {faq.q}
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-200 ease-out ${
                        isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pl-6.5 text-[15px] leading-[1.6] text-[#645957]">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* ===== CLOSING CTA + COMPACT FOOTER ===== */}
      <footer
        className="text-white pb-24 md:pb-10"
        style={{
          background:
            "radial-gradient(700px 300px at 15% 0%, rgba(255, 224, 214, 0.09) 0%, transparent 65%), #80281F",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-14">
          <div className="max-w-xl">
            <h2 className="text-[28px] font-bold leading-[1.16] tracking-[-0.025em] text-white sm:text-[36px]">
              Stop calling 20 venues. Get 5 quotes from us.
            </h2>

            <button
              type="button"
              onClick={scrollToForm}
              className="mt-6 inline-flex h-[52px] w-full cursor-pointer items-center justify-center rounded-xl bg-white px-7 text-[15.5px] font-bold text-[#80281F] shadow-[0_8px_24px_rgba(27,9,7,0.2)] transition hover:bg-[#FBF3F1] active:scale-[0.985] sm:w-auto"
            >
              Fill the 30-second form
            </button>
          </div>

          <div className="mt-8 space-y-2 text-[14.5px] text-white/90 sm:flex sm:items-center sm:gap-6 sm:space-y-0">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-white/75" />
              <span>Kamdhenu Commerz, Kharghar, Navi Mumbai</span>
            </p>
            <a
              href="mailto:info@bookmycorporateparty.com"
              className="flex items-center gap-2 transition hover:text-white hover:underline underline-offset-2"
            >
              <Mail className="h-4 w-4 shrink-0 text-white/75" />
              <span>info@bookmycorporateparty.com</span>
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5 text-[12.5px] text-white/70 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 BookMyCorporateParty.com. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/privacy" className="transition hover:text-white">
                Privacy
              </Link>
              <Link href="/terms" className="transition hover:text-white">
                Terms
              </Link>
              <a
                href="https://www.aneeverse.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <span>Managed by Aneeverse</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ===== STICKY MOBILE BOTTOM BAR (shown after scrolling past hero form) ===== */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-[#EAE2E0] bg-white/95 px-4 pt-2.5 backdrop-blur-md shadow-[0_-8px_24px_rgba(27,22,21,0.08)] transition-all duration-300 md:hidden ${
          scrolledPastHero
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-full opacity-0 pointer-events-none"
        }`}
        style={{ paddingBottom: "calc(10px + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <button
            type="button"
            onClick={scrollToForm}
            className="flex h-[48px] cursor-pointer items-center justify-center rounded-xl bg-[#C62828] px-3 text-[15px] font-bold text-white shadow-[0_4px_14px_rgba(198,40,40,0.28)] transition hover:bg-[#AD1F1F] active:scale-[0.98]"
          >
            Get 5 quotes
          </button>
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[48px] items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-[#166534] bg-white px-3 text-[15px] font-bold text-[#166534] transition hover:bg-[#F0FDF4] active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp us</span>
          </a>
        </div>
      </div>

    </div>
  );
}
