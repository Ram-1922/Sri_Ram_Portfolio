"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data";
import {
  Send,
  Phone,
  Mail,
  User,
  MessageSquare,
  ThumbsUp,
  Sparkles,
  Check,
  Copy,
  RotateCcw,
  Terminal,
  CircleAlert,
  ChevronDown,
  Search,
} from "lucide-react";
import dynamic from "next/dynamic";
import { EXPAND_SECTIONS_EVENT } from "@/components/SmoothScroll";
import { Dock, DockIcon } from "@/components/ui/dock";
import Magnetic from "@/components/ui/Magnetic";
import { SectionOrbitalCircle } from "@/components/ui/SectionOrbitalCircle";

const HologramResume = dynamic(() => import("@/components/ui/HologramResume"), { ssr: false });

export type IconProps = React.HTMLAttributes<SVGElement>;

const Icons = {
  linkedin: (props: IconProps) => (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  ),
  github: (props: IconProps) => (
    <svg viewBox="0 0 438.549 438.549" {...props}>
      <path
        fill="currentColor"
        d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8-33.598-19.607-70.277-29.408-110.063-29.408-39.781 0-76.472 9.804-110.063 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.854 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.419-1.996 2.475-2.282 3.711-5.14 3.711-8.562 0-.571-.049-5.708-.144-15.417a2549.81 2549.81 0 01-.144-25.406l-6.567 1.136c-4.187.767-9.469 1.092-15.846 1-6.374-.089-12.991-.757-19.842-1.999-6.854-1.231-13.229-4.086-19.13-8.559-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.899-9.233-8.992-14.559-4.093-5.331-8.232-8.945-12.419-10.848l-1.999-1.431c-1.332-.951-2.568-2.098-3.711-3.429-1.142-1.331-1.997-2.663-2.568-3.997-.572-1.335-.098-2.43 1.427-3.289 1.525-.859 4.281-1.276 8.28-1.276l5.708.853c3.807.763 8.516 3.042 14.133 6.851 5.614 3.806 10.229 8.754 13.846 14.842 4.38 7.806 9.657 13.754 15.846 17.847 6.184 4.093 12.419 6.136 18.699 6.136 6.28 0 11.704-.476 16.274-1.423 4.565-.952 8.848-2.383 12.847-4.285 1.713-12.758 6.377-22.559 13.988-29.41-10.848-1.14-20.601-2.857-29.264-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.979-3.901-12.374-5.852-26.648-5.852-42.826 0-23.035 7.52-42.637 22.557-58.817-7.044-17.318-6.379-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.85 4.283 18.794 7.952 23.84 10.994 5.046 3.041 9.089 5.618 12.135 7.708 17.705-4.947 35.976-7.421 54.818-7.421s37.117 2.474 54.823 7.421l10.849-6.849c7.419-4.57 16.18-8.758 26.262-12.565 10.088-3.805 17.802-4.853 23.134-3.138 8.562 21.509 9.325 40.922 2.279 58.24 15.036 16.18 22.559 35.787 22.559 58.817 0 16.178-1.958 30.497-5.853 42.966-3.9 12.471-8.941 22.457-15.125 29.979-6.191 7.521-13.901 13.85-23.131 18.986-9.232 5.14-18.182 8.85-26.84 11.136-8.662 2.286-18.415 4.004-29.263 5.146 9.894 8.562 14.842 22.077 14.842 40.539v60.237c0 3.422 1.19 6.279 3.572 8.562 2.379 2.279 6.136 2.95 11.276 1.995 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.161 41.825-81.126 41.825-128.906-.01-39.771-9.818-76.454-29.414-110.049z"
      />
    </svg>
  ),
  whatsapp: (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  ),
};

const TARGET_EMAIL = "srirammurugan1906@gmail.com";
const SENDER_STORAGE_KEY = "portfolio_contact_sender";

type CountryOption = {
  iso: string;
  name: string;
  dialCode: string;
  placeholder: string;
  minDigits: number;
  maxDigits: number;
};

const COUNTRY_CODES: CountryOption[] = [
  { iso: "IN", name: "India", dialCode: "+91", placeholder: "9876543210", minDigits: 10, maxDigits: 10 },
  { iso: "US", name: "United States", dialCode: "+1", placeholder: "5552345678", minDigits: 10, maxDigits: 10 },
  { iso: "GB", name: "United Kingdom", dialCode: "+44", placeholder: "7700900123", minDigits: 10, maxDigits: 10 },
  { iso: "AE", name: "UAE", dialCode: "+971", placeholder: "501234567", minDigits: 9, maxDigits: 9 },
  { iso: "SG", name: "Singapore", dialCode: "+65", placeholder: "81234567", minDigits: 8, maxDigits: 8 },
  { iso: "CA", name: "Canada", dialCode: "+1", placeholder: "4165550198", minDigits: 10, maxDigits: 10 },
  { iso: "AU", name: "Australia", dialCode: "+61", placeholder: "412345678", minDigits: 9, maxDigits: 9 },
  { iso: "DE", name: "Germany", dialCode: "+49", placeholder: "15123456789", minDigits: 10, maxDigits: 11 },
  { iso: "FR", name: "France", dialCode: "+33", placeholder: "612345678", minDigits: 9, maxDigits: 9 },
  { iso: "NL", name: "Netherlands", dialCode: "+31", placeholder: "612345678", minDigits: 9, maxDigits: 9 },
  { iso: "CH", name: "Switzerland", dialCode: "+41", placeholder: "781234567", minDigits: 9, maxDigits: 9 },
  { iso: "SE", name: "Sweden", dialCode: "+46", placeholder: "701234567", minDigits: 7, maxDigits: 9 },
  { iso: "IE", name: "Ireland", dialCode: "+353", placeholder: "851234567", minDigits: 7, maxDigits: 9 },
  { iso: "JP", name: "Japan", dialCode: "+81", placeholder: "9012345678", minDigits: 9, maxDigits: 10 },
  { iso: "KR", name: "South Korea", dialCode: "+82", placeholder: "1012345678", minDigits: 9, maxDigits: 10 },
  { iso: "SA", name: "Saudi Arabia", dialCode: "+966", placeholder: "501234567", minDigits: 9, maxDigits: 9 },
  { iso: "QA", name: "Qatar", dialCode: "+974", placeholder: "55123456", minDigits: 8, maxDigits: 8 },
  { iso: "MY", name: "Malaysia", dialCode: "+60", placeholder: "123456789", minDigits: 9, maxDigits: 10 },
  { iso: "ID", name: "Indonesia", dialCode: "+62", placeholder: "81234567890", minDigits: 9, maxDigits: 12 },
  { iso: "BR", name: "Brazil", dialCode: "+55", placeholder: "11912345678", minDigits: 10, maxDigits: 11 },
];

function CountryFlag({ iso }: { iso: string }) {
  const cls = "w-5 h-3.5 rounded-[3px] shrink-0 shadow-sm ring-1 ring-black/15 dark:ring-white/15";
  switch (iso) {
    case "IN":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#FF9933" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#138808" />
          <circle cx="12" cy="8" r="1.8" fill="none" stroke="#000080" strokeWidth="0.7" />
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="24" height="2.2" y="0" fill="#B22234" />
          <rect width="24" height="2.2" y="4.4" fill="#B22234" />
          <rect width="24" height="2.2" y="8.8" fill="#B22234" />
          <rect width="24" height="2.6" y="13.4" fill="#B22234" />
          <rect width="10.5" height="8.8" fill="#3C3B6E" />
          <circle cx="3" cy="2.5" r="0.6" fill="#fff" />
          <circle cx="6" cy="2.5" r="0.6" fill="#fff" />
          <circle cx="8.5" cy="4.5" r="0.6" fill="#fff" />
          <circle cx="4.5" cy="6.2" r="0.6" fill="#fff" />
        </svg>
      );
    case "GB":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#fff" strokeWidth="2.8" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M12 0V16M0 8H24" stroke="#fff" strokeWidth="4.4" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.6" />
        </svg>
      );
    case "AE":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#00732F" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#000000" />
          <rect width="6.5" height="16" fill="#FF0000" />
        </svg>
      );
    case "SG":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="8" fill="#EF3340" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
          <circle cx="6" cy="4" r="2.2" fill="#FFFFFF" />
          <circle cx="7" cy="4" r="1.9" fill="#EF3340" />
        </svg>
      );
    case "CA":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="6" height="16" fill="#D80621" />
          <rect x="6" width="12" height="16" fill="#FFFFFF" />
          <rect x="18" width="6" height="16" fill="#D80621" />
          <polygon points="12,3.5 13.5,7 16,6.5 14,9 14.5,11.5 12,10.5 9.5,11.5 10,9 8,6.5 10.5,7" fill="#D80621" />
        </svg>
      );
    case "AU":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#00008B" />
          <path d="M5 0V8M0 4H10" stroke="#fff" strokeWidth="2.4" />
          <path d="M5 0V8M0 4H10" stroke="#C8102E" strokeWidth="1.2" />
          <circle cx="17.5" cy="5" r="0.9" fill="#fff" />
          <circle cx="19.5" cy="8.5" r="0.9" fill="#fff" />
          <circle cx="16" cy="11" r="0.9" fill="#fff" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#000000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </svg>
      );
    case "FR":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="8" height="16" fill="#0055A4" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#EF4135" />
        </svg>
      );
    case "NL":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#AE1C28" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#21468B" />
        </svg>
      );
    case "CH":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#D52B1E" />
          <rect x="10.4" y="3.2" width="3.2" height="9.6" fill="#FFFFFF" />
          <rect x="7.2" y="6.4" width="9.6" height="3.2" fill="#FFFFFF" />
        </svg>
      );
    case "SE":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#006AA7" />
          <rect x="7" width="3" height="16" fill="#FECC00" />
          <rect y="6.5" width="24" height="3" fill="#FECC00" />
        </svg>
      );
    case "IE":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="8" height="16" fill="#169B62" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#FF883E" />
        </svg>
      );
    case "JP":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4" fill="#BC002D" />
        </svg>
      );
    case "KR":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <path d="M12 4.2A3.8 3.8 0 0 1 12 11.8A1.9 1.9 0 0 1 12 8A1.9 1.9 0 0 0 12 4.2Z" fill="#CD2E3A" />
          <path d="M12 11.8A3.8 3.8 0 0 1 12 4.2A1.9 1.9 0 0 1 12 8A1.9 1.9 0 0 0 12 11.8Z" fill="#0047A0" />
        </svg>
      );
    case "SA":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#006C35" />
          <rect x="5" y="10.5" width="14" height="1.2" fill="#FFFFFF" rx="0.6" />
          <rect x="7" y="5.5" width="10" height="2.2" fill="#FFFFFF" rx="1" />
        </svg>
      );
    case "QA":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#8A1538" />
          <polygon points="0,0 8,0 10,2 8,4 10,6 8,8 10,10 8,12 10,14 8,16 0,16" fill="#FFFFFF" />
        </svg>
      );
    case "MY":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="24" height="2.4" y="0" fill="#CC0001" />
          <rect width="24" height="2.4" y="4.8" fill="#CC0001" />
          <rect width="24" height="2.4" y="9.6" fill="#CC0001" />
          <rect width="12" height="9" fill="#010066" />
          <circle cx="6" cy="4.5" r="2.1" fill="#FFCC00" />
          <circle cx="7" cy="4.5" r="1.8" fill="#010066" />
        </svg>
      );
    case "ID":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="8" fill="#CE1126" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
        </svg>
      );
    case "BR":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#009C3B" />
          <polygon points="12,2.2 21,8 12,13.8 3,8" fill="#FFDF00" />
          <circle cx="12" cy="8" r="3" fill="#002776" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#3b82f6" />
        </svg>
      );
  }
}

type PortalStatus = "idle" | "transmitting" | "transmitted" | "error";
type FocusKey = "name" | "email" | "phone" | "message" | null;
type VisitorGeo = { location: string; countryCode?: string };

async function fetchVisitorGeo(): Promise<VisitorGeo> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch("https://ipapi.co/json/", {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return { location: "" };
    const geo = (await res.json()) as {
      error?: boolean;
      city?: string;
      region?: string;
      country_name?: string;
      country_code?: string;
      country?: string;
      timezone?: string;
    };
    if (geo.error) return { location: "" };
    const parts = [geo.city, geo.region, geo.country_name || geo.country].filter(Boolean);
    const location =
      parts.length === 0
        ? ""
        : geo.timezone
        ? `${parts.join(", ")} (${geo.timezone})`
        : parts.join(", ");
    return {
      location,
      countryCode: geo.country_code?.toUpperCase(),
    };
  } catch {
    return { location: "" };
  } finally {
    clearTimeout(timeout);
  }
}

export default function ExperienceContact() {
  const { contact } = PORTFOLIO_DATA;
  const cleanPhone = contact.phone.replace(/\s+/g, "");
  const whatsappNumber = contact.phone.replace(/[+\s]/g, "");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryIso, setCountryIso] = useState("IN");
  const [countryOpen, setCountryOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState("");
  const [message, setMessage] = useState("");
  const [focusedField, setFocusedField] = useState<FocusKey>(null);

  const [status, setStatus] = useState<PortalStatus>("idle");
  const [showHologram, setShowHologram] = useState(false);
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const storageReadyRef = useRef(false);
  const geoPromiseRef = useRef<Promise<VisitorGeo> | null>(null);
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  const selectedCountry = useMemo(
    () => COUNTRY_CODES.find((c) => c.iso === countryIso) ?? COUNTRY_CODES[0],
    [countryIso]
  );

  const phoneDigits = phone.replace(/\D/g, "");
  const hasPhone = phoneDigits.length > 0;
  const isPhoneValid =
    !hasPhone ||
    (phoneDigits.length >= selectedCountry.minDigits &&
      phoneDigits.length <= selectedCountry.maxDigits);
  const isPhoneComplete = hasPhone && isPhoneValid;
  const expectedDigitLabel =
    selectedCountry.minDigits === selectedCountry.maxDigits
      ? `${selectedCountry.maxDigits}`
      : `${selectedCountry.minDigits}-${selectedCountry.maxDigits}`;

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase();
    if (!q) return COUNTRY_CODES;
    return COUNTRY_CODES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.includes(q) ||
        c.iso.toLowerCase().includes(q)
    );
  }, [countryQuery]);

  useEffect(() => {
    let hasSavedCountry = false;
    let restoreRafId: number | null = null;
    try {
      const saved = sessionStorage.getItem(SENDER_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          name?: string;
          email?: string;
          phone?: string;
          countryIso?: string;
        };
        const loadedCountry =
          COUNTRY_CODES.find((c) => c.iso === parsed.countryIso) ?? COUNTRY_CODES[0];
        if (parsed.countryIso && COUNTRY_CODES.some((c) => c.iso === parsed.countryIso)) {
          hasSavedCountry = true;
        }
        restoreRafId = window.requestAnimationFrame(() => {
          if (parsed.name) setName(parsed.name);
          if (parsed.email) setEmail(parsed.email);
          if (parsed.countryIso && COUNTRY_CODES.some((c) => c.iso === parsed.countryIso)) {
            setCountryIso(parsed.countryIso);
          }
          if (parsed.phone) {
            setPhone(parsed.phone.replace(/\D/g, "").slice(0, loadedCountry.maxDigits));
          }
        });
      }
    } catch {
      // ignore invalid session storage data
    }

    // Defer visitor geo lookup until the contact section nears the viewport (avoids eager 3rd-party request on initial load)
    const startGeoLookup = () => {
      if (geoPromiseRef.current) return;
      const promise = fetchVisitorGeo();
      geoPromiseRef.current = promise;
      if (!hasSavedCountry) {
        promise.then((geo) => {
          if (geo.countryCode && COUNTRY_CODES.some((c) => c.iso === geo.countryCode)) {
            setCountryIso(geo.countryCode);
          }
        });
      }
    };

    const onExpand = () => {
      setShowHologram(true);
      startGeoLookup();
    };
    window.addEventListener(EXPAND_SECTIONS_EVENT, onExpand);

    const sectionEl = document.getElementById("resume-contact");
    if (!sectionEl || typeof IntersectionObserver === "undefined") {
      const expandRaf = window.requestAnimationFrame(() => setShowHologram(true));
      return () => {
        if (restoreRafId !== null) window.cancelAnimationFrame(restoreRafId);
        window.cancelAnimationFrame(expandRaf);
        window.removeEventListener(EXPAND_SECTIONS_EVENT, onExpand);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onExpand();
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    observer.observe(sectionEl);

    return () => {
      if (restoreRafId !== null) window.cancelAnimationFrame(restoreRafId);
      window.removeEventListener(EXPAND_SECTIONS_EVENT, onExpand);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!storageReadyRef.current) {
      storageReadyRef.current = true;
      return;
    }
    try {
      sessionStorage.setItem(
        SENDER_STORAGE_KEY,
        JSON.stringify({ name, email, phone, countryIso })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [name, email, phone, countryIso]);

  useEffect(() => {
    if (!countryOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(e.target as Node)) {
        setCountryOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCountryOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [countryOpen]);

  const readinessPct = useMemo(() => {
    let score = 0;
    if (name.trim().length > 1) score += 30;
    if (email.trim().includes("@")) score += 30;
    if (isPhoneComplete) score += 10;
    if (message.trim().length > 4) score += 30;
    return Math.min(100, score);
  }, [name, email, isPhoneComplete, message]);

  const handleCopy = (key: "email" | "phone", val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    if (hasPhone && !isPhoneValid) {
      setPhoneError(
        `Enter ${expectedDigitLabel} digits for ${selectedCountry.name} (${selectedCountry.dialCode}).`
      );
      return;
    }

    setPhoneError(null);
    setCountryOpen(false);
    setErrorMsg(null);
    setStatus("transmitting");

    const minDelay = new Promise((resolve) => setTimeout(resolve, 1200));

    try {
      const geo = await (geoPromiseRef.current ?? fetchVisitorGeo());
      const location = geo.location || "Unavailable";
      const formattedPhone = hasPhone
        ? `${selectedCountry.dialCode} ${phoneDigits}`
        : "";

      const [res] = await Promise.all([
        fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: formattedPhone,
            message: message.trim(),
            location,
          }),
        }),
        minDelay,
      ]);

      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setStatus("transmitted");
        return;
      }

      setErrorMsg(data?.error || "Unable to send message right now. Please try again.");
      setStatus("error");
    } catch {
      await minDelay;
      setErrorMsg("Network error while sending. Please check your connection and try again.");
      setStatus("error");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setMessage("");
    setErrorMsg(null);
  };

  const contactHeading = (
    <div className="flex flex-col items-start text-left relative z-10">
      <SectionOrbitalCircle align="left" variant="snap" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl sm:text-4xl lg:text-[clamp(2.25rem,3.3vw,3.25rem)] font-heading font-black text-slate-900 dark:text-white flex items-center justify-start gap-2.5 lg:gap-3 mb-2 leading-tight whitespace-nowrap">
          <span>
            Contact Me<span className="text-blue-500">.</span>
          </span>
          <Send className="text-sky-500 block w-6 h-6 lg:w-8 lg:h-8 shrink-0" />
        </h2>
        <p className="font-mono text-xs lg:text-sm uppercase tracking-widest font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
          {"// Ready_to_Connect?"}
        </p>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium max-w-xl leading-relaxed">
          Explore the interactive holographic resume projection or drop a message below.
        </p>
      </motion.div>
    </div>
  );

  return (
    <section
      id="resume-contact"
      className="pt-20 select-none -mb-16 lg:-mb-20 lg:pt-32 w-full transition-colors duration-500"
    >
      {/* 1. HOLOGRAM RESUME + HEADING + CONSOLE (Resume starts directly to the right of Contact Me heading) */}
      <div className="w-[90%] lg:w-[75%] mx-auto mb-12 lg:mb-16">
        {showHologram ? (
          <HologramResume heading={contactHeading} />
        ) : (
          <div className="min-h-[620px]">{contactHeading}</div>
        )}
      </div>

      {/* 2. MODERN CYBER INPUT CONTACT FORM — Edge-to-Edge Full-Width Background */}
      <div className="relative w-full border-t border-slate-200/80 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0d11] backdrop-blur-xl py-12 sm:py-14 lg:py-20 font-mono z-10 overflow-x-clip">
        {/* Micro-Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.05] dark:opacity-[0.09] z-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56,189,248,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.6) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="w-[90%] lg:w-[75%] mx-auto relative z-10 flex flex-col justify-center"
        >

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-200/80 dark:border-white/10 pb-4 relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500" />
                </span>
                <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-bold tracking-widest flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-blue-500 dark:text-sky-400" />
                  CONTACT TERMINAL
                </span>
              </div>

              <span className="w-fit px-2.5 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/25 text-[10px] sm:text-xs text-blue-600 dark:text-sky-400 font-bold">
                {status === "transmitting"
                  ? "SENDING..."
                  : status === "transmitted"
                  ? "SENT"
                  : status === "error"
                  ? "RETRY NEEDED"
                  : `READY ${readinessPct}%`}
              </span>
            </div>

            {/* Live Progress Bar */}
            <div className="w-full h-1 rounded-full bg-slate-200/80 dark:bg-white/[0.07] overflow-hidden mb-5 relative z-10">
              <motion.div
                animate={{ width: `${status === "transmitted" ? 100 : readinessPct}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
              />
            </div>

            {/* Quick Copy / Direct Details Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6 relative z-10">
              <button
                type="button"
                onClick={() => handleCopy("email", TARGET_EMAIL)}
                title="Copy email address"
                className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-[#06080d] border border-slate-300/80 dark:border-white/10 hover:border-blue-500/50 text-[11px] sm:text-xs text-slate-700 dark:text-slate-300 transition-colors cursor-pointer max-w-full"
              >
                <Mail className="w-3.5 h-3.5 text-blue-500 dark:text-sky-400 shrink-0" />
                <span className="select-text break-all sm:break-normal">{TARGET_EMAIL}</span>
                {copiedKey === "email" ? (
                  <Check className="w-3 h-3 text-emerald-500" />
                ) : (
                  <Copy className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy("phone", contact.phone)}
                title="Copy phone number"
                className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-[#06080d] border border-slate-300/80 dark:border-white/10 hover:border-blue-500/50 text-[11px] sm:text-xs text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-sky-500 dark:text-cyan-400" />
                <span className="select-text">{contact.phone}</span>
                {copiedKey === "phone" ? (
                  <Check className="w-3 h-3 text-emerald-500" />
                ) : (
                  <Copy className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
                )}
              </button>
            </div>

            {/* Animated Form Body / Sending Sequence */}
            <div className="relative z-10 min-h-[320px]">
              <AnimatePresence mode="wait">
                {status === "idle" && (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                    transition={{ duration: 0.35 }}
                    className="space-y-4 sm:space-y-5"
                  >
                    {/* Grid Row: Name + Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* NAME */}
                      <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.05 }}
                        className="relative rounded-xl bg-slate-100/90 dark:bg-[#05070b] border border-slate-300/90 dark:border-white/10 focus-within:border-blue-500 dark:focus-within:border-sky-400 transition-colors overflow-hidden"
                      >
                        <div className="flex items-center justify-between px-3.5 pt-2.5 text-[10px] tracking-widest text-slate-700 dark:text-slate-400">
                          <span className="flex items-center gap-1.5 font-bold">
                            <User className="w-3 h-3 text-blue-500 dark:text-sky-400" />
                            NAME *
                          </span>
                          <span
                            className={
                              name.trim().length > 1
                                ? "text-emerald-500"
                                : focusedField === "name"
                                ? "text-sky-500 animate-pulse"
                                : ""
                            }
                          >
                            {name.trim().length > 1
                              ? "VERIFIED"
                              : focusedField === "name"
                              ? "TYPING"
                              : "REQUIRED"}
                          </span>
                        </div>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          onFocus={() => setFocusedField("name")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Your full name"
                          className="w-full bg-transparent px-3.5 pb-3 pt-1.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none select-text"
                        />
                        <motion.span
                          initial={false}
                          animate={{ scaleX: focusedField === "name" ? 1 : 0 }}
                          transition={{ duration: 0.28, ease: "easeOut" }}
                          className="absolute bottom-0 inset-x-0 h-[2px] origin-center bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400"
                        />
                      </motion.div>

                      {/* EMAIL */}
                      <motion.div
                        initial={{ opacity: 0, x: 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="relative rounded-xl bg-slate-100/90 dark:bg-[#05070b] border border-slate-300/90 dark:border-white/10 focus-within:border-blue-500 dark:focus-within:border-sky-400 transition-colors overflow-hidden"
                      >
                        <div className="flex items-center justify-between px-3.5 pt-2.5 text-[10px] tracking-widest text-slate-700 dark:text-slate-400">
                          <span className="flex items-center gap-1.5 font-bold">
                            <Mail className="w-3 h-3 text-blue-500 dark:text-sky-400" />
                            EMAIL ADDRESS *
                          </span>
                          <span
                            className={
                              email.includes("@")
                                ? "text-emerald-500"
                                : focusedField === "email"
                                ? "text-sky-500 animate-pulse"
                                : ""
                            }
                          >
                            {email.includes("@")
                              ? "VERIFIED"
                              : focusedField === "email"
                              ? "TYPING"
                              : "REQUIRED"}
                          </span>
                        </div>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onFocus={() => setFocusedField("email")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="you@domain.com"
                          className="w-full bg-transparent px-3.5 pb-3 pt-1.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none select-text"
                        />
                        <motion.span
                          initial={false}
                          animate={{ scaleX: focusedField === "email" ? 1 : 0 }}
                          transition={{ duration: 0.28, ease: "easeOut" }}
                          className="absolute bottom-0 inset-x-0 h-[2px] origin-center bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400"
                        />
                      </motion.div>
                    </div>

                    {/* PHONE NUMBER WITH COUNTRY FLAG & CODE DROPDOWN */}
                    <motion.div
                      ref={countryDropdownRef}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                      className={`relative rounded-xl bg-slate-100/90 dark:bg-[#05070b] border transition-colors ${
                        phoneError
                          ? "border-rose-500 dark:border-rose-400"
                          : "border-slate-300/90 dark:border-white/10 focus-within:border-blue-500 dark:focus-within:border-sky-400"
                      } ${
                        countryOpen ? "z-30 border-blue-500 dark:border-sky-400" : "z-10"
                      }`}
                    >
                      <div className="flex items-center justify-between px-3.5 pt-2.5 text-[10px] tracking-widest text-slate-700 dark:text-slate-400">
                        <span className="flex items-center gap-1.5 font-bold">
                          <Phone className="w-3 h-3 text-blue-500 dark:text-sky-400" />
                          PHONE NUMBER (OPTIONAL)
                        </span>
                        <span
                          className={
                            phoneError || (hasPhone && !isPhoneValid && focusedField !== "phone")
                              ? "text-rose-500 dark:text-rose-400"
                              : isPhoneComplete
                              ? "text-emerald-500"
                              : focusedField === "phone" || countryOpen
                              ? "text-sky-500 animate-pulse"
                              : ""
                          }
                        >
                          {isPhoneComplete
                            ? `VERIFIED (${phoneDigits.length}/${expectedDigitLabel})`
                            : hasPhone || focusedField === "phone" || countryOpen
                            ? `${phoneDigits.length}/${expectedDigitLabel} DIGITS`
                            : `OPTIONAL · ${expectedDigitLabel} DIGITS`}
                        </span>
                      </div>

                      <div className="flex items-center px-3.5 pb-3 pt-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setCountryOpen((prev) => !prev);
                            setCountryQuery("");
                          }}
                          aria-haspopup="listbox"
                          aria-expanded={countryOpen}
                          className="flex items-center gap-2 pr-2.5 mr-2.5 border-r border-slate-300/80 dark:border-white/15 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 transition-colors cursor-pointer shrink-0"
                        >
                          <CountryFlag iso={selectedCountry.iso} />
                          <span>{selectedCountry.dialCode}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                              countryOpen ? "rotate-180 text-blue-500 dark:text-sky-400" : ""
                            }`}
                          />
                        </button>

                        <input
                          type="tel"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={selectedCountry.maxDigits}
                          value={phone}
                          onChange={(e) => {
                            const nextDigits = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, selectedCountry.maxDigits);
                            setPhone(nextDigits);
                            if (phoneError) setPhoneError(null);
                          }}
                          onFocus={() => setFocusedField("phone")}
                          onBlur={() => setFocusedField(null)}
                          aria-invalid={Boolean(phoneError)}
                          placeholder={selectedCountry.placeholder}
                          className="w-full bg-transparent text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none select-text"
                        />
                      </div>

                      {phoneError && (
                        <p className="px-3.5 pb-2.5 -mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400">
                          {phoneError}
                        </p>
                      )}

                      {/* Clipped laser bottom underline */}
                      <div className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden">
                        <motion.span
                          initial={false}
                          animate={{ scaleX: focusedField === "phone" || countryOpen ? 1 : 0 }}
                          transition={{ duration: 0.28, ease: "easeOut" }}
                          className="absolute bottom-0 inset-x-0 h-[2px] origin-center bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400"
                        />
                      </div>

                      {/* Cyber UI Country Code Dropdown */}
                      <AnimatePresence>
                        {countryOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            role="listbox"
                            className="absolute left-0 top-[calc(100%+8px)] w-full sm:w-72 rounded-xl bg-white/95 dark:bg-[#0c0e14]/95 backdrop-blur-xl border border-slate-300 dark:border-sky-400/35 shadow-[0_18px_40px_rgba(15,23,42,0.18)] dark:shadow-[0_22px_54px_rgba(0,0,0,0.88),0_0_24px_rgba(56,189,248,0.14)] overflow-hidden z-40"
                          >
                            <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02]">
                              <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                              <input
                                type="text"
                                value={countryQuery}
                                onChange={(e) => setCountryQuery(e.target.value)}
                                placeholder="Search country or +code..."
                                autoFocus
                                className="w-full bg-transparent text-xs text-slate-800 dark:text-slate-200 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none select-text"
                              />
                            </div>

                            <div
                              data-lenis-prevent
                              className="max-h-52 overflow-y-auto py-1 divide-y divide-slate-100 dark:divide-white/[0.04]"
                            >
                              {filteredCountries.length === 0 ? (
                                <p className="px-3.5 py-3 text-xs text-slate-500 dark:text-slate-400 text-center">
                                  No matching country
                                </p>
                              ) : (
                                filteredCountries.map((c) => {
                                  const isSelected = c.iso === countryIso;
                                  return (
                                    <button
                                      key={c.iso}
                                      type="button"
                                      role="option"
                                      aria-selected={isSelected}
                                      onClick={() => {
                                        setCountryIso(c.iso);
                                        setPhone((prev) =>
                                          prev.replace(/\D/g, "").slice(0, c.maxDigits)
                                        );
                                        setPhoneError(null);
                                        setCountryOpen(false);
                                        setCountryQuery("");
                                      }}
                                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                                        isSelected
                                          ? "bg-blue-500/12 text-blue-700 dark:bg-sky-400/15 dark:text-sky-300 font-bold"
                                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                                      }`}
                                    >
                                      <span className="flex items-center gap-2.5 truncate">
                                        <CountryFlag iso={c.iso} />
                                        <span className="truncate">{c.name}</span>
                                      </span>
                                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 shrink-0">
                                        {c.dialCode}
                                      </span>
                                    </button>
                                  );
                                })
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>

                    {/* MESSAGE */}
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="relative rounded-xl bg-slate-100/90 dark:bg-[#05070b] border border-slate-300/90 dark:border-white/10 focus-within:border-blue-500 dark:focus-within:border-sky-400 transition-colors overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-3.5 pt-2.5 text-[10px] tracking-widest text-slate-700 dark:text-slate-400">
                        <span className="flex items-center gap-1.5 font-bold">
                          <MessageSquare className="w-3 h-3 text-blue-500 dark:text-sky-400" />
                          MESSAGE *
                        </span>
                        <span
                          className={
                            message.trim().length > 4
                              ? "text-emerald-500"
                              : focusedField === "message"
                              ? "text-sky-500 animate-pulse"
                              : ""
                          }
                        >
                          {message.length} CHARS
                        </span>
                      </div>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Tell me about your project, idea, or opportunity..."
                        className="w-full bg-transparent px-3.5 pb-3 pt-1.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none resize-none select-text"
                      />
                      <motion.span
                        initial={false}
                        animate={{ scaleX: focusedField === "message" ? 1 : 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="absolute bottom-0 inset-x-0 h-[2px] origin-center bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400"
                      />
                    </motion.div>

                    {/* Submit CTA */}
                    <div className="pt-1 pb-2">
                      <button
                        type="submit"
                        className="keycap-btn keycap-sky-solid w-full py-3.5 font-mono text-xs sm:text-sm font-bold tracking-widest flex items-center justify-center gap-2.5 uppercase whitespace-nowrap group overflow-hidden"
                      >
                        <Sparkles className="w-4 h-4" />
                        Let&apos;s Collab
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    </div>
                  </motion.form>
                )}

                {status === "transmitting" && (
                  <motion.div
                    key="contact-sending"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center justify-center min-h-[320px] text-center py-6 space-y-5"
                  >
                    {/* Minimal Two-Circle Loader */}
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-600 border-r-sky-400 dark:border-t-sky-400 dark:border-r-blue-500"
                      />
                      <motion.span
                        animate={{ rotate: -360 }}
                        transition={{ duration: 0.85, repeat: Infinity, ease: "linear" }}
                        className="w-9 h-9 rounded-full border-2 border-transparent border-b-blue-700 border-l-cyan-400 dark:border-b-blue-400 dark:border-l-cyan-300"
                      />
                    </div>

                    <p className="text-xs sm:text-sm font-bold tracking-wider text-blue-600 dark:text-sky-400">
                      Sending message...
                    </p>
                  </motion.div>
                )}

                {status === "transmitted" && (
                  <motion.div
                    key="contact-sent"
                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    className="flex flex-col items-center justify-center min-h-[320px] text-center py-6 space-y-5"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -30, y: 12 }}
                      animate={{
                        scale: [0, 1.28, 0.94, 1],
                        rotate: [-30, 14, -6, 0],
                        y: [12, -4, 0],
                      }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center justify-center py-2"
                    >
                      <ThumbsUp className="w-12 h-12 text-[#1e40af] dark:text-[#2563eb] drop-shadow-[0_0_22px_rgba(37,99,235,0.55)]" />
                    </motion.div>

                    <div className="space-y-2">
                      <p className="text-base sm:text-lg font-bold tracking-wider text-[#1e3a8a] dark:text-blue-400">
                        Message Sent!
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                        Thanks, {name.trim()}. Your message has been sent directly to {TARGET_EMAIL}.
                      </p>
                    </div>

                    <div className="pt-1 pb-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="keycap-btn keycap-sky-solid px-6 py-2.5 font-mono text-xs font-bold flex items-center gap-2"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Send Another
                      </button>
                    </div>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    key="contact-error"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center min-h-[320px] text-center py-6 space-y-5"
                  >
                    <div className="w-16 h-16 rounded-full bg-rose-500/15 border-2 border-rose-500/60 flex items-center justify-center shadow-[0_0_24px_rgba(244,63,94,0.35)]">
                      <CircleAlert className="w-8 h-8 text-rose-500" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-sm sm:text-base font-bold text-rose-500">
                        Delivery Interrupted
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                        {errorMsg}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1 pb-2">
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="keycap-btn keycap-sky-solid px-5 py-2.5 font-mono text-xs font-bold flex items-center gap-2"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Back to Form
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Direct Connect Dock with App Brand Colors on Hover */}
            <div className="mt-4 pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
              <span className="text-xs text-slate-600 dark:text-slate-300 font-medium tracking-wide">
                Connect with me directly
              </span>

              <div className="flex items-center justify-center py-2 overflow-visible">
                <Dock
                  iconSize={58}
                  iconMagnification={70}
                  className="border-none shadow-none bg-transparent m-0 p-0 h-16 overflow-visible"
                >
                  <DockIcon className="dock-item group">
                    <Magnetic>
                      <a
                        href="https://www.linkedin.com/in/ram2219/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        title="LinkedIn"
                        className="keycap-btn dock-keycap keycap-app-linkedin w-11 h-11 lg:w-12 lg:h-12 flex items-center justify-center"
                      >
                        <Icons.linkedin className="w-4 h-4 lg:w-5 lg:h-5" />
                      </a>
                    </Magnetic>
                  </DockIcon>

                  <DockIcon className="dock-item group">
                    <Magnetic>
                      <a
                        href="https://github.com/Ram-1922/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        title="GitHub"
                        className="keycap-btn dock-keycap keycap-app-github w-11 h-11 lg:w-12 lg:h-12 flex items-center justify-center"
                      >
                        <Icons.github className="w-4 h-4 lg:w-5 lg:h-5" />
                      </a>
                    </Magnetic>
                  </DockIcon>

                  <DockIcon className="dock-item group">
                    <Magnetic>
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=Hi%20Sri%20Ram!%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        title="WhatsApp"
                        className="keycap-btn dock-keycap keycap-app-whatsapp w-11 h-11 lg:w-12 lg:h-12 flex items-center justify-center"
                      >
                        <Icons.whatsapp className="w-4 h-4 lg:w-5 lg:h-5" />
                      </a>
                    </Magnetic>
                  </DockIcon>

                  <DockIcon className="dock-item group">
                    <Magnetic>
                      <a
                        href={`tel:${cleanPhone}`}
                        aria-label={`Call ${contact.phone}`}
                        title={`Call ${contact.phone}`}
                        className="keycap-btn dock-keycap keycap-app-call w-11 h-11 lg:w-12 lg:h-12 flex items-center justify-center"
                      >
                        <Phone className="w-4 h-4 lg:w-5 lg:h-5" />
                      </a>
                    </Magnetic>
                  </DockIcon>
                </Dock>
              </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
}
