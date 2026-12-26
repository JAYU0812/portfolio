import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bus,
  Train,
  Palmtree,
  Sun,
  Moon,
  Waves,
  MapPin,
  Clock,
  Users,
  Play,
  RotateCcw,
  Bell,
  Calendar,
  Compass,
  Coffee,
  Sparkles,
  Ticket,
  Copy,
  Check,
  Loader2,
  RefreshCw,
  ExternalLink,
  Home,
  Navigation,
  FileText,
  Phone,
  Receipt,
  Bike,
} from "lucide-react";
import { TRIP_API_BASE, pingTripBackend } from "./api";

const SQUAD_MEMBERS = [
  { id: 1, name: "Jay Soni", initials: "JS" },
  { id: 2, name: "Aryan Shah", initials: "AS" },
  { id: 3, name: "Pruthvi Darji", initials: "PD" },
  { id: 4, name: "Ashish Darji", initials: "AD" },
];

const TRAIN_PNR = "8457135425";
const RETURN_PNR = "4661866350";
const STAY_MAPS_URL = "https://maps.app.goo.gl/thYZzPe2MKiaNbHFA";
const STAY2_MAPS_URL = "https://share.google/RPinjKyyt8v97o7uL";
const JOY_RIDE_MAPS_URL = "https://maps.app.goo.gl/HGvCTCJNLV1vdkMt5";

function getAutoStepForDate(dateOverride = null) {
  const iso = dateOverride || new Date().toISOString().slice(0, 10);
  if (iso >= "2027-01-21") return "return";
  if (iso === "2027-01-20") return "day5";
  if (iso === "2027-01-19") return "day4";
  if (iso === "2027-01-18") return "day3";
  if (iso === "2027-01-17") return "day2";
  if (iso === "2027-01-16") return "day1";
  return "day0";
}

const OTHER_DAYS = {
  day2: {
    label: "Day 2 · 17 January 2027",
    title: "South Goa Full-Day Scooter Road Trip",
    subtitle: "Longest scooter ride (~175–185 km round trip) · No clubbing tonight, keep evening relaxed",
    budget: "₹5,900 – ₹8,200 (for 4)",
    steps: [
      { time: "05:30 AM", title: "Leave Candolim on 2 Scooties", subtitle: "Early start from Beach Stay by Tiku to beat morning traffic", badge: "175–185 km" },
      { time: "08:00 AM", title: "Cabo de Rama Fort", subtitle: "Historic cliffside Portuguese fort with Arabian Sea views", badge: "Fort" },
      { time: "09:30 AM", title: "Agonda Beach", subtitle: "Peaceful South Goa shoreline walk and photos", badge: "Beach" },
      { time: "12:00 PM", title: "Vegetarian Lunch", subtitle: "Lunch near Agonda", badge: "Veg Lunch" },
      { time: "01:30 PM", title: "Palolem Beach & Butterfly Beach Boat", subtitle: "Crescent bay; take a boat trip to Butterfly Beach if weather & tide are safe", badge: "Check before visiting" },
      { time: "04:00 – 05:00 PM", title: "Return Ride to Candolim", subtitle: "Head back to Beach Stay by Tiku for dinner and rest", badge: "Relaxed Night" },
    ],
  },
  day3: {
    label: "Day 3 · 18 January 2027",
    title: "Stay Switch + Forts, Panjim & Big Daddy Casino",
    subtitle: "Check out Beach Stay by Tiku (10:30 AM) → Check in Beach Front Goa, Candolim (2:00 PM)",
    budget: "₹5,000–7,000 sightseeing & cruise + ~₹10,000 Casino + transport",
    showStay2Card: true,
    steps: [
      { time: "08:00 AM", title: "Breakfast & Leave Candolim", subtitle: "Pack up for check-out from Beach Stay by Tiku (10:30 AM)", badge: "Check-out" },
      { time: "09:00 AM", title: "Reis Magos Fort", subtitle: "Restored fort overlooking the Mandovi River", badge: "Fort" },
      { time: "10:30 AM", title: "Divar Island Ferry", subtitle: "Take the ferry to Divar Island, explore the village, and ferry back", badge: "On the spot" },
      { time: "12:30 – 02:30 PM", title: "Basilica of Bom Jesus, Se Cathedral & Veg Lunch", subtitle: "Old Goa UNESCO heritage churches followed by vegetarian lunch", badge: "Heritage" },
      { time: "02:00 PM onwards", title: "Check-in at Beach Front Goa (1 BHK)", subtitle: "Candolim 1 BHK · Balance ₹5,000 due · Carry physical Gov ID printout for all 4 guests", badge: "New Stay" },
      { time: "03:30 PM", title: "Explore Fontainhas", subtitle: "Colourful Portuguese-style Latin Quarter in Panjim", badge: "Panjim" },
      { time: "05:30 – 06:30 PM", title: "Mandovi River Sunset Cruise", subtitle: "Subject to sailing schedule", badge: "Check before visiting" },
      { time: "08:00 PM onwards", title: "Big Daddy Candolim Casino", subtitle: "Signature Package ~₹2,500/person (₹10,000 for 4) · 21+ Gov Photo ID & smart casual dress", badge: "Book online in advance" },
    ],
  },
  day4: {
    label: "Day 4 · 19 January 2027",
    title: "Dudhsagar Waterfall & Mikey's Place Pub",
    subtitle: "Collem jeep safari (~70–75 km each way) + relaxed Candolim pub evening",
    budget: "₹6,400–8,100 waterfall, food & transport + ₹2,000–3,000 pub",
    steps: [
      { time: "05:30 AM", title: "Leave Candolim (Beach Front Goa)", subtitle: "Early ride inland to Collem (~70–75 km)", badge: "~75 km" },
      { time: "08:00 – 09:00 AM", title: "Reach Collem & Authorised Shared Jeep Safari", subtitle: "Forest-authorised 4x4 jeep safari into Bhagwan Mahaveer Sanctuary", badge: "Book online in advance" },
      { time: "11:00 AM", title: "Dudhsagar Waterfalls", subtitle: "Enjoy the waterfall and take photos", badge: "Waterfall" },
      { time: "01:00 PM", title: "Return by Jeep & Lunch", subtitle: "Lunch near Collem before riding back", badge: "Veg Lunch" },
      { time: "03:00 – 05:00 PM", title: "Return to Candolim", subtitle: "Rest at Beach Front Goa (Society pools open 8 AM – 6 PM)", badge: "Rest" },
      { time: "08:00 PM onwards", title: "Mikey's Place Bar & Restaurant", subtitle: "Relaxed pub evening with drinks, food & music in Candolim", badge: "Pub Night" },
    ],
  },
  day5: {
    label: "Day 5 · 20 January 2027",
    title: "Forts, Anjuna Flea Market & SinQ Finale",
    subtitle: "North Goa forts & beaches + return scooties at 6:30 PM + SinQ Nightclub",
    budget: "₹3,500–5,000 sightseeing & food + ₹5,000–8,000 club & taxi",
    steps: [
      { time: "07:30 – 08:30 AM", title: "Fort Aguada & Sinquerim Beach", subtitle: "Morning fort and beach walk", badge: "Fort & Beach" },
      { time: "10:00 AM", title: "Anjuna Flea Market", subtitle: "Wednesday iconic flea market for shopping & souvenirs", badge: "Check before visiting" },
      { time: "12:00 – 01:00 PM", title: "Anjuna Beach & Vegetarian Lunch", subtitle: "Beach time and veg lunch nearby", badge: "Veg Lunch" },
      { time: "02:00 – 04:30 PM", title: "Vagator Beach, Chapora Fort & Assagao/Siolim", subtitle: "Red cliffs, Dil Chahta Hai fort, and scenic village ride", badge: "North Goa" },
      { time: "06:30 PM", title: "Return 2 Scooties to Joy Ride Goa", subtitle: "Hand back both scooties & collect ₹2,000 deposit refund", badge: "₹2,000 Refund" },
      { time: "09:00 PM onwards", title: "Final Party Night at SinQ Nightclub", subtitle: "Poolside DJs in Candolim · Return by taxi & pack for 21 Jan 10 AM checkout", badge: "Main Party Night 2" },
    ],
  },
};
const DAY1_STEPS = [
  {
    id: "arrive-mao",
    time: "~09:00 AM",
    title: "Arrive at Madgaon Station (MAO)",
    subtitle: "Train 16335 GIMB–NCJ Express reaches South Goa",
    badge: "Arrival",
  },
  {
    id: "to-stay",
    time: "09:15 – 10:15 AM",
    title: "Taxi to Beach Stay by Tiku",
    subtitle: "44.2 km coastal taxi ride via NH66 & Panjim (~45–60 min) to Candolim",
    badge: "Taxi · 44.2 km",
    mapsUrl: STAY_MAPS_URL,
  },
  {
    id: "checkin",
    time: "10:15 AM",
    title: "Check-in & Luggage Drop at Beach Stay by Tiku",
    subtitle: "Booking #0468 · 1st Big Room (4 Members) · Check-in 12 PM onwards · Drop bags & freshen up",
    badge: "Balance ₹3,600",
  },
  {
    id: "scooty-rent",
    time: "11:00 AM",
    title: "Rent 2 Scooties at Joy Ride Goa",
    subtitle: "1.3 km from stay (~4 min / 15 min walk) · Candolim Beach Rd, Murrod Vaddo · ₹500/scooty/day + ₹2,000 deposit",
    badge: "Pay ₹7,000 (₹2k refund)",
    mapsUrl: JOY_RIDE_MAPS_URL,
  },
  {
    id: "veg-lunch",
    time: "12:00 PM",
    title: "Vegetarian Lunch near Candolim",
    subtitle: "Proper veg meal near your base before starting beach hopping",
    badge: "Veg Lunch",
  },
  {
    id: "calangute",
    time: "01:00 PM",
    title: "Calangute Beach",
    subtitle: "Beach walk, coastal views, and group photos",
    badge: "North Goa",
  },
  {
    id: "baga-watersports",
    time: "02:30 PM",
    title: "Baga Beach & 5-in-1 Water Sports",
    subtitle: "Parasailing, Jet Ski, Banana Boat, Bumper Ride & Speedboat combo (confirm price before paying)",
    badge: "On the spot",
  },
  {
    id: "candolim-sunset",
    time: "05:00 PM",
    title: "Candolim Beach Sunset",
    subtitle: "Golden hour sunset back near Beach Stay by Tiku",
    badge: "Sunset",
  },
  {
    id: "titos-party",
    time: "08:00 PM onwards",
    title: "Party Night at Tito's Lane, Baga",
    subtitle: "Pick one main club (Club Tito's, Cafe Mambo, or Hammerzz). Return to stay by taxi — no scooties after drinks",
    badge: "Main Party Night 1",
  },
];

const JOURNEY_LEGS = [
  {
    id: "bus",
    stepLabel: "Leg 1 · Highway Bus",
    title: "Ahmedabad to Vadodara",
    date: "15 Jan 2027",
    departTime: "12:00 PM",
    arriveTime: "03:00 PM",
    duration: "3h 00m",
    from: "Ahmedabad",
    to: "Vadodara",
    badge: "By Bus",
    details: "Squad meets in Ahmedabad and departs at 12:00 PM sharp via NE-1 Expressway, reaching Vadodara at 3:00 PM.",
    checkpoints: ["Ahmedabad (12:00 PM)", "NE-1 Expressway", "Vadodara (03:00 PM)"],
  },
  {
    id: "transfer",
    stepLabel: "Transfer · Station Break",
    title: "Vadodara Junction Buffer",
    date: "15 Jan 2027",
    departTime: "03:00 PM",
    arriveTime: "05:30 PM",
    duration: "2h 30m",
    from: "Vadodara Bus Stand",
    to: "Vadodara Jn (BRC)",
    badge: "Halt & Prep",
    details: "Relaxed 2.5-hour window to grab food, stock snacks/water for the overnight ride, and reach platform before 5:30 PM.",
    checkpoints: ["Freshen up", "Food & Snacks", "Platform Check"],
  },
  {
    id: "train",
    stepLabel: "Leg 2 · Train 16335",
    title: "Vadodara to Madgaon (Goa)",
    date: "15–16 Jan 2027",
    departTime: "05:30 PM",
    arriveTime: "~09:00 AM",
    duration: "15h 30m",
    from: "Vadodara Jn (BRC)",
    to: "Madgaon (MAO), Goa",
    badge: "16335 Express",
    details: "Overnight Konkan Railway journey on Train 16335 GIMB–NCJ Express, waking up to palm trees and arriving in Goa around 9:00 AM.",
    checkpoints: [
      "Vadodara (5:30 PM)",
      "Surat (7:24 PM)",
      "Panvel (11:52 PM)",
      "Ratnagiri (4:20 AM)",
      "Madgaon Goa (~9:00 AM)",
    ],
  },
];

function FloatingWaves({ isDark }) {
  const fill1 = isDark ? "rgba(20, 184, 166, 0.14)" : "rgba(14, 116, 144, 0.10)";
  const fill2 = isDark ? "rgba(245, 158, 11, 0.10)" : "rgba(249, 115, 22, 0.08)";

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none">
      <motion.svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="h-16 w-[200%] sm:h-24"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <path
          d="M0,64 C240,120 480,8 720,64 C960,120 1200,8 1440,64 L1440,120 L0,120 Z"
          fill={fill1}
        />
      </motion.svg>
      <motion.svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-12 w-[200%] sm:h-20"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        <path
          d="M0,48 C320,108 420,12 720,58 C1020,104 1140,10 1440,48 L1440,120 L0,120 Z"
          fill={fill2}
        />
      </motion.svg>
    </div>
  );
}

export default function TripPlannerApp() {
  const [theme, setTheme] = useState("light");
  const isDark = theme === "dark";

  const [previewDate, setPreviewDate] = useState(null); // null = live today, or "2027-01-16"
  const [activeStep, setActiveStep] = useState(() => getAutoStepForDate(null));
  const [activeLeg, setActiveLeg] = useState(0); // 0: Bus, 1: Transfer, 2: Train
  const [day1StepIdx, setDay1StepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [copiedPnr, setCopiedPnr] = useState(false);
  const [copiedReturnPnr, setCopiedReturnPnr] = useState(false);
  const [pnrResult, setPnrResult] = useState(null);
  const [pnrLoading, setPnrLoading] = useState(false);
  const [returnPnrResult, setReturnPnrResult] = useState(null);
  const [returnPnrLoading, setReturnPnrLoading] = useState(false);
  const [notifPerm, setNotifPerm] = useState(() =>
    typeof Notification !== "undefined" ? Notification.permission : "default"
  );

  // Wake backend silently
  useEffect(() => {
    pingTripBackend();
  }, []);

  // Request notification permission on entry
  useEffect(() => {
    if (typeof Notification === "undefined") return;
    if (Notification.permission === "default") {
      try {
        Notification.requestPermission().then(setNotifPerm).catch(() => {});
      } catch {
        // ignore if gesture required
      }
    }
  }, []);

  // Auto-advance journey animation when playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveLeg((prev) => {
        if (prev >= 2) {
          setIsPlaying(false);
          return 2;
        }
        return prev + 1;
      });
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const replayJourney = () => {
    setActiveLeg(0);
    setIsPlaying(true);
  };

  const checkLivePnr = async (pnr = TRAIN_PNR, isReturn = false) => {
    if (isReturn) setReturnPnrLoading(true);
    else setPnrLoading(true);
    try {
      const r = await fetch(`${TRIP_API_BASE}/api/pnr/${pnr}`);
      const data = await r.json();
      if (isReturn) setReturnPnrResult(data);
      else setPnrResult(data);
    } catch {
      const errObj = { error: "Could not reach backend to check PNR." };
      if (isReturn) setReturnPnrResult(errObj);
      else setPnrResult(errObj);
    } finally {
      if (isReturn) setReturnPnrLoading(false);
      else setPnrLoading(false);
    }
  };

  const currentLeg = JOURNEY_LEGS[activeLeg];

  // Goa Beach-Vibe Tokens
  const bgClass = isDark
    ? "bg-[#060C12] text-slate-100"
    : "bg-gradient-to-b from-[#FFFBF2] via-[#FFF8EC] to-[#F3FAF9] text-slate-900";
  const cardClass = isDark
    ? "border-teal-400/15 bg-[#0C1620]/90 shadow-lg shadow-black/40"
    : "border-amber-900/10 bg-white/90 shadow-lg shadow-amber-900/5";
  const mutedText = isDark ? "text-slate-400" : "text-slate-600";

  // Progress percentage along the animated route track
  const progressPercent = activeLeg === 0 ? 22 : activeLeg === 1 ? 50 : 94;

  return (
    <div className={`min-h-screen w-full overflow-x-hidden flex flex-col justify-between transition-colors duration-300 ${bgClass}`}>
      {/* HEADER */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md ${
          isDark ? "border-white/10 bg-[#060C12]/85" : "border-amber-900/10 bg-[#FFFBF2]/85"
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-amber-500 text-white shadow-sm">
              <Palmtree className="h-4 w-4" />
            </div>
            <div>
              <span className="text-sm font-bold tracking-tight">Goa Squad ’27</span>
              <span className={`ml-2 hidden sm:inline text-xs ${mutedText}`}>4 Travelers</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {notifPerm === "default" && (
              <button
                onClick={() => {
                  if (typeof Notification !== "undefined") {
                    Notification.requestPermission().then(setNotifPerm).catch(() => {});
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium cursor-pointer transition-all hover:-translate-y-0.5 ${
                  isDark ? "border-teal-400/30 bg-teal-400/10 text-teal-300" : "border-teal-700/20 bg-teal-50 text-teal-800"
                }`}
              >
                <Bell className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Alerts</span>
              </button>
            )}
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer transition-all hover:-translate-y-0.5 ${
                isDark ? "border-white/15 bg-white/5 text-slate-200" : "border-amber-900/15 bg-white text-slate-800 shadow-xs"
              }`}
            >
              {isDark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-teal-700" />}
              <span>{isDark ? "Beach Day" : "Sunset Night"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* HERO WITH FLOATING WAVES */}
      <section className="relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300">
              <Waves className="h-3.5 w-3.5" />
              <span>15 January 2027 · Squad of 4</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Ahmedabad to{" "}
              <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-amber-500 dark:from-teal-300 dark:via-cyan-300 dark:to-amber-300 bg-clip-text text-transparent">
                Goa Beaches
              </span>
            </h1>

            <p className={`mt-3 text-sm sm:text-base leading-relaxed ${mutedText}`}>
              Our 4-person coastal expedition: highway bus from Ahmedabad to Vadodara, followed by Train 16335 overnight to Madgaon.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
              <div className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-medium ${cardClass}`}>
                <Users className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                <span>4 People</span>
              </div>
              <div className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-medium ${cardClass}`}>
                <Calendar className="h-3.5 w-3.5 text-amber-500" />
                <span>Depart 15 Jan · 12:00 PM</span>
              </div>
              <div className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-medium ${cardClass}`}>
                <Compass className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>Reach Goa 16 Jan · ~9:00 AM</span>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(TRAIN_PNR).catch(() => {});
                  setCopiedPnr(true);
                  setTimeout(() => setCopiedPnr(false), 1800);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono font-semibold cursor-pointer transition-all hover:-translate-y-0.5 ${cardClass}`}
              >
                <Ticket className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                <span>PNR: {TRAIN_PNR}</span>
                {copiedPnr ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3 opacity-60" />}
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setActiveLeg(2);
                  checkLivePnr();
                }}
                disabled={pnrLoading}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
              >
                {pnrLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
                <span>{pnrLoading ? "Checking PNR..." : "Check Live PNR"}</span>
              </button>
              <a
                href="/tickets/8457135425.pdf"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all hover:-translate-y-0.5 ${cardClass}`}
              >
                <FileText className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                <span>Onward Ticket PDF</span>
              </a>
            </div>

            {pnrResult && (
              <div
                className={`mt-4 rounded-2xl border p-4 text-xs ${
                  isDark ? "border-teal-400/30 bg-[#0C1620]" : "border-teal-600/25 bg-white shadow-md"
                }`}
              >
                {pnrResult.error || pnrResult.configured === false ? (
                  <div>
                    <div className="font-semibold">PNR {TRAIN_PNR}</div>
                    <div className={`mt-1 ${mutedText}`}>{pnrResult.message || pnrResult.error}</div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono font-bold">
                        PNR {pnrResult.pnr} · {pnrResult.trainNumber} {pnrResult.trainName} ({pnrResult.travelClass || "3A"})
                      </span>
                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                        {pnrResult.chartPrepared ? "Chart Prepared" : "Live Status"}
                      </span>
                    </div>
                    <div className={`flex flex-wrap gap-3 font-mono ${mutedText}`}>
                      {pnrResult.departureTime && <span>Dep: {pnrResult.departureTime}</span>}
                      {pnrResult.arrivalTime && <span>Arr: {pnrResult.arrivalTime}</span>}
                      {pnrResult.platform && <span>Platform: {pnrResult.platform}</span>}
                      {pnrResult.ticketFare && <span>Fare: ₹{pnrResult.ticketFare}</span>}
                    </div>
                    {Array.isArray(pnrResult.passengers) && pnrResult.passengers.length > 0 && (
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {pnrResult.passengers.map((p, i) => (
                          <div key={i} className={`flex items-center justify-between rounded-lg border px-3 py-1.5 font-mono ${isDark ? "border-white/10 bg-black/30" : "border-black/10 bg-teal-50/50"}`}>
                            <span>
                              P{p.Number || i + 1}: {p.CurrentStatus || p.currentStatus || p.BookingStatus || "Checked"}
                            </span>
                            {p.Prediction && (
                              <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-300">{p.Prediction}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 4-Person Squad Roster */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {SQUAD_MEMBERS.map((member) => (
                <div
                  key={member.id}
                  className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 transition-all hover:-translate-y-0.5 ${cardClass}`}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-amber-500 text-xs font-bold text-white">
                    {member.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold">{member.name}</div>
                    <div className={`text-[10px] ${mutedText}`}>Traveler #{member.id}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <FloatingWaves isDark={isDark} />
      </section>

      {/* MAIN ANIMATED STEPPER */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        {/* Date-Smart Stepper Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className={`inline-flex flex-wrap rounded-2xl border p-1.5 ${isDark ? "border-white/10 bg-[#0C1620]" : "border-amber-900/10 bg-white shadow-xs"}`}>
            {[
              { id: "day0", label: "Day 0 · 15 Jan", sub: "Bus & Train" },
              { id: "day1", label: "Day 1 · 16 Jan", sub: "Tiku Stay & Baga" },
              { id: "day2", label: "Day 2 · 17 Jan", sub: "South Goa" },
              { id: "day3", label: "Day 3 · 18 Jan", sub: "Beach Front & Casino" },
              { id: "day4", label: "Day 4 · 19 Jan", sub: "Dudhsagar" },
              { id: "day5", label: "Day 5 · 20 Jan", sub: "Forts & SinQ" },
              { id: "return", label: "Return · 21 Jan", sub: "Train 16338" },
            ].map((tab) => {
              const active = activeStep === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveStep(tab.id)}
                  className={`relative rounded-xl px-4 py-2 text-left transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-sm"
                      : isDark
                      ? "text-slate-300 hover:bg-white/5"
                      : "text-slate-700 hover:bg-amber-50"
                  }`}
                >
                  <div className="text-xs font-bold">{tab.label}</div>
                  <div className={`text-[10px] ${active ? "text-teal-100" : mutedText}`}>{tab.sub}</div>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => {
              const nextPreview = previewDate === "2027-01-16" ? null : "2027-01-16";
              setPreviewDate(nextPreview);
              setActiveStep(getAutoStepForDate(nextPreview));
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium cursor-pointer transition-all hover:-translate-y-0.5 ${cardClass}`}
          >
            <Calendar className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            <span>{previewDate === "2027-01-16" ? "Viewing: 16 Jan (Auto)" : "Preview 16 Jan Auto-View"}</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeStep === "day0" && (
            <motion.div
              key="step-day0"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`rounded-3xl border p-5 sm:p-8 backdrop-blur-md ${cardClass}`}
            >
          {/* Section Header + Replay Button */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                Day 0 · 15 January Route
              </span>
              <h2 className="mt-1 text-xl font-bold sm:text-2xl">
                Bus + Train Animated Journey
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-teal-600/20 transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                <span>{isPlaying ? "Playing..." : "Auto Play"}</span>
              </button>
              <button
                onClick={replayJourney}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all hover:-translate-y-0.5 cursor-pointer ${
                  isDark ? "border-white/15 bg-white/5 text-slate-200" : "border-black/10 bg-white text-slate-700 shadow-xs"
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay</span>
              </button>
            </div>
          </div>

          {/* ANIMATED ROUTE TRACK */}
          <div className={`mt-7 rounded-2xl border p-5 sm:p-6 ${isDark ? "border-white/10 bg-[#070E16]" : "border-amber-900/10 bg-[#FFFDF8]"}`}>
            <div className="relative flex items-center justify-between">
              {/* Background Line */}
              <div className={`absolute left-4 right-4 top-5 h-1 rounded-full ${isDark ? "bg-white/10" : "bg-slate-200"}`} />
              {/* Animated Progress Line */}
              <motion.div
                className="absolute left-4 top-5 h-1 rounded-full bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500"
                initial={{ width: "0%" }}
                animate={{ width: `calc(${progressPercent}% - 16px)` }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />

              {/* Moving Vehicle Indicator */}
              <motion.div
                className="absolute top-1 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-teal-600 text-white shadow-lg"
                animate={{ left: `${progressPercent}%` }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                {activeLeg === 0 ? (
                  <Bus className="h-4 w-4" />
                ) : activeLeg === 1 ? (
                  <Coffee className="h-4 w-4" />
                ) : (
                  <Train className="h-4 w-4" />
                )}
              </motion.div>

              {/* Station Nodes */}
              {[
                { label: "Ahmedabad", time: "12:00 PM", sub: "15 Jan", idx: 0 },
                { label: "Vadodara", time: "3:00 → 5:30 PM", sub: "Transfer", idx: 1 },
                { label: "Madgaon, Goa", time: "~9:00 AM", sub: "16 Jan", idx: 2 },
              ].map((node) => {
                const reached = activeLeg >= node.idx;
                return (
                  <button
                    key={node.label}
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveLeg(node.idx);
                    }}
                    className="relative z-10 flex flex-col items-center text-center cursor-pointer group"
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 group-hover:scale-110 ${
                        reached
                          ? "border-teal-500 bg-teal-500 text-white shadow-md shadow-teal-500/25"
                          : isDark
                          ? "border-white/20 bg-[#0C1620] text-slate-400"
                          : "border-slate-300 bg-white text-slate-400"
                      }`}
                    >
                      <MapPin className="h-4 w-4" />
                    </div>
                    <span className="mt-2.5 text-xs font-bold sm:text-sm">{node.label}</span>
                    <span className="font-mono text-[11px] font-semibold text-teal-600 dark:text-teal-400 tabular-nums">
                      {node.time}
                    </span>
                    <span className={`text-[10px] ${mutedText}`}>{node.sub}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Leg Selector Pills */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {JOURNEY_LEGS.map((leg, idx) => {
              const active = idx === activeLeg;
              const Icon = idx === 0 ? Bus : idx === 1 ? Coffee : Train;
              return (
                <button
                  key={leg.id}
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveLeg(idx);
                  }}
                  className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    active
                      ? isDark
                        ? "border-teal-400/60 bg-teal-400/10 shadow-md"
                        : "border-teal-600/40 bg-teal-50/80 shadow-md shadow-teal-900/5"
                      : isDark
                      ? "border-white/10 bg-white/5 hover:border-white/20"
                      : "border-black/10 bg-white hover:shadow-sm"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      active
                        ? "bg-teal-600 text-white"
                        : isDark
                        ? "bg-white/10 text-slate-300"
                        : "bg-amber-100/70 text-amber-800"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                      {leg.stepLabel}
                    </div>
                    <div className="truncate text-sm font-bold">{leg.title}</div>
                    <div className={`font-mono text-xs tabular-nums ${mutedText}`}>
                      {leg.departTime} → {leg.arriveTime}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Fade-in / Fade-out Active Leg Detail Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentLeg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className={`mt-6 rounded-2xl border p-5 sm:p-6 ${
                isDark ? "border-white/10 bg-[#081018]" : "border-amber-900/10 bg-gradient-to-br from-white to-amber-50/40"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
                      {currentLeg.badge}
                    </span>
                    {currentLeg.id === "train" && (
                      <>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/15 px-3 py-1 font-mono text-xs font-semibold text-teal-700 dark:text-teal-300">
                          <Ticket className="h-3 w-3" />
                          PNR: {TRAIN_PNR} · 3A · ₹5,775.40
                        </span>
                        <a
                          href="/tickets/8457135425.pdf"
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${cardClass}`}
                        >
                          <FileText className="h-3 w-3" />
                          <span>Ticket PDF</span>
                        </a>
                        <button
                          onClick={checkLivePnr}
                          disabled={pnrLoading}
                          className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-teal-700 cursor-pointer"
                        >
                          {pnrLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
                          <span>{pnrLoading ? "Checking..." : "Check Live PNR"}</span>
                        </button>
                      </>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold sm:text-xl">{currentLeg.title}</h3>
                  <p className={`mt-1.5 max-w-2xl text-sm leading-relaxed ${mutedText}`}>
                    {currentLeg.details}
                  </p>
                </div>

                <div className={`rounded-xl border px-4 py-3 text-right ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                  <div className={`flex items-center justify-end gap-1.5 text-xs ${mutedText}`}>
                    <Clock className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    <span>{currentLeg.date}</span>
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums">
                    {currentLeg.departTime} → {currentLeg.arriveTime}
                  </div>
                  <div className="text-xs font-medium text-teal-600 dark:text-teal-400">
                    Duration: {currentLeg.duration}
                  </div>
                </div>
              </div>

              {/* Checkpoints */}
              <div className="mt-5 flex flex-wrap gap-2">
                {currentLeg.checkpoints.map((cp) => (
                  <span
                    key={cp}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs ${
                      isDark ? "border-white/10 bg-white/5 text-slate-200" : "border-black/10 bg-white text-slate-700 shadow-2xs"
                    }`}
                  >
                    {cp}
                  </span>
                ))}
              </div>

              {/* Live RapidAPI PNR Result */}
              {currentLeg.id === "train" && pnrResult && (
                <div
                  className={`mt-5 rounded-xl border p-4 text-xs ${
                    isDark ? "border-teal-400/30 bg-teal-400/10" : "border-teal-600/25 bg-teal-50/70"
                  }`}
                >
                  {pnrResult.error || pnrResult.configured === false ? (
                    <div>
                      <div className="font-semibold">PNR {TRAIN_PNR}</div>
                      <div className={`mt-1 ${mutedText}`}>{pnrResult.message || pnrResult.error}</div>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono font-bold">
                          PNR {pnrResult.pnr} · {pnrResult.trainNumber} {pnrResult.trainName} ({pnrResult.travelClass || "3A"})
                        </span>
                        <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                          {pnrResult.chartPrepared ? "Chart Prepared" : "Live Status"}
                        </span>
                      </div>
                      <div className={`flex flex-wrap gap-3 font-mono ${mutedText}`}>
                        {pnrResult.departureTime && <span>Dep: {pnrResult.departureTime}</span>}
                        {pnrResult.arrivalTime && <span>Arr: {pnrResult.arrivalTime}</span>}
                        {pnrResult.platform && <span>Platform: {pnrResult.platform}</span>}
                        {pnrResult.ticketFare && <span>Fare: ₹{pnrResult.ticketFare}</span>}
                      </div>
                      {Array.isArray(pnrResult.passengers) && pnrResult.passengers.length > 0 && (
                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {pnrResult.passengers.map((p, i) => (
                            <div key={i} className={`flex items-center justify-between rounded-lg border px-3 py-1.5 font-mono ${isDark ? "border-white/10 bg-black/30" : "border-black/10 bg-white"}`}>
                              <span>
                                P{p.Number || i + 1}: {p.CurrentStatus || p.currentStatus || p.BookingStatus || "Checked"}
                              </span>
                              {p.Prediction && (
                                <span className="text-[10px] text-amber-600 dark:text-amber-300">{p.Prediction}</span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
          )}

          {activeStep === "day1" && (
            <motion.div
              key="step-day1"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`rounded-3xl border p-5 sm:p-8 backdrop-blur-md ${cardClass}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                    Day 1 · 16 January 2027
                  </span>
                  <h2 className="mt-1 text-xl font-bold sm:text-2xl">
                    Madgaon Station to Beach Stay by Tiku
                  </h2>
                  <p className={`mt-1 text-sm ${mutedText}`}>
                    Candolim, North Goa · Road distance <strong className="font-mono text-teal-600 dark:text-teal-400">44.2 km</strong> (~45–60 min drive)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="tel:+917021051760"
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 font-mono text-xs font-semibold transition-all hover:-translate-y-0.5 ${cardClass}`}
                  >
                    <Phone className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    <span>+91 70210 51760</span>
                  </a>
                  <a
                    href="/tickets/beach-stay-tiku-receipt.jpg"
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all hover:-translate-y-0.5 ${cardClass}`}
                  >
                    <Receipt className="h-3.5 w-3.5 text-amber-500" />
                    <span>Booking Receipt #0468</span>
                  </a>
                  <a
                    href={STAY_MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Open Stay in Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Stay Booking Confirmation Card */}
              <div className={`mt-5 rounded-2xl border p-4 text-xs ${isDark ? "border-white/10 bg-[#081018]" : "border-amber-900/10 bg-amber-50/50"}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold">Booking No: 0468 · Whispering Palms Road, Vaddy, Candolim</span>
                  <span className="font-mono text-teal-600 dark:text-teal-400">16 Jan (12 PM) → 18 Jan (10:30 AM)</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 font-mono">
                  <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                    <div className={`text-[10px] ${mutedText}`}>Per Day</div>
                    <div className="font-bold">₹2,800</div>
                  </div>
                  <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                    <div className={`text-[10px] ${mutedText}`}>Total (2 Nights)</div>
                    <div className="font-bold">₹5,600</div>
                  </div>
                  <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                    <div className={`text-[10px] ${mutedText}`}>Advance Paid</div>
                    <div className="font-bold text-emerald-600 dark:text-emerald-400">₹2,000</div>
                  </div>
                  <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                    <div className={`text-[10px] ${mutedText}`}>Balance Due</div>
                    <div className="font-bold text-amber-600 dark:text-amber-300">₹3,600</div>
                  </div>
                </div>
              </div>

              {/* Scooty Rental Card: Joy Ride Goa */}
              <div className={`mt-4 rounded-2xl border p-4 text-xs ${isDark ? "border-teal-400/20 bg-[#081018]" : "border-teal-600/20 bg-teal-50/40"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-bold">
                      <Bike className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                      <span>Joy Ride Goa · 2 Scooties (1.3 km from stay)</span>
                    </div>
                    <p className={`mt-1 ${mutedText}`}>
                      Candolim Beach Road, opposite Candolim, Murrod Vaddo, Candolim, Goa 403515
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="tel:+919130952652"
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono font-semibold ${cardClass}`}
                    >
                      <Phone className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                      <span>+91 91309 52652</span>
                    </a>
                    <a
                      href={JOY_RIDE_MAPS_URL}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-semibold ${cardClass}`}
                    >
                      <Navigation className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                      <span>Maps (1.3 km)</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 font-mono">
                  <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                    <div className={`text-[10px] ${mutedText}`}>Rate (2 Scooties)</div>
                    <div className="font-bold">₹500 / day each</div>
                  </div>
                  <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                    <div className={`text-[10px] ${mutedText}`}>Rental (5 Days)</div>
                    <div className="font-bold">₹5,000</div>
                  </div>
                  <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                    <div className={`text-[10px] ${mutedText}`}>Pay at Pickup</div>
                    <div className="font-bold text-amber-600 dark:text-amber-300">₹7,000</div>
                  </div>
                  <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                    <div className={`text-[10px] ${mutedText}`}>Refund on Return</div>
                    <div className="font-bold text-emerald-600 dark:text-emerald-400">₹2,000</div>
                  </div>
                </div>
              </div>

              {/* Animated Stay Transfer Track */}
              <div className={`mt-6 rounded-2xl border p-5 ${isDark ? "border-white/10 bg-[#070E16]" : "border-amber-900/10 bg-[#FFFDF8]"}`}>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Train className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    Madgaon (MAO)
                  </span>
                  <span className="font-mono text-teal-600 dark:text-teal-400">44.2 km · ~45 min</span>
                  <span className="flex items-center gap-1.5">
                    <Home className="h-4 w-4 text-amber-500" />
                    Beach Stay by Tiku
                  </span>
                </div>
                <div className={`relative mt-3 h-2 w-full overflow-hidden rounded-full ${isDark ? "bg-white/10" : "bg-slate-200"}`}>
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-teal-500 to-amber-500"
                    initial={{ width: "0%" }}
                    animate={{ width: `${Math.round(((day1StepIdx + 1) / DAY1_STEPS.length) * 100)}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* Interactive Day 1 Stepper Cards */}
              <div className="mt-6 space-y-3">
                {DAY1_STEPS.map((st, idx) => {
                  const active = idx === day1StepIdx;
                  return (
                    <motion.div
                      key={st.id}
                      onClick={() => setDay1StepIdx(idx)}
                      whileHover={{ y: -2 }}
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 cursor-pointer transition-all ${
                        active
                          ? isDark
                            ? "border-teal-400/60 bg-teal-400/10 shadow-md"
                            : "border-teal-600/40 bg-teal-50/70 shadow-md"
                          : isDark
                          ? "border-white/10 bg-white/5"
                          : "border-black/10 bg-white"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${active ? "bg-teal-600 text-white" : isDark ? "bg-white/10 text-slate-300" : "bg-amber-100 text-amber-900"}`}>
                          {idx + 1}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-teal-600 dark:text-teal-400">{st.time}</span>
                            <span className="text-sm font-bold">{st.title}</span>
                          </div>
                          <p className={`mt-1 text-xs ${mutedText}`}>{st.subtitle}</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                        {st.badge}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              <div className={`mt-5 rounded-xl border p-3.5 text-xs ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-amber-50/40"}`}>
                <span className="font-semibold">Day 1 Estimated Budget (4 Adults):</span>{" "}
                <span className={mutedText}>₹5,800–8,600 sightseeing &amp; food + ₹4,000–7,000 nightlife &amp; taxi</span>
              </div>
            </motion.div>
          )}

          {["day2", "day3", "day4", "day5"].includes(activeStep) && OTHER_DAYS[activeStep] && (
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`rounded-3xl border p-5 sm:p-8 backdrop-blur-md ${cardClass}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                    {OTHER_DAYS[activeStep].label}
                  </span>
                  <h2 className="mt-1 text-xl font-bold sm:text-2xl">{OTHER_DAYS[activeStep].title}</h2>
                  <p className={`mt-1 text-sm ${mutedText}`}>{OTHER_DAYS[activeStep].subtitle}</p>
                </div>
                <span className="rounded-xl bg-amber-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-amber-700 dark:text-amber-300">
                  {OTHER_DAYS[activeStep].budget}
                </span>
              </div>

              {/* Beach Front Goa (18–21 Jan) Stay Card */}
              {OTHER_DAYS[activeStep].showStay2Card && (
                <div className={`mt-5 rounded-2xl border p-4 text-xs ${isDark ? "border-teal-400/25 bg-[#081018]" : "border-teal-600/25 bg-teal-50/50"}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 font-bold text-sm">
                        <Home className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                        <span>Beach Front Goa · 1 BHK Apartment, Candolim</span>
                      </div>
                      <p className={`mt-1 ${mutedText}`}>
                        Host: Sukhjeet Kaur · Check-in 18 Jan (2:00 PM) → Check-out 21 Jan (10:00 AM) · 4 Adults
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a href="tel:+918200967532" className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 font-mono font-semibold ${cardClass}`}>
                        <Phone className="h-3 w-3 text-teal-600 dark:text-teal-400" /> +91 82009 67532
                      </a>
                      <a href="tel:+919370960326" className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 font-mono font-semibold ${cardClass}`}>
                        <Phone className="h-3 w-3 text-teal-600 dark:text-teal-400" /> +91 93709 60326
                      </a>
                      <a href={STAY2_MAPS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3 py-1.5 font-semibold text-white">
                        <Navigation className="h-3 w-3" /> Maps <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 font-mono">
                    <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                      <div className={`text-[10px] ${mutedText}`}>Tariff / Night</div>
                      <div className="font-bold">₹3,333</div>
                    </div>
                    <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                      <div className={`text-[10px] ${mutedText}`}>Total Tariff</div>
                      <div className="font-bold">₹10,000</div>
                    </div>
                    <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                      <div className={`text-[10px] ${mutedText}`}>Advance Paid</div>
                      <div className="font-bold text-emerald-600 dark:text-emerald-400">₹5,000</div>
                    </div>
                    <div className={`rounded-lg border px-3 py-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white"}`}>
                      <div className={`text-[10px] ${mutedText}`}>Balance at Check-in</div>
                      <div className="font-bold text-amber-600 dark:text-amber-300">₹5,000</div>
                    </div>
                  </div>

                  <div className={`mt-3 text-[11px] leading-relaxed ${mutedText}`}>
                    <strong>Key Rules:</strong> Physical copy/printout of Gov ID mandatory for all 4 guests · Pool 8 AM–6 PM · No loud music after 10 PM · Delivery pickup at main gate 10 PM–8 AM · Kitchen available (no breakfast).
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-3">
                {OTHER_DAYS[activeStep].steps.map((st, idx) => (
                  <motion.div
                    key={st.title}
                    whileHover={{ y: -2 }}
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 transition-all ${
                      isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white shadow-xs"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${isDark ? "bg-white/10 text-slate-200" : "bg-teal-50 text-teal-800"}`}>
                        {idx + 1}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-teal-600 dark:text-teal-400">{st.time}</span>
                          <span className="text-sm font-bold">{st.title}</span>
                        </div>
                        <p className={`mt-1 text-xs ${mutedText}`}>{st.subtitle}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      {st.badge}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeStep === "return" && (
            <motion.div
              key="step-return"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`rounded-3xl border p-5 sm:p-7 backdrop-blur-md ${cardClass}`}
            >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Return · 21–22 January 2027
              </span>
              <h2 className="mt-1 text-lg font-bold sm:text-xl">
                Madgaon (MAO) to Ahmedabad (ADI) · Train 16338
              </h2>
              <p className={`mt-1 text-xs sm:text-sm ${mutedText}`}>
                ERS–OKHA Express (Sleeper · 1208 km · ₹2,337.70) · Depart Madgaon 11:30 AM (21 Jan) → Arrive Ahmedabad 06:40 AM (22 Jan) · 19h 10m
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(RETURN_PNR).catch(() => {});
                  setCopiedReturnPnr(true);
                  setTimeout(() => setCopiedReturnPnr(false), 1800);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold cursor-pointer transition-all hover:-translate-y-0.5 ${cardClass}`}
              >
                <Ticket className="h-3.5 w-3.5 text-amber-500" />
                <span>PNR: {RETURN_PNR}</span>
                {copiedReturnPnr ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3 opacity-60" />}
              </button>
              <a
                href="/tickets/4661866350.pdf"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all hover:-translate-y-0.5 ${cardClass}`}
              >
                <FileText className="h-3.5 w-3.5 text-amber-500" />
                <span>Return Ticket PDF</span>
              </a>
              <button
                onClick={() => checkLivePnr(RETURN_PNR, true)}
                disabled={returnPnrLoading}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
              >
                {returnPnrLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
                <span>{returnPnrLoading ? "Checking..." : "Check Return PNR"}</span>
              </button>
            </div>
          </div>

          {returnPnrResult && (
            <div
              className={`mt-4 rounded-2xl border p-4 text-xs ${
                isDark ? "border-amber-400/30 bg-[#081018]" : "border-amber-600/25 bg-amber-50/40"
              }`}
            >
              {returnPnrResult.error || returnPnrResult.configured === false ? (
                <div>
                  <div className="font-semibold">PNR {RETURN_PNR}</div>
                  <div className={`mt-1 ${mutedText}`}>{returnPnrResult.message || returnPnrResult.error}</div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono font-bold">
                      PNR {returnPnrResult.pnr} · {returnPnrResult.trainNumber} {returnPnrResult.trainName} ({returnPnrResult.travelClass || "SL"})
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                      {returnPnrResult.chartPrepared ? "Chart Prepared" : "Live Status"}
                    </span>
                  </div>
                  <div className={`flex flex-wrap gap-3 font-mono ${mutedText}`}>
                    {returnPnrResult.departureTime && <span>Dep: {returnPnrResult.departureTime}</span>}
                    {returnPnrResult.arrivalTime && <span>Arr: {returnPnrResult.arrivalTime}</span>}
                    {returnPnrResult.platform && <span>Platform: {returnPnrResult.platform}</span>}
                    {returnPnrResult.ticketFare && <span>Fare: ₹{returnPnrResult.ticketFare}</span>}
                  </div>
                  {Array.isArray(returnPnrResult.passengers) && returnPnrResult.passengers.length > 0 && (
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {returnPnrResult.passengers.map((p, i) => (
                        <div key={i} className={`flex items-center justify-between rounded-lg border px-3 py-1.5 font-mono ${isDark ? "border-white/10 bg-black/30" : "border-black/10 bg-white"}`}>
                          <span>
                            P{p.Number || i + 1}: {p.CurrentStatus || p.currentStatus || p.BookingStatus || "Checked"}
                          </span>
                          {p.Prediction && (
                            <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-300">{p.Prediction}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* NEXT STEP PLACEHOLDER FOR DAY 1 ONWARD */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 ${cardClass}`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold">16 January · Arriving Madgaon ~9:00 AM</div>
              <div className={`text-xs ${mutedText}`}>
                Ready for Day 1 Goa plan whenever you share the next steps
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* FOOTER */}
      <footer className={`mt-10 border-t ${isDark ? "border-white/10" : "border-amber-900/10"}`}>
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 text-xs sm:px-6">
          <span className={mutedText}>Developed by J-Connect Solution</span>
        </div>
      </footer>
    </div>
  );
}
