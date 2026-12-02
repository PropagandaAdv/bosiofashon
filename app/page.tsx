"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Briefcase, Clock, Heart, Menu, MapPin, Navigation, Phone, Sparkles, X,
} from "lucide-react";

const LOGO_RED: string[] = ["M130.6,215.1c25.7,0,51.2-.2,76.7.1a57.356,57.356,0,0,1,30,8.6c13.4,8.2,20.4,20.3,21.5,36.1a79.916,79.916,0,0,1-1.7,23.4c-3.8,17.1-14.3,27.3-30.9,31.3-1,.2-1.9.5-3.2.8.5.3.7.6,1,.6,24.6,5.8,38.5,22.4,44.7,46.6,2.9,11.4,3,23,2.4,34.6a128.378,128.378,0,0,1-5.4,32c-7.3,22.8-22.6,36.8-45.6,41.5a124.389,124.389,0,0,1-23.6,2.5c-21.1.3-42.2.1-63.4.1h-2.6Q130.65,344.15,130.6,215.1Zm51,116.8V445.3c3.9-.2,7.6-.2,11.3-.7,10.3-1.4,17.9-6.6,21.8-16.7a60.315,60.315,0,0,0,3.5-12.2c1.1-8.3,2-16.6,2.4-25,.6-11.5.1-23-2.8-34.1C212.8,337.3,200.5,330.3,181.6,331.9Zm-.1-29.1c2.5,0,4.8.1,7.1,0,12.6-.7,21.5-8.2,24.5-20.7a51.7,51.7,0,0,0,1-16.2c-1.1-12.2-7.3-19.7-19-22.1-4.4-.9-8.9-.9-13.5-1.3C181.5,263,181.5,282.8,181.5,302.8Z","M405.7,374c-.6,17.5-1.6,34.9-5.9,51.9-2.6,10.5-6.5,20.5-13.2,29.2-8.6,11.1-19.9,17.3-33.5,19.5-10.5,1.7-21,1.4-31.2-1.9-14.7-4.6-24.9-14.7-31.7-28.4-5.7-11.4-8.7-23.6-10.5-36.2a243,243,0,0,1-2-45.1c.6-17.1,2.4-34,8.1-50.3,4.2-11.9,10.5-22.4,20.8-29.9a53.247,53.247,0,0,1,24.2-9.3c11.2-1.4,22.3-.9,33.1,2.7,14.3,4.7,24,14.7,30.2,28.4a114.951,114.951,0,0,1,9.2,35.4C404.4,351.4,404.9,362.7,405.7,374Zm-78.9,5.4c.4,11.7.9,28.8,1.8,45.9a46.032,46.032,0,0,0,3,13.2c1.5,4.1,5,6.1,9.4,6.2a9.109,9.109,0,0,0,9.1-6.2,40.424,40.424,0,0,0,3-11.2c1-13.4,1.7-26.8,2-40.3.3-12.3.1-24.7-.2-37.1-.2-10-.7-20-1.5-29.9a31.953,31.953,0,0,0-2.9-11.1c-3.6-7.3-13.9-7.6-18.3-.8a21.86,21.86,0,0,0-2.9,7.7,156.488,156.488,0,0,0-1.7,18C327.3,347.1,327.1,360.5,326.8,379.4Z","M585,373.7c.5-17.9,1.5-35.7,6.2-53.1a81.971,81.971,0,0,1,8.9-21.9c7.9-13.1,19.2-21.4,34-24.4a71.974,71.974,0,0,1,37.4,1.8c15.6,5,25.6,16.1,31.7,31.2a133.678,133.678,0,0,1,8.2,34.1,273.532,273.532,0,0,1,1.6,43.4c-.6,17.2-2.3,34.3-8.1,50.7-4.4,12.5-11.2,23.4-22.3,30.8-9.5,6.4-20.2,8.8-31.4,9-9.8.3-19.4-1.2-28.3-5.6-12.9-6.4-21.2-17-26.8-30.2a125.15,125.15,0,0,1-9-37.7C586,392.5,585.6,383.1,585,373.7Zm78.4-3.3c-.5-14.8-1.1-31.7-1.9-48.6-.2-4.5-.8-9-3-13a10.844,10.844,0,0,0-18.8-.2,25.329,25.329,0,0,0-3.2,12c-.7,12.8-1.4,25.7-1.6,38.5-.2,13-.1,26,.2,39,.2,9.6.8,19.2,1.4,28.8.3,4.5,1.1,9.1,3.7,13,4.3,6.4,13.2,6.3,17.1-.4a15.662,15.662,0,0,0,2.1-5c1-5.8,2.2-11.6,2.5-17.4C662.7,402.3,662.9,387.4,663.4,370.4Z","M516.5,323.9H478.3c-.4-2.4-.5-4.8-1.1-7.1-1.5-5.8-4.2-10.7-10.5-12.3-9.4-2.4-17.2,4-17,13.8.2,7.3,2.2,14.1,7.3,19.3,8.4,8.6,17,17,25.7,25.2,9.2,8.6,18.6,17.1,25.2,28.1,12.2,20.3,12.6,41.2,1.2,61.9-5.8,10.5-15.5,16.8-26.8,19.8a78.884,78.884,0,0,1-45.4-1c-16.8-5.4-25.9-17.6-28.8-34.9-.7-4.4-.9-8.9-1.4-13.5h38.6c.4,2.8.5,5.6,1.1,8.3,2.2,11,14.4,16,23.4,9.5a12.729,12.729,0,0,0,4.2-5.7c2.2-5.8,1.8-11.8-2.1-16.7a168.74,168.74,0,0,0-14.6-15.9c-8.5-8.2-17.4-16.1-26-24.2a98.737,98.737,0,0,1-8-9c-7.9-9.4-11.7-20.6-13.2-32.7-1-8.5-1.6-17-.2-25.5,2.6-15.9,11.8-26.9,26.1-33,17.9-7.6,36.2-7.5,54.1-.2,13.9,5.7,21.6,17.1,24.6,31.9A119.733,119.733,0,0,1,516.5,323.9Z","M525.5,275.5h47.3V473.4H525.5Z","M572.8,259.9H525.5V215.1h47.3Z"];
const LOGO_GRAY: string[] = ["M648.8,554a57.6,57.6,0,0,1-5.9-.1c-.7-.1-1.3-1-1.8-1.7-7.7-11.7-15.3-23.3-23-35a4.17,4.17,0,0,0-1.9-1.8v36c0,.8-.4,2.2-.7,2.3a20.132,20.132,0,0,1-4.9-.2c-.2,0-.3-1-.3-1.6V506c0-1.4.4-1.8,1.8-2,3.4-.4,5.4.8,7.3,3.8,7,11.1,14.3,22,21.6,33a4.257,4.257,0,0,0,1.8,1.7V506.9c0-2.8,0-2.8,2.9-2.9h3.1C648.8,520.9,648.8,537.2,648.8,554Z","M550.8,554.9c-11,.4-22-7.3-23.2-22.9a31.666,31.666,0,0,1,2.4-15.5c4.2-9.4,13.4-14.4,24-13.1,10.1,1.2,17.8,8.5,19.7,18.8a34.524,34.524,0,0,1-.6,16.3C570,549,561.8,554.9,550.8,554.9Zm17.3-25.6a70.205,70.205,0,0,0-1.3-8c-2.1-7.7-8-12.4-15.6-12.5-7.4-.1-13.8,4.2-15.9,11.2a29.689,29.689,0,0,0-.5,16.7c1.7,6.4,5.6,10.8,12,12.3,6.3,1.5,12,0,16.4-5.1C566.9,539.8,567.8,534.7,568.1,529.3Z","M367.8,518a42.157,42.157,0,0,1-4.9.4,1.6,1.6,0,0,1-1.3-.9c-2.5-7.1-7-9.8-14.8-8.4a14.9,14.9,0,0,0-6.1,2.5,5.992,5.992,0,0,0,1.5,10.6c4,1.5,8.3,2.4,12.4,3.6,1.9.6,3.9,1,5.8,1.8,5.1,2.2,8.7,5.7,8.8,11.8.1,6.4-2.9,11-8.4,13.4a24.9,24.9,0,0,1-22.1-.7c-5.4-2.7-7.8-7.7-8.3-13.7.4-.2.5-.3.8-.3,1.5-.2,3.3-.8,4.4-.2,1,.5,1,2.7,1.9,3.8,1.3,1.8,2.6,3.9,4.4,5a17.2,17.2,0,0,0,16.6.9,7.461,7.461,0,0,0,4.9-7.1,6.7,6.7,0,0,0-5-6.7c-4.2-1.5-8.6-2.5-12.8-3.8a44.39,44.39,0,0,1-6.1-2.2c-4.4-2.1-7-5.6-7-10.7,0-5.3,2.3-9.3,6.9-11.5a23.241,23.241,0,0,1,21.6.4C365.4,508.5,367.4,512.8,367.8,518Z","M406.2,504.4h6.1v20.2H438V504.4h6.2v49.4h-6V530.7H412.5v23.1h-6.2C406.2,537.4,406.2,521,406.2,504.4Z","M299.5,554a60.525,60.525,0,0,1-6.1-.1c-.6,0-1.3-.8-1.5-1.4-1.5-3.8-3-7.6-4.4-11.5a2.66,2.66,0,0,0-2.9-2.2c-5.5.1-11.1.1-16.6,0a2.354,2.354,0,0,0-2.7,1.9c-1.2,3.8-2.7,7.6-4,11.4a2.354,2.354,0,0,1-2.7,1.9c-1.4-.1-2.9,0-4.6,0,.3-1,.5-1.7.7-2.3,5.7-15.2,11.5-30.4,17.1-45.6a2.62,2.62,0,0,1,2.9-1.9c4.8,0,4.8,0,6.6,4.6,5.8,14.3,11.5,28.7,17.2,43A11.639,11.639,0,0,1,299.5,554Zm-14.9-20.3c-2.9-8-5.7-15.8-8.5-23.6-2.7,7.8-5.4,15.6-8.1,23.6Z","M200.2,531.4v6.2c0,4.7-.1,9.4,0,14.1,0,1.8-.5,2.5-2.3,2.4h-3.8V504.5h32.5v5.3H200.3v15.9h3.5c5.6,0,11.2.1,16.9,0,1.9,0,2.9.4,2.6,2.5-.1,1,0,2,0,3.3C215.6,531.4,208,531.4,200.2,531.4Z","M490.1,553.8c-6,.8-6,.8-6-4.9V507.5c0-3.2,0-3.2,3.1-3.2h2.9Z"];



/* lucide 1.x non include più le icone dei brand: stesse proporzioni e tratto di lucide */
type IconProps = { size?: number; strokeWidth?: number; className?: string };
function Instagram({ size = 20, strokeWidth = 1.5, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
function Facebook({ size = 20, strokeWidth = 1.5, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* DATI (tutti tracciabili al sito attuale bosiofashion.it)            */
/* ------------------------------------------------------------------ */

type Range = [string, string];
type Store = {
  id: string;
  city: string;
  province: "BG" | "BS";
  address: string;
  zip: string;
  tel: string;
  telDisplay: string;
  hoursLabel: string[];
  /** indice 0 = domenica. null = non indicato sul sito attuale */
  week: (Range[] | null)[];
};

const ALL_DAY: Range[] = [["10:00", "19:30"]];
const SPLIT: Range[] = [["10:00", "12:30"], ["15:00", "19:30"]];
const SOVERE_SPLIT: Range[] = [["09:30", "12:30"], ["15:00", "19:30"]];
const MON: Range[] = [["15:00", "19:30"]];

const STORES: Store[] = [
  {
    id: "sovere",
    city: "Sovere",
    province: "BG",
    address: "Via Giovanni Paolo I, 9",
    zip: "24060",
    tel: "+39035982627",
    telDisplay: "035 98 26 27",
    hoursLabel: ["Mar-Dom 9:30-12:30 / 15:00-19:30", "Lun 15:00-19:30"],
    week: [SOVERE_SPLIT, MON, SOVERE_SPLIT, SOVERE_SPLIT, SOVERE_SPLIT, SOVERE_SPLIT, SOVERE_SPLIT],
  },
  {
    id: "rogno",
    city: "Rogno",
    province: "BG",
    address: "Via S. Anna, 2",
    zip: "24060",
    tel: "+39035967445",
    telDisplay: "035 96 74 45",
    hoursLabel: ["Mar-Sab 10:00-19:30 continuato", "Dom 10:00-12:30 / 15:00-19:30", "Lun 15:00-19:30"],
    week: [SPLIT, MON, ALL_DAY, ALL_DAY, ALL_DAY, ALL_DAY, ALL_DAY],
  },
  {
    id: "concesio",
    city: "Concesio",
    province: "BS",
    address: "Via Europa, 11",
    zip: "25062",
    tel: "+390302001526",
    telDisplay: "030 200 15 26",
    hoursLabel: ["Mar-Sab 10:00-19:30 continuato", "Dom 10:00-12:30 / 15:00-19:30", "Lun 15:00-19:30"],
    week: [SPLIT, MON, ALL_DAY, ALL_DAY, ALL_DAY, ALL_DAY, ALL_DAY],
  },
  {
    id: "bagnolo",
    city: "Bagnolo Mella",
    province: "BS",
    address: "Via Urne di Sopra, 11",
    zip: "25021",
    tel: "+390306822411",
    telDisplay: "030 682 24 11",
    hoursLabel: ["10:00-13:00 / 15:00-19:30", "Sab 10:00-19:30 continuato", "Lun 15:00-19:30"],
    // la domenica non è indicata sul sito attuale: resta null finché il cliente non conferma
    week: [null, MON, [["10:00", "13:00"], ["15:00", "19:30"]], [["10:00", "13:00"], ["15:00", "19:30"]], [["10:00", "13:00"], ["15:00", "19:30"]], [["10:00", "13:00"], ["15:00", "19:30"]], ALL_DAY],
  },
];

const BRANDS = [
  "Alessia Santi", "Anonyme", "Antony Morato", "Armani Exchange", "At.p.co", "Blauer", "Bomboogie",
  "Calvin Klein", "Distretto 12", "Dixie", "EMME Marella", "fred mello", "Guess", "Happy25", "Have One",
  "Hey Dude", "i-sik", "K-WAY", "Kocca", "Le Temps des Cerises", "Lyle & Scott", "Panchic", "Seinse",
  "Vicolo", "Victoria",
];

const NAV = [
  { label: "Donna", href: "/donna" },
  { label: "Uomo", href: "/uomo" },
  { label: "Capsule", href: "/capsule/inverno" },
  { label: "Journal", href: "/journal" },
  { label: "Store", href: "/store" },
];

const CAPSULES = [
  { slug: "inverno", title: "Inverno, cinque capi per tutto", tag: "Donna e Uomo", img: "/images/capsule-1.webp" },
  { slug: "denim", title: "Denim di tutti i giorni", tag: "Donna e Uomo", img: "/images/capsule-2.webp" },
  { slug: "capospalla", title: "Capospalla che ti accompagna", tag: "Uomo", img: "/images/capsule-3.webp" },
  { slug: "sera", title: "Le sere di dicembre", tag: "Donna", img: "/images/capsule-4.webp" },
];

const SPOT_VIEWS = [
  { key: "Fronte", img: "/images/spot-1.webp" },
  { key: "Dettaglio", img: "/images/spot-2.webp" },
  { key: "Retro", img: "/images/spot-3.webp" },
];

const JOURNAL = [
  { slug: "capsule-inverno", date: "2 dicembre 2026", cat: "Stile", title: "Capsule inverno: cinque capi per tutto", text: "Una selezione di base da mixare, pensata per il freddo di valle e le sere in città." },
  { slug: "dal-1967", date: "Dicembre 2026", cat: "Evento", title: "Dal 1967, storie dai nostri negozi", text: "Tre generazioni, cinque fratelli e il modo in cui scegliamo ciò che trovi in negozio." },
  { slug: "guida-ai-brand", date: "Dicembre 2026", cat: "Promo", title: "Come scegliere il capospalla giusto", text: "Tessuti, vestibilità e abbinamenti: la guida per il cappotto che userai davvero." },
];

const SOCIAL = { instagram: "https://www.instagram.com/bosiofashion", facebook: "https://www.facebook.com/BosioFashion" };

const LEGAL = [
  "Whistleblowing", "Regolamento b.love", "Codice etico", "Politica aziendale", "Informativa Privacy", "Cookie Policy",
];
const BLOVE_PDF = "https://www.bosiofashion.it/";

/* ------------------------------------------------------------------ */
/* HOOK                                                                */
/* ------------------------------------------------------------------ */

function toMin(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

type OpenState = { status: "open" | "closed" | "unknown"; note: string };

function computeOpen(store: Store, now: Date): OpenState {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Rome", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(now);
  const wd = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hh = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const mm = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
  const ranges = store.week[day];
  if (ranges === null) return { status: "unknown", note: "" };
  const cur = hh * 60 + mm;
  for (const [a, b] of ranges) {
    if (cur >= toMin(a) && cur < toMin(b)) return { status: "open", note: `Aperto fino alle ${b.replace(/^0/, "")}` };
  }
  const next = ranges.find(([a]) => toMin(a) > cur);
  return { status: "closed", note: next ? `Riapre alle ${next[0].replace(/^0/, "")}` : "Chiuso" };
}

function useOpenNow(store: Store): OpenState | null {
  const [s, setS] = useState<OpenState | null>(null);
  useEffect(() => {
    const tick = () => setS(computeOpen(store, new Date()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, [store]);
  return s;
}

function useScrolled(threshold = 24) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const on = () => setV(window.scrollY > threshold);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [threshold]);
  return v;
}

type FormValues = {
  nome: string; cognome: string; email: string; telefono: string;
  store: string; preferenza: string; privacy: boolean; marketing: boolean;
};
type FormStatus = "idle" | "sending" | "success" | "error";
const EMPTY: FormValues = { nome: "", cognome: "", email: "", telefono: "", store: "", preferenza: "", privacy: false, marketing: false };

// La destinazione dell'invio è una variabile d'ambiente: finché non è configurata
// il form NON finge di aver inviato nulla.
const LOYALTY_ENDPOINT = process.env.NEXT_PUBLIC_BLOVE_ENDPOINT ?? "";

function validate(v: FormValues) {
  const e: Partial<Record<keyof FormValues, string>> = {};
  if (!v.nome.trim()) e.nome = "Scrivi il tuo nome.";
  if (!v.cognome.trim()) e.cognome = "Scrivi il tuo cognome.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "Inserisci un'email valida.";
  if (v.telefono && !/^[+\d][\d\s]{5,}$/.test(v.telefono)) e.telefono = "Controlla il numero di telefono.";
  if (!v.store) e.store = "Scegli il tuo store preferito.";
  if (!v.preferenza) e.preferenza = "Scegli una preferenza.";
  if (!v.privacy) e.privacy = "Serve il consenso alla privacy per iscriverti.";
  return e;
}

function useLoyaltyForm() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const errors = useMemo(() => validate(values), [values]);

  const set = useCallback(<K extends keyof FormValues>(k: K, val: FormValues[K]) => {
    setValues((p) => ({ ...p, [k]: val }));
  }, []);
  const blur = useCallback((k: keyof FormValues) => setTouched((p) => ({ ...p, [k]: true })), []);

  const submit = useCallback(async (ev: FormEvent) => {
    ev.preventDefault();
    setTouched({ nome: true, cognome: true, email: true, telefono: true, store: true, preferenza: true, privacy: true });
    if (Object.keys(validate(values)).length) {
      setStatus("error");
      setMessage("Controlla i campi evidenziati e riprova.");
      return;
    }
    if (!LOYALTY_ENDPOINT) {
      setStatus("error");
      setMessage("L'iscrizione online non è ancora attiva. Scrivici a info@bosiofashion.it o passa in uno dei nostri store: non abbiamo salvato i tuoi dati.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(LOYALTY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, source: "bosiofashion-home", submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setMessage("Sei dei nostri. Ti abbiamo registrato in b.love: controlla la tua email.");
      setValues(EMPTY);
      setTouched({});
    } catch {
      setStatus("error");
      setMessage("Qualcosa non ha funzionato e i dati non sono stati inviati. Riprova tra poco o scrivici a info@bosiofashion.it.");
    }
  }, [values]);

  return { values, errors, touched, status, message, set, blur, submit };
}

/* ------------------------------------------------------------------ */
/* ATOMI                                                               */
/* ------------------------------------------------------------------ */

function Logo({ className = "", mono = false, label = "Bosio Fashion" }: { className?: string; mono?: boolean; label?: string }) {
  return (
    <svg viewBox="0 0 583.9 341.2" className={className} role="img" aria-label={label}>
      <g transform="translate(15 -975)">
        {LOGO_RED.map((d, i) => (
          <path key={`r${i}`} d={d} transform="translate(-144.6 760.8)" fill={mono ? "#ffffff" : "var(--color-bosio-red)"} />
        ))}
        {LOGO_GRAY.map((d, i) => (
          <path key={`g${i}`} d={d} transform="translate(-144.6 760.8)" fill={mono ? "#ffffff" : "var(--color-muted)"} />
        ))}
      </g>
    </svg>
  );
}

/** Immagine con fallback: se il file non esiste resta lo sfondo, la pagina regge comunque. */
function Pic({ src, alt, sizes, priority, className = "" }: { src: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={80} onError={() => setOk(false)} className={`object-cover ${className}`} />
  );
}

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${light ? "text-white/70" : "text-muted"}`}>{children}</p>
  );
}

function RedLine({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={`block h-[2px] w-full origin-left bg-bosio-red ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const btnBase =
  "inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] transition-colors duration-300";

function Grain() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      <div
        className="animate-grain absolute -inset-[10%] opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. HEADER                                                           */
/* ------------------------------------------------------------------ */

function Header() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled && !open ? "bg-canvas/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className={`mx-auto flex max-w-[1600px] items-center justify-between px-6 transition-all duration-500 lg:px-12 ${scrolled ? "py-3" : "py-6"}`}>
          <a href="#main" className="relative z-[70] block" aria-label="Bosio Fashion, torna in alto" onClick={() => setOpen(false)}>
            <Logo mono={!solid || open} className={`transition-all duration-500 ${scrolled ? "w-20" : "w-24"}`} />
          </a>

          <nav aria-label="Principale" className="hidden items-center gap-10 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className={`text-sm font-semibold uppercase tracking-[0.2em] transition-colors ${solid ? "text-ink hover:text-bosio-red" : "text-white hover:text-white/70"}`}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="relative z-[70] flex items-center gap-3">
            <a href="#b-love" className={`${btnBase} hidden bg-bosio-red !py-3 text-white hover:bg-ink sm:inline-flex`}>
              <Heart size={20} strokeWidth={1.5} aria-hidden="true" /> b.love
            </a>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram di Bosio Fashion" className={`hidden p-2 sm:block ${solid && !open ? "text-ink" : "text-white"}`}>
              <Instagram size={20} strokeWidth={1.5} />
            </a>
            <button
              type="button"
              className={`p-2 lg:hidden ${solid && !open ? "text-ink" : "text-white"}`}
              aria-label={open ? "Chiudi il menu" : "Apri il menu"}
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[55] flex flex-col justify-center bg-ink px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label="Menu mobile" className="flex flex-col gap-2">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="text-6xl font-bold tracking-[-0.04em] text-white sm:text-7xl"
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {n.label}
                </motion.a>
              ))}
              <motion.a
                href="#b-love"
                onClick={() => setOpen(false)}
                className="mt-6 text-6xl font-bold tracking-[-0.04em] text-bosio-red sm:text-7xl"
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                b.love
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 2. HERO (full-bleed, alla Zara: immagine subito, niente scroll-jack) */
/* ------------------------------------------------------------------ */

function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <section aria-label="Bosio Fashion" className="relative isolate flex h-[100svh] min-h-[620px] w-full items-end overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-muted via-ink to-ink" />
      <div className="absolute inset-0 -z-10">
        <Pic src="/images/hero.webp" alt="" sizes="100vw" priority className="object-[78%_center] lg:object-center" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/30" />

      <div className="mx-auto w-full max-w-[1600px] px-6 pb-12 lg:px-12 lg:pb-16">
        <motion.p
          className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          Moda uomo e donna dal 1967
        </motion.p>
        <motion.h1
          className="mt-4 max-w-[14ch] text-[clamp(3.5rem,11vw,11rem)] font-bold leading-[0.9] tracking-[-0.04em] text-white"
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
        >
          La moda che ti somiglia.
        </motion.h1>
        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease }}
        >
          <a href="/donna" className={`${btnBase} bg-ink text-white ring-1 ring-white/30 hover:bg-white hover:text-ink`}>
            Scopri Donna <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <a href="/uomo" className={`${btnBase} border border-white/70 text-white hover:bg-white hover:text-ink`}>
            Scopri Uomo <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. VETRINA DONNA / UOMO                                             */
/* ------------------------------------------------------------------ */

function Vetrina() {
  const [hover, setHover] = useState<"donna" | "uomo" | null>(null);
  const items = [
    { id: "donna" as const, title: "Donna", href: "/donna", img: "/images/donna.webp", text: "Capi da portare dal mattino alla sera." },
    { id: "uomo" as const, title: "Uomo", href: "/uomo", img: "/images/uomo.webp", text: "Stile pulito, tessuti che durano." },
  ];
  return (
    <section aria-label="Donna e Uomo" className="flex flex-col lg:h-[100svh] lg:min-h-[640px] lg:flex-row">
      {items.map((it) => {
        const grow = hover === it.id ? "lg:flex-[6]" : hover ? "lg:flex-[4]" : "lg:flex-[5]";
        return (
          <a
            key={it.id}
            href={it.href}
            onMouseEnter={() => setHover(it.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(it.id)}
            onBlur={() => setHover(null)}
            className={`group relative isolate flex h-[70svh] flex-1 items-end overflow-hidden bg-muted transition-[flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-auto ${grow}`}
          >
            <div className="absolute inset-0 -z-10 transition-transform duration-[1200ms] ease-out group-hover:scale-105">
              <Pic src={it.img} alt={`Collezione ${it.title}`} sizes="(min-width:1024px) 50vw, 100vw" />
            </div>
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="p-8 text-white transition-transform duration-700 ease-out group-hover:-translate-y-4 lg:p-12">
              <p className="text-[clamp(3rem,7vw,7rem)] font-bold leading-[0.9] tracking-[-0.04em]">{it.title}</p>
              <p className="mt-3 flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-white/85">
                {it.text} <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </p>
            </div>
          </a>
        );
      })}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. CAPSULE (carosello con drag)                                     */
/* ------------------------------------------------------------------ */

function Capsule() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (wrap.current && track.current) setLimit(Math.min(0, wrap.current.clientWidth - track.current.scrollWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section aria-labelledby="capsule-t" className="overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Kicker>Capsule della stagione</Kicker>
            <h2 id="capsule-t" className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Pochi capi, scelti bene.</h2>
          </div>
          <p className="max-w-[44ch] text-base text-muted lg:text-lg">Trascina per scorrere le capsule dell'inverno.</p>
        </div>
        <RedLine className="mt-8" />
      </div>

      <div ref={wrap} className="mx-auto mt-12 max-w-[1600px] cursor-grab overflow-hidden px-6 active:cursor-grabbing lg:px-12">
        <motion.div ref={track} drag="x" dragConstraints={{ left: limit, right: 0 }} dragElastic={0.1} className="flex gap-6">
          {CAPSULES.map((c) => (
            <a
              key={c.slug}
              href={`/capsule/${c.slug}`}
              draggable={false}
              className="group relative isolate block aspect-[3/4] w-[78vw] shrink-0 overflow-hidden bg-muted sm:w-[44vw] lg:w-[26vw] lg:max-w-[420px]"
            >
              <div className="absolute inset-0 -z-10 transition-transform duration-1000 group-hover:scale-105">
                <Pic src={c.img} alt={c.title} sizes="(min-width:1024px) 26vw, 78vw" />
              </div>
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/75">{c.tag}</p>
                  <p className="mt-2 text-2xl font-semibold leading-tight tracking-tight">{c.title}</p>
                </div>
                <ArrowUpRight size={24} strokeWidth={1.5} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. CAPO SPOTLIGHT (momento interattivo)                             */
/* ------------------------------------------------------------------ */

function Spotlight() {
  const [i, setI] = useState(0);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    setI(x < 0.33 ? 0 : x < 0.66 ? 1 : 2);
  };
  return (
    <section aria-labelledby="spot-t" className="bg-surface py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-6 lg:grid-cols-12 lg:items-center lg:gap-20 lg:px-12">
        <div className="lg:col-span-7">
          <div
            className="relative aspect-[4/5] w-full cursor-ew-resize overflow-hidden bg-canvas lg:aspect-[5/6]"
            onMouseMove={onMove}
            onMouseLeave={() => setI(0)}
          >
            {SPOT_VIEWS.map((v, idx) => (
              <div key={v.key} className={`absolute inset-0 transition-opacity duration-500 ${i === idx ? "opacity-100" : "opacity-0"}`} aria-hidden={i !== idx}>
                <Pic src={v.img} alt={`Capo in evidenza, inquadratura ${v.key.toLowerCase()}`} sizes="(min-width:1024px) 58vw, 100vw" />
              </div>
            ))}
            <p className="absolute left-4 top-4 bg-bosio-red px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">Novità</p>
            <p className="pointer-events-none absolute bottom-4 left-4 bg-canvas/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-ink">{SPOT_VIEWS[i].key}</p>
          </div>
          <div className="mt-4 flex gap-2" role="group" aria-label="Cambia inquadratura">
            {SPOT_VIEWS.map((v, idx) => (
              <button
                key={v.key}
                type="button"
                onClick={() => setI(idx)}
                aria-pressed={i === idx}
                className={`border px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${i === idx ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink"}`}
              >
                {v.key}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <Kicker>Capo in evidenza · Blauer</Kicker>
          <h2 id="spot-t" className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Il piumino della stagione.</h2>
          <RedLine className="mt-8 max-w-24" />
          <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
            {["Guardalo davanti, nel dettaglio e dietro", "Provalo in negozio, senza impegno", "Ti aiutiamo a trovare la taglia giusta"].map((t) => (
              <li key={t} className="flex items-center gap-3 py-4 text-base">
                <Sparkles size={20} strokeWidth={1.5} className="text-bosio-red" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="/capo/piumino-blauer" className={`${btnBase} bg-ink text-white hover:bg-bosio-red`}>Vedi il capo <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" /></a>
            <a href="/store" className={`${btnBase} border border-line text-ink hover:border-ink`}>Provalo in store</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. BRAND PARTNER (marquee)                                          */
/* ------------------------------------------------------------------ */

function Brands() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <section aria-labelledby="brand-t" className="border-y border-hairline py-16">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <Kicker>Brand che trovi da noi</Kicker>
        <h2 id="brand-t" className="sr-only">I brand distribuiti</h2>
      </div>
      <div className="group mt-8 overflow-hidden">
        <ul className="animate-marquee flex w-max gap-14 group-hover:[animation-play-state:paused]">
          {row.map((b, idx) => (
            <li key={`${b}-${idx}`} aria-hidden={idx >= BRANDS.length} className="whitespace-nowrap text-3xl font-semibold tracking-tight text-muted md:text-5xl">
              {b}
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-8 max-w-[1600px] px-6 text-sm text-muted lg:px-12">E molti altri.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. FAMIGLIA DAL 1967                                                */
/* ------------------------------------------------------------------ */

function Counter({ to, className = "" }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce) {
      setN(to);
      return;
    }
    if (!seen) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1800;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 4);
      setN(Math.round(to * eased));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, reduce]);

  return (
    <span ref={ref} className={className} aria-label={String(to)}>
      <span aria-hidden="true">{n}</span>
    </span>
  );
}

function Famiglia() {
  return (
    <section aria-labelledby="fam-t" className="bg-ink py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <Kicker light>Famiglia dal 1967</Kicker>
        <h2 id="fam-t" className="sr-only">Una storia di famiglia</h2>
        <RedLine className="mt-6" />
        <dl className="mt-16 grid gap-12 md:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Anno di fondazione</dt>
            <dd className="mt-3 text-[clamp(4rem,10vw,9rem)] font-light leading-none tracking-[-0.04em]"><Counter to={1967} /></dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Generazioni</dt>
            <dd className="mt-3 text-[clamp(4rem,10vw,9rem)] font-light leading-none tracking-[-0.04em]"><Counter to={3} /></dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Fratelli alla guida</dt>
            <dd className="mt-3 text-[clamp(4rem,10vw,9rem)] font-light leading-none tracking-[-0.04em]"><Counter to={5} /></dd>
          </div>
        </dl>
        <p className="mt-16 max-w-[62ch] text-lg leading-relaxed text-white/85 lg:text-xl">
          Per noi la moda è espressione e identità. Il nostro impegno è capire ogni cliente, così quando entri in negozio trovi qualcuno che ti conosce.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. STORE                                                            */
/* ------------------------------------------------------------------ */

function StoreCard({ s }: { s: Store }) {
  const state = useOpenNow(s);
  const maps = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Bosio Fashion, ${s.address}, ${s.zip} ${s.city}`)}`;
  return (
    <article className="flex flex-col bg-surface p-8">
      <div className="flex items-start justify-between gap-4">
        <h4 className="text-3xl font-semibold tracking-tight">{s.city}</h4>
        <p className="flex min-h-6 items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]" aria-live="polite">
          {state && state.status !== "unknown" && (
            <>
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${state.status === "open" ? "bg-bosio-red" : "bg-muted"}`} />
              <span className={state.status === "open" ? "text-bosio-red" : "text-muted"}>{state.status === "open" ? "Aperto ora" : "Chiuso"}</span>
            </>
          )}
        </p>
      </div>
      {state && state.note && <p className="mt-1 text-sm text-muted">{state.note}</p>}
      <p className="mt-6 flex gap-3 text-base"><MapPin size={20} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden="true" />{s.address}, {s.zip} {s.city} ({s.province})</p>
      <p className="mt-3 flex gap-3 text-base"><Phone size={20} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden="true" /><a href={`tel:${s.tel}`} className="underline-offset-4 hover:underline">{s.telDisplay}</a></p>
      <div className="mt-3 flex gap-3 text-sm text-muted">
        <Clock size={20} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden="true" />
        <ul>{s.hoursLabel.map((h) => <li key={h}>{h}</li>)}</ul>
      </div>
      <div className="mt-auto flex gap-3 pt-8">
        <a href={maps} target="_blank" rel="noopener noreferrer" className={`${btnBase} flex-1 bg-ink !px-4 text-white hover:bg-bosio-red`}><Navigation size={20} strokeWidth={1.5} aria-hidden="true" /> Indicazioni</a>
        <a href={`tel:${s.tel}`} className={`${btnBase} flex-1 border border-line !px-4 text-ink hover:border-ink`}>Chiama</a>
      </div>
    </article>
  );
}

function Stores() {
  const groups: { province: "BG" | "BS"; name: string }[] = [
    { province: "BG", name: "Bergamo" },
    { province: "BS", name: "Brescia" },
  ];
  return (
    <section aria-labelledby="store-t" className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <Kicker>I nostri store</Kicker>
        <h2 id="store-t" className="mt-4 max-w-[18ch] text-4xl font-semibold tracking-tight md:text-6xl">Quattro negozi, a poca strada da te.</h2>
        <RedLine className="mt-8" />
        <div className="mt-14 space-y-14">
          {groups.map((g) => (
            <div key={g.province}>
              <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-muted">Provincia di {g.name}</h3>
              <div className="grid gap-px bg-hairline md:grid-cols-2">
                {STORES.filter((s) => s.province === g.province).map((s) => <StoreCard key={s.id} s={s} />)}
              </div>
            </div>
          ))}
        </div>
        <a href="/store" className="mt-12 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-bosio-red underline-offset-8 hover:underline">
          Tutti gli store e gli orari <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. b.love                                                           */
/* ------------------------------------------------------------------ */

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-bosio-red" role="alert">{error}</p>}
    </div>
  );
}

const inputCls = "w-full border border-line bg-surface px-4 py-3 text-base text-ink outline-none transition-colors focus:border-ink";

function BLove() {
  const f = useLoyaltyForm();
  const err = (k: keyof FormValues) => (f.touched[k] ? f.errors[k] : undefined);
  const aria = (k: keyof FormValues) => ({ "aria-invalid": !!err(k), "aria-describedby": err(k) ? `${k}-err` : undefined });

  return (
    <section id="b-love" aria-labelledby="blove-t" className="bg-bosio-red py-24 text-white lg:py-32">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-6 lg:grid-cols-2 lg:gap-24 lg:px-12">
        <div>
          <Kicker light>Programma fedeltà</Kicker>
          <h2 id="blove-t" className="mt-4 text-[clamp(3.5rem,9vw,8rem)] font-bold leading-[0.9] tracking-[-0.04em]">b.love</h2>
          <p className="mt-8 max-w-[62ch] text-lg leading-relaxed">
            Entra nel programma b.love di Bosio Fashion. Iscriviti in un minuto e scegli lo store dove vuoi essere accolto.
          </p>
          <a href={BLOVE_PDF} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] underline underline-offset-8">
            Leggi il regolamento b.love <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        <form onSubmit={f.submit} noValidate className="bg-surface p-6 text-ink sm:p-10" aria-label="Iscrizione a b.love">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="nome" label="Nome" error={err("nome")}>
              <input id="nome" name="nome" autoComplete="given-name" className={inputCls} value={f.values.nome} onChange={(e) => f.set("nome", e.target.value)} onBlur={() => f.blur("nome")} {...aria("nome")} />
            </Field>
            <Field id="cognome" label="Cognome" error={err("cognome")}>
              <input id="cognome" name="cognome" autoComplete="family-name" className={inputCls} value={f.values.cognome} onChange={(e) => f.set("cognome", e.target.value)} onBlur={() => f.blur("cognome")} {...aria("cognome")} />
            </Field>
            <Field id="email" label="Email" error={err("email")}>
              <input id="email" name="email" type="email" autoComplete="email" className={inputCls} value={f.values.email} onChange={(e) => f.set("email", e.target.value)} onBlur={() => f.blur("email")} {...aria("email")} />
            </Field>
            <Field id="telefono" label="Telefono (facoltativo)" error={err("telefono")}>
              <input id="telefono" name="telefono" type="tel" autoComplete="tel" className={inputCls} value={f.values.telefono} onChange={(e) => f.set("telefono", e.target.value)} onBlur={() => f.blur("telefono")} {...aria("telefono")} />
            </Field>
            <Field id="store" label="Store preferito" error={err("store")}>
              <select id="store" name="store" className={inputCls} value={f.values.store} onChange={(e) => f.set("store", e.target.value)} onBlur={() => f.blur("store")} {...aria("store")}>
                <option value="">Scegli uno store</option>
                {STORES.map((s) => <option key={s.id} value={s.id}>{s.city} ({s.province})</option>)}
              </select>
            </Field>
            <Field id="preferenza" label="Preferenza" error={err("preferenza")}>
              <select id="preferenza" name="preferenza" className={inputCls} value={f.values.preferenza} onChange={(e) => f.set("preferenza", e.target.value)} onBlur={() => f.blur("preferenza")} {...aria("preferenza")}>
                <option value="">Scegli</option>
                <option value="donna">Donna</option>
                <option value="uomo">Uomo</option>
                <option value="entrambi">Entrambi</option>
              </select>
            </Field>
          </div>

          <div className="mt-6 space-y-3 text-sm">
            <div>
              <label className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#e2001a]" checked={f.values.privacy} onChange={(e) => f.set("privacy", e.target.checked)} onBlur={() => f.blur("privacy")} aria-invalid={!!err("privacy")} aria-describedby={err("privacy") ? "privacy-err" : undefined} />
                <span>Ho letto l'<a href="#footer" className="underline underline-offset-4">Informativa Privacy</a> e acconsento al trattamento dei miei dati per l'iscrizione a b.love. (obbligatorio)</span>
              </label>
              {err("privacy") && <p id="privacy-err" className="mt-1 text-sm text-bosio-red" role="alert">{err("privacy")}</p>}
            </div>
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#e2001a]" checked={f.values.marketing} onChange={(e) => f.set("marketing", e.target.checked)} />
              <span>Voglio ricevere novità e comunicazioni commerciali da Bosio Fashion. (facoltativo)</span>
            </label>
          </div>

          <button type="submit" disabled={f.status === "sending"} className={`${btnBase} mt-8 w-full bg-bosio-red text-white hover:bg-ink disabled:opacity-60`}>
            {f.status === "sending" ? "Invio in corso" : "Iscriviti a b.love"}
          </button>

          <div aria-live="polite" className="min-h-6">
            {f.status === "success" && <p className="mt-4 text-base text-ink">{f.message}</p>}
            {f.status === "error" && <p className="mt-4 text-base text-bosio-red" role="alert">{f.message}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. INSTAGRAM                                                       */
/* ------------------------------------------------------------------ */

function InstagramGrid() {
  return (
    <section aria-labelledby="ig-t" className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Kicker>Instagram</Kicker>
            <h2 id="ig-t" className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Seguici ogni giorno.</h2>
          </div>
          <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className={`${btnBase} bg-ink text-white hover:bg-bosio-red`}>
            <Instagram size={20} strokeWidth={1.5} aria-hidden="true" /> Seguici su @bosiofashion
          </a>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-2 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <li key={n} className="relative aspect-square overflow-hidden bg-hairline">
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Apri Instagram, immagine ${n}`} className="group block h-full w-full">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                  <Pic src={`/images/ig-${n}.webp`} alt="" sizes="(min-width:768px) 33vw, 50vw" />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 11. JOURNAL                                                         */
/* ------------------------------------------------------------------ */

function Journal() {
  const [lead, ...rest] = JOURNAL;
  return (
    <section aria-labelledby="j-t" className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Kicker>Journal</Kicker>
            <h2 id="j-t" className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Stile, storie, appuntamenti.</h2>
          </div>
          <a href="/journal" className="hidden items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-bosio-red underline-offset-8 hover:underline sm:inline-flex">Tutti gli articoli <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" /></a>
        </div>
        <div className="mt-14 grid gap-px bg-hairline lg:grid-cols-5">
          <a href={`/journal/${lead.slug}`} className="group flex flex-col justify-between bg-canvas p-8 lg:col-span-3 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">{lead.cat} · {lead.date}</p>
            <div className="mt-24">
              <p className="max-w-[16ch] text-4xl font-semibold leading-tight tracking-tight md:text-5xl">{lead.title}</p>
              <p className="mt-6 max-w-[48ch] text-lg text-muted">{lead.text}</p>
              <ArrowUpRight size={24} strokeWidth={1.5} className="mt-8 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
            </div>
          </a>
          <div className="grid gap-px lg:col-span-2">
            {rest.map((a) => (
              <a key={a.slug} href={`/journal/${a.slug}`} className="group bg-canvas p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">{a.cat} · {a.date}</p>
                <p className="mt-6 text-2xl font-semibold leading-snug tracking-tight">{a.title}</p>
                <p className="mt-3 text-base text-muted">{a.text}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 12. LAVORA CON NOI                                                  */
/* ------------------------------------------------------------------ */

function Lavora() {
  return (
    <section aria-label="Lavora con noi" className="border-y border-ink">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center lg:px-12">
        <p className="text-base font-semibold">Cerchiamo persone che amano la moda e le persone.</p>
        <a href="/lavora-con-noi" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-bosio-red underline-offset-8 hover:underline">
          <Briefcase size={20} strokeWidth={1.5} aria-hidden="true" /> Candidati
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 13. FOOTER                                                          */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer id="footer" className="bg-ink pb-10 pt-20 text-white">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo mono className="w-40" />
            <p className="mt-6 max-w-[34ch] text-white/75">Moda uomo e donna dal 1967.</p>
            <div className="mt-6 flex gap-4">
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={24} strokeWidth={1.5} /></a>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={24} strokeWidth={1.5} /></a>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5">
            {STORES.map((s) => (
              <address key={s.id} className="text-sm not-italic leading-relaxed text-white/80">
                <p className="font-semibold text-white">{s.city}</p>
                <p>{s.address}, {s.zip} ({s.province})</p>
                <a href={`tel:${s.tel}`} className="underline-offset-4 hover:underline">{s.telDisplay}</a>
              </address>
            ))}
          </div>
          <div className="text-sm leading-relaxed text-white/80 lg:col-span-3">
            <p className="font-semibold text-white">Contatti</p>
            <a href="mailto:info@bosiofashion.it" className="block underline-offset-4 hover:underline">info@bosiofashion.it</a>
            <a href="tel:+39035982627" className="block underline-offset-4 hover:underline">+39 035 98 26 27</a>
          </div>
        </div>
        <ul className="mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/20 pt-8 text-sm text-white/75">
          {LEGAL.map((l) => <li key={l}><a href="#footer" className="underline-offset-4 hover:underline">{l}</a></li>)}
        </ul>
        <p className="mt-6 text-xs leading-relaxed text-white/60">
          © 2026 Bosio Fashion S.r.l. · P.IVA 02291310163 · Via Papa Giovanni Paolo I, 9, 24060 Sovere (BG). Immagini generate con AI.
        </p>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* PAGINA                                                              */
/* ------------------------------------------------------------------ */

export default function Home() {
  const jsonLd = STORES.map((s) => ({
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: `Bosio Fashion ${s.city}`,
    telephone: s.tel,
    address: { "@type": "PostalAddress", streetAddress: s.address, postalCode: s.zip, addressLocality: s.city, addressRegion: s.province, addressCountry: "IT" },
  }));
  return (
    <>
      <Grain />
      <Header />
      <main id="main">
        <Hero />
        <Vetrina />
        <Capsule />
        <Spotlight />
        <Brands />
        <Famiglia />
        <Stores />
        <BLove />
        <InstagramGrid />
        <Journal />
        <Lavora />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
