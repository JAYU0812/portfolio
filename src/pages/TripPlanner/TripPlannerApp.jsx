import { useEffect, useState, useCallback, useRef } from "react";
import {
  Compass,
  Users,
  ArrowRight,
  ArrowLeft,
  Sun,
  Moon,
  MapPin,
  Calendar,
  KeyRound,
  Search,
  CheckCircle2,
  Train,
  Plane,
  Car,
  Clock,
  Fuel,
  AlertCircle,
  Loader2,
  Navigation,
  Ticket,
  Circle,
  Phone,
  ShieldAlert,
  Wallet,
  ExternalLink,
  Share2,
  Check,
  Bell,
  LogIn,
  Edit3,
  X,
  Plus,
  Trash2,
} from "lucide-react";
import { TRIP_API_BASE, pingTripBackend } from "./api";

function RoutePolylinePreview({ coords, isDark }) {
  if (!coords || coords.length < 2) {
    return (
      <div
        className={`flex h-28 items-center justify-center rounded-xl border text-xs ${
          isDark ? "border-white/10 bg-[#0A0A0B] text-neutral-500" : "border-black/10 bg-neutral-50 text-neutral-500"
        }`}
      >
        Route geometry unavailable
      </div>
    );
  }
  const lats = coords.map((c) => c[0]);
  const lons = coords.map((c) => c[1]);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLon = Math.min(...lons);
  const maxLon = Math.max(...lons);
  const spanLat = maxLat - minLat || 1;
  const spanLon = maxLon - minLon || 1;
  const points = coords
    .map(([lat, lon]) => {
      const x = 16 + ((lon - minLon) / spanLon) * 268;
      const y = 124 - ((lat - minLat) / spanLat) * 104;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  const first = points.split(" ")[0]?.split(",") || ["16", "20"];
  const last = points.split(" ").slice(-1)[0]?.split(",") || ["284", "124"];
  const strokeColor = isDark ? "#2dd4bf" : "#0f766e";

  return (
    <div className={`rounded-xl border p-4 ${isDark ? "border-white/10 bg-[#0A0A0B]" : "border-black/10 bg-neutral-50"}`}>
      <div className={`mb-2 flex items-center justify-between text-xs ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
        <span>Driving corridor</span>
        <span className="font-mono tabular-nums">Origin to Goa</span>
      </div>
      <svg viewBox="0 0 300 140" className="h-28 w-full">
        <polyline fill="none" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={points} />
        <circle cx={first[0]} cy={first[1]} r="4" fill={isDark ? "#f5f5f5" : "#111111"} />
        <circle cx={last[0]} cy={last[1]} r="4" fill={strokeColor} />
      </svg>
    </div>
  );
}

export default function TripPlannerApp() {
  // Light theme (pure white) by default, toggleable to Dark (pure black)
  const [theme, setTheme] = useState("light");
  const isDark = theme === "dark";

  // Stages: landing -> step1 (date + destination) -> step2 (from + to) -> step3 (travel mode) -> save -> itinerary
  const [stage, setStage] = useState("landing");
  const [backendStatus, setBackendStatus] = useState("waking");
  const [weather, setWeather] = useState(null);

  // Auth & Trip Session
  const [userRole, setUserRole] = useState("planner");
  const [loginToken, setLoginToken] = useState("");
  const [tripCode, setTripCode] = useState("");
  const [plannerTrips, setPlannerTrips] = useState([]);
  const [createdCredentials, setCreatedCredentials] = useState(null);

  // Step 1: Departure Date & Destination (NOT ticked by default)
  const [departureDate, setDepartureDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  });
  const [adults, setAdults] = useState(4);
  const [daysCount, setDaysCount] = useState(5);
  const [destQuery, setDestQuery] = useState("");
  const [destinations, setDestinations] = useState([]);
  const [selectedDestId, setSelectedDestId] = useState(""); // Empty by default

  // Step 2: From City & To Destination (neither pre-ticked)
  const [cityQuery, setCityQuery] = useState("");
  const [cityResults, setCityResults] = useState([]);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null); // Must be selected
  const [confirmedToDest, setConfirmedToDest] = useState(false); // Must be ticked by user

  // Join & Planner Login state
  const [landingMode, setLandingMode] = useState("default");
  const [joinCodeInput, setJoinCodeInput] = useState("");
  const [joinName, setJoinName] = useState("");
  const [joinMobile, setJoinMobile] = useState("");
  const [joinError, setJoinError] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Save Trip (Planner Email + Mobile)
  const [plannerEmail, setPlannerEmail] = useState("");
  const [plannerMobile, setPlannerMobile] = useState("");
  const [customJoinCode, setCustomJoinCode] = useState("");
  const [savingTrip, setSavingTrip] = useState(false);
  const [saveError, setSaveError] = useState("");

  // Step 3: Travel Engine state
  const [mode, setMode] = useState("train");
  const [trainNo, setTrainNo] = useState("16335");
  const [pnrInput, setPnrInput] = useState("");
  const [trainData, setTrainData] = useState(null);
  const [trainLoading, setTrainLoading] = useState(false);

  const [flightPnr, setFlightPnr] = useState("");
  const [flightNoInput, setFlightNoInput] = useState("");
  const [flightData, setFlightData] = useState(null);
  const [flightLoading, setFlightLoading] = useState(false);

  const [fuel, setFuel] = useState("petrol");
  const [mileage, setMileage] = useState("");
  const [carData, setCarData] = useState(null);
  const [carLoading, setCarLoading] = useState(false);

  // Dynamic Itinerary & Contacts from Backend
  const [dynamicPlan, setDynamicPlan] = useState(null);
  const [planLoading, setPlanLoading] = useState(false);
  const [activeDay, setActiveDay] = useState(1);
  const [completedItems, setCompletedItems] = useState({});
  const [contactFilter, setContactFilter] = useState("All");
  const [copiedCode, setCopiedCode] = useState(false);
  const [editingCode, setEditingCode] = useState(false);
  const [newCodeInput, setNewCodeInput] = useState("");
  const [codeUpdateMsg, setCodeUpdateMsg] = useState("");

  const [notifications, setNotifications] = useState([]);
  const [dbPlanItems, setDbPlanItems] = useState([]);
  const [showAddPlace, setShowAddPlace] = useState(false);
  const [newPlaceTitle, setNewPlaceTitle] = useState("");
  const [newPlaceTime, setNewPlaceTime] = useState("10:30 AM");
  const [newPlaceDesc, setNewPlaceDesc] = useState("");
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [notifPermission, setNotifPermission] = useState(() =>
    typeof Notification !== "undefined" ? Notification.permission : "default"
  );
  const [dismissedPermPrompt, setDismissedPermPrompt] = useState(false);
  const [customUpdateMsg, setCustomUpdateMsg] = useState("");
  const lastNotifIdRef = useRef(null);

  // Theme tokens: Crisp off-white canvas + pure white cards with elevation/hover (Light) and Pure black (Dark)
  const pageClass = isDark ? "bg-black text-neutral-100" : "bg-[#F4F5F7] text-neutral-900";
  const cardClass = isDark
    ? "border-white/12 bg-[#0F1012] transition-all duration-200 hover:border-white/25"
    : "border-black/10 bg-white shadow-sm transition-all duration-200 hover:shadow-md hover:border-black/20";
  const interactiveCardClass = `${cardClass} hover:-translate-y-0.5 active:scale-[0.99]`;
  const subtleSurfaceClass = isDark
    ? "border-white/10 bg-[#17181C] transition-colors duration-150"
    : "border-black/8 bg-[#F8F9FA] transition-colors duration-150";
  // 16px (text-base) on mobile prevents iOS Safari auto-zoom on input focus
  const inputClass = isDark
    ? "min-w-0 w-full max-w-full border-white/15 bg-black text-base sm:text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-teal-400 transition-colors"
    : "min-w-0 w-full max-w-full border-black/15 bg-white text-base sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-teal-700 transition-colors";
  const mutedText = isDark ? "text-neutral-400" : "text-neutral-600";
  const primaryBtn = isDark
    ? "bg-neutral-100 text-black hover:bg-white transition-all duration-150 active:scale-[0.98]"
    : "bg-neutral-900 text-white hover:bg-black hover:shadow-sm transition-all duration-150 active:scale-[0.98]";
  const disabledBtn = isDark ? "bg-neutral-800 text-neutral-500 cursor-not-allowed" : "bg-neutral-200 text-neutral-400 cursor-not-allowed";
  const accentText = isDark ? "text-teal-400" : "text-teal-700";
  const accentBorder = isDark ? "border-teal-400/50 bg-teal-400/10" : "border-teal-700/40 bg-teal-50";

  // Request browser notification permission immediately on entering the site
  useEffect(() => {
    if (typeof Notification === "undefined") return;
    if (Notification.permission === "default") {
      try {
        Notification.requestPermission()
          .then((perm) => setNotifPermission(perm))
          .catch(() => {});
      } catch {
        // Safari may require a user tap; fallback banner handles it
      }
    }
  }, []);

  // Direct login via ?token= link
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    if (!urlToken) return;
    fetch(`${TRIP_API_BASE}/api/trips/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: urlToken }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.success && data.trip) {
          setUserRole("planner");
          setLoginToken(data.loginToken);
          setPlannerEmail(data.plannerEmail || "");
          setPlannerMobile(data.plannerMobile || "");
          setPlannerTrips(data.trips || [data.trip]);
          setTripCode(data.trip.joinCode);
          setDepartureDate(data.trip.departureDate);
          setSelectedDestId("goa");
          setConfirmedToDest(true);
          setSelectedCity({ id: "origin", name: data.trip.fromCity || "Ahmedabad", state: "", country: "India", lat: 23.0225, lon: 72.5714 });
          setCityQuery(data.trip.fromCity || "Ahmedabad");
          setMode(data.trip.travelMode || "train");
          setStage("itinerary");
        }
      })
      .catch(() => {});
  }, []);

  // Keep Render backend awake
  useEffect(() => {
    let active = true;
    const check = async () => {
      const res = await pingTripBackend();
      if (active) setBackendStatus(res ? "online" : "offline");
    };
    check();
    const interval = setInterval(check, 270000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    fetch(`${TRIP_API_BASE}/api/weather`)
      .then((r) => r.json())
      .then((d) => {
        if (typeof d.currentTemp === "number") setWeather(d);
      })
      .catch(() => {});
  }, []);

  // Fetch destinations from backend (Goa only)
  useEffect(() => {
    fetch(`${TRIP_API_BASE}/api/destination?q=${encodeURIComponent(destQuery)}`)
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.availableDestinations)) setDestinations(d.availableDestinations);
      })
      .catch(() => {
        setDestinations([{ id: "goa", name: "Goa", state: "Goa", country: "India", available: true }]);
      });
  }, [destQuery]);

  // Live city search (backend -> direct Open-Meteo -> local curated fallback)
  useEffect(() => {
    const LOCAL_CITIES = [
      { id: "adi", name: "Ahmedabad", state: "Gujarat", country: "India", lat: 23.0225, lon: 72.5714 },
      { id: "bom", name: "Mumbai", state: "Maharashtra", country: "India", lat: 19.076, lon: 72.8777 },
      { id: "pnq", name: "Pune", state: "Maharashtra", country: "India", lat: 18.5204, lon: 73.8567 },
      { id: "st", name: "Surat", state: "Gujarat", country: "India", lat: 21.1702, lon: 72.8311 },
      { id: "brc", name: "Vadodara", state: "Gujarat", country: "India", lat: 22.3072, lon: 73.1812 },
      { id: "del", name: "New Delhi", state: "Delhi", country: "India", lat: 28.6139, lon: 77.209 },
      { id: "blr", name: "Bengaluru", state: "Karnataka", country: "India", lat: 12.9716, lon: 77.5946 },
      { id: "hyd", name: "Hyderabad", state: "Telangana", country: "India", lat: 17.385, lon: 78.4867 },
      { id: "goa-pan", name: "Panaji", state: "Goa", country: "India", lat: 15.4909, lon: 73.8278 },
      { id: "goa-mao", name: "Margao (Madgaon)", state: "Goa", country: "India", lat: 15.2832, lon: 73.9862 },
    ];

    const timer = setTimeout(async () => {
      const q = cityQuery.trim();
      try {
        const r = await fetch(`${TRIP_API_BASE}/api/cities?q=${encodeURIComponent(q)}`, {
          signal: AbortSignal.timeout(2500),
        });
        if (r.ok) {
          const d = await r.json();
          if (Array.isArray(d.cities) && d.cities.length > 0) {
            setCityResults(d.cities);
            return;
          }
        }
      } catch {
        // try direct Open-Meteo if backend is offline
      }

      if (q.length >= 2) {
        try {
          const om = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=en&format=json`,
            { signal: AbortSignal.timeout(3000) }
          );
          if (om.ok) {
            const omData = await om.json();
            if (Array.isArray(omData.results) && omData.results.length > 0) {
              setCityResults(
                omData.results.map((item) => ({
                  id: String(item.id),
                  name: item.name,
                  state: item.admin1 || "",
                  country: item.country || "India",
                  lat: item.latitude,
                  lon: item.longitude,
                }))
              );
              return;
            }
          }
        } catch {
          // fall through to local filter
        }
      }

      const filtered = q
        ? LOCAL_CITIES.filter(
            (c) =>
              c.name.toLowerCase().includes(q.toLowerCase()) ||
              c.state.toLowerCase().includes(q.toLowerCase())
          )
        : LOCAL_CITIES.slice(0, 6);
      setCityResults(filtered);
    }, 200);
    return () => clearTimeout(timer);
  }, [cityQuery]);

  const fetchTrain = useCallback(
    async (customTrain, customPnr) => {
      if (!selectedCity) return;
      setTrainLoading(true);
      try {
        const params = new URLSearchParams({
          from: selectedCity.name,
          date: departureDate,
          trainNo: customTrain ?? trainNo,
          pnr: customPnr ?? pnrInput,
        });
        const r = await fetch(`${TRIP_API_BASE}/api/travel/train?${params.toString()}`);
        setTrainData(await r.json());
      } catch {
        // fallback
      } finally {
        setTrainLoading(false);
      }
    },
    [selectedCity, departureDate, trainNo, pnrInput]
  );

  const fetchFlight = useCallback(
    async (customPnr, customFlightNo) => {
      if (!selectedCity) return;
      setFlightLoading(true);
      try {
        const params = new URLSearchParams({
          from: selectedCity.name,
          lat: String(selectedCity.lat),
          lon: String(selectedCity.lon),
          date: departureDate,
          pnr: customPnr ?? flightPnr,
          flightNo: customFlightNo ?? flightNoInput,
        });
        const r = await fetch(`${TRIP_API_BASE}/api/travel/flight?${params.toString()}`);
        setFlightData(await r.json());
      } catch {
        // fallback
      } finally {
        setFlightLoading(false);
      }
    },
    [selectedCity, departureDate, flightPnr, flightNoInput]
  );

  const fetchCar = useCallback(
    async (fuelType, customMileage) => {
      if (!selectedCity) return;
      setCarLoading(true);
      try {
        const params = new URLSearchParams({
          from: selectedCity.name,
          lat: String(selectedCity.lat),
          lon: String(selectedCity.lon),
          date: departureDate,
          fuel: fuelType,
          mileage: customMileage ?? mileage,
        });
        const r = await fetch(`${TRIP_API_BASE}/api/travel/car?${params.toString()}`);
        setCarData(await r.json());
      } catch {
        // fallback
      } finally {
        setCarLoading(false);
      }
    },
    [selectedCity, departureDate, mileage]
  );

  useEffect(() => {
    if (stage !== "step3" || !selectedCity) return;
    if (mode === "train") fetchTrain();
    if (mode === "flight") fetchFlight();
    if (mode === "car") fetchCar(fuel);
  }, [stage, mode, selectedCity, departureDate, fuel, fetchTrain, fetchFlight, fetchCar]);

  // Compute dynamic arrival summary
  let arrivalHeadline = "Calculating arrival";
  let arrivalSubline = "";
  let arrivalTimeShort = "08:50 AM";
  let arrivalOffset = mode === "train" ? 1 : 0;

  if (mode === "train" && trainData) {
    arrivalHeadline = `${trainData.selectedTrain.arrivalTime} · ${trainData.arrivalDateFormatted}`;
    arrivalSubline = `Madgaon (MAO) · ${trainData.selectedTrain.trainNumber} (${trainData.selectedTrain.duration})`;
    arrivalTimeShort = trainData.selectedTrain.arrivalTime;
    arrivalOffset = trainData.selectedTrain.arrivalDayOffset ?? 1;
  } else if (mode === "flight" && flightData) {
    const first = flightData.recommendedFlights?.[0];
    arrivalHeadline = `${first?.arrivalTime || "11:05 AM"} · ${flightData.arrivalDateFormatted}`;
    arrivalSubline = `${first?.airportTo || "Goa Airport"} · ${flightData.durationLabel}`;
    arrivalTimeShort = first?.arrivalTime || "11:05 AM";
    arrivalOffset = 0;
  } else if (mode === "car" && carData) {
    arrivalHeadline = carData.arrivalFormatted;
    arrivalSubline = `${carData.distanceKm} km · ${carData.durationHours} hrs · ₹${carData.totalOneWayCostInr.toLocaleString("en-IN")}`;
    arrivalTimeShort = carData.arrivalFormatted;
    arrivalOffset = carData.durationHours > 16 ? 1 : 0;
  }

  // Fetch dynamic itinerary from backend when entering itinerary stage
  const fetchDynamicPlan = useCallback(async () => {
    setPlanLoading(true);
    try {
      const params = new URLSearchParams({
        destinationId: selectedDestId || "goa",
        departureDate,
        fromCity: selectedCity?.name || "Origin",
        travelMode: mode,
        arrivalTime: arrivalTimeShort,
        arrivalOffset: String(arrivalOffset),
        adults: String(adults),
        days: String(daysCount),
      });
      const r = await fetch(`${TRIP_API_BASE}/api/itinerary/suggest?${params.toString()}`);
      if (r.ok) {
        setDynamicPlan(await r.json());
      }
    } finally {
      setPlanLoading(false);
    }
  }, [selectedDestId, departureDate, selectedCity, mode, arrivalTimeShort, arrivalOffset, adults, daysCount]);

  const fetchTripState = useCallback(async () => {
    if (stage !== "itinerary" || !tripCode) return;
    try {
      const res = await fetch(`${TRIP_API_BASE}/api/trips/${encodeURIComponent(tripCode)}/state`);
      if (!res.ok) return;
      const data = await res.json();
      if (data.completedItems) setCompletedItems(data.completedItems);
      if (Array.isArray(data.planItems)) setDbPlanItems(data.planItems);
      if (Array.isArray(data.notifications)) {
        setNotifications(data.notifications);
        const newest = data.notifications[0];
        if (newest && lastNotifIdRef.current && newest.id !== lastNotifIdRef.current) {
          if (typeof Notification !== "undefined" && Notification.permission === "granted") {
            new Notification(newest.title, { body: newest.message });
          }
        }
        if (newest) lastNotifIdRef.current = newest.id;
      }
    } catch {
      // ignore
    }
  }, [stage, tripCode]);

  useEffect(() => {
    if (stage !== "itinerary") return;
    fetchDynamicPlan();
    fetchTripState();
    const interval = setInterval(fetchTripState, 10000);
    return () => clearInterval(interval);
  }, [stage, fetchDynamicPlan, fetchTripState]);

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    setSaveError("");
    setSavingTrip(true);
    try {
      const res = await fetch(`${TRIP_API_BASE}/api/trips/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: "Goa",
          departureDate,
          fromCity: selectedCity?.name || "Origin",
          travelMode: mode,
          arrivalDisplay: arrivalHeadline,
          arrivalTime: arrivalTimeShort,
          arrivalOffset,
          daysCount,
          adults,
          email: plannerEmail,
          mobile: plannerMobile,
          customCode: customJoinCode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSaveError(data.error || "Could not save trip");
      } else {
        setUserRole("planner");
        setLoginToken(data.loginToken);
        setTripCode(data.joinCode);
        setPlannerTrips((prev) => [data.trip, ...prev.filter((t) => t.joinCode !== data.joinCode)]);
        setCreatedCredentials(data);
        setStage("itinerary");
      }
    } catch {
      setSaveError("Backend unreachable");
    } finally {
      setSavingTrip(false);
    }
  };

  const handlePlannerLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch(`${TRIP_API_BASE}/api/trips/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Invalid credentials");
      } else {
        setUserRole("planner");
        setLoginToken(data.loginToken);
        setPlannerEmail(data.plannerEmail || loginEmail);
        setPlannerMobile(data.plannerMobile || "");
        setPlannerTrips(data.trips || [data.trip]);
        setStage("myplans");
      }
    } catch {
      setLoginError("Could not reach backend");
    }
  };

  const handleJoinSubmit = async (e) => {
    e.preventDefault();
    const cleaned = joinCodeInput.replace(/\D/g, "");
    if (cleaned.length !== 6) {
      setJoinError("Enter a 6-digit numeric trip code");
      return;
    }
    setJoinError("");
    try {
      const r = await fetch(`${TRIP_API_BASE}/api/trips/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: cleaned, name: joinName || "Traveler", mobile: joinMobile }),
      });
      const data = await r.json();
      if (!r.ok) {
        setJoinError(data.error || "Trip not found");
        return;
      }
      setUserRole("joinee");
      setTripCode(data.trip.joinCode);
      setDepartureDate(data.trip.departureDate);
      setSelectedDestId("goa");
      setConfirmedToDest(true);
      setSelectedCity({ id: "origin", name: data.trip.fromCity || "Origin", state: "", country: "India", lat: 23.0225, lon: 72.5714 });
      setMode(data.trip.travelMode || "train");
      setStage("itinerary");
    } catch {
      setJoinError("Could not reach backend");
    }
  };

  const handleUpdateCode = async (e) => {
    e.preventDefault();
    setCodeUpdateMsg("");
    try {
      const res = await fetch(`${TRIP_API_BASE}/api/trips/${encodeURIComponent(tripCode)}/code`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newCode: newCodeInput, loginToken }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCodeUpdateMsg(data.error || "Update failed");
      } else {
        setTripCode(data.joinCode);
        setEditingCode(false);
        setNewCodeInput("");
        fetchTripState();
      }
    } catch {
      setCodeUpdateMsg("Network error");
    }
  };

  const requestNotificationPermission = async () => {
    if (typeof Notification === "undefined") {
      setDismissedPermPrompt(true);
      return;
    }
    const perm = await Notification.requestPermission();
    setNotifPermission(perm);
    setDismissedPermPrompt(true);
  };

  const toggleItineraryItem = async (key) => {
    const nextVal = !completedItems[key];
    setCompletedItems((prev) => ({ ...prev, [key]: nextVal }));
    if (tripCode) {
      await fetch(`${TRIP_API_BASE}/api/trips/${encodeURIComponent(tripCode)}/checklist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemKey: key,
          completed: nextVal,
          actor: userRole === "planner" ? "Planner" : joinName || "Member",
        }),
      }).catch(() => {});
      fetchTripState();
    }
  };

  const sendBroadcastUpdate = async (e) => {
    e.preventDefault();
    if (!customUpdateMsg.trim() || !tripCode) return;
    await fetch(`${TRIP_API_BASE}/api/trips/${encodeURIComponent(tripCode)}/notify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Planner update", message: customUpdateMsg.trim(), actor: "Planner" }),
    }).catch(() => {});
    setCustomUpdateMsg("");
    fetchTripState();
  };

  const openSavedTrip = (t) => {
    setUserRole("planner");
    if (t.loginToken) setLoginToken(t.loginToken);
    setTripCode(t.joinCode);
    setDepartureDate(t.departureDate);
    setSelectedDestId("goa");
    setConfirmedToDest(true);
    setSelectedCity({ id: "origin", name: t.fromCity || "Origin", state: "", country: "India", lat: 23.0225, lon: 72.5714 });
    setCityQuery(t.fromCity || "Origin");
    setMode(t.travelMode || "train");
    setDbPlanItems([]);
    setStage("itinerary");
  };

  const handleAddPlace = async (e, preset = null) => {
    if (e) e.preventDefault();
    const title = preset ? preset.title : newPlaceTitle;
    const description = preset ? preset.description : newPlaceDesc;
    const timeSlot = preset ? "11:30 AM" : newPlaceTime;
    const perPersonCostInr = preset ? preset.perPersonCostInr : 0;
    if (!title.trim() || !tripCode) return;

    await fetch(`${TRIP_API_BASE}/api/trips/${encodeURIComponent(tripCode)}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        dayNumber: activeDay,
        dateLabel: dayPlan?.dateLabel || `Day ${activeDay}`,
        timeSlot,
        title,
        description,
        category: preset?.category || "custom",
        perPersonCostInr,
      }),
    }).catch(() => {});
    setNewPlaceTitle("");
    setNewPlaceDesc("");
    setShowAddPlace(false);
    fetchTripState();
  };

  const handleDeletePlace = async (itemId) => {
    if (!tripCode || !itemId) return;
    await fetch(`${TRIP_API_BASE}/api/trips/${encodeURIComponent(tripCode)}/items/${itemId}`, {
      method: "DELETE",
    }).catch(() => {});
    fetchTripState();
  };

  const days = dynamicPlan?.days || [];
  const dayPlan = days.find((d) => d.day === activeDay) || days[0];
  const dbItemsForDay = dbPlanItems.filter((i) => Number(i.day_number) === activeDay);
  const activeDayItems =
    dbItemsForDay.length > 0
      ? dbItemsForDay.map((i) => ({
          id: i.id,
          time: i.time_slot,
          title: i.title,
          description: i.description,
          category: i.category,
          bookingType: i.booking_type,
        }))
      : dayPlan?.items || [];
  const contacts = dynamicPlan?.contacts || [];
  const filteredContacts = contactFilter === "All" ? contacts : contacts.filter((c) => c.category === contactFilter);

  return (
    <div className={`min-h-screen w-full overflow-x-hidden flex flex-col justify-between transition-colors duration-200 ${pageClass}`}>
      {/* HEADER WITH PROMINENT LIGHT / DARK TOGGLE */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${isDark ? "border-white/10 bg-black/95" : "border-black/10 bg-white/95"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <button onClick={() => setStage("landing")} className="flex items-center gap-2 text-left cursor-pointer min-h-[36px]">
            <Compass className={`h-4 w-4 stroke-[1.75] ${accentText}`} />
            <span className="text-sm font-semibold tracking-tight">WanderGrid</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3 text-xs">
            {weather && (
              <span className={`hidden md:inline font-mono tabular-nums ${mutedText}`}>
                Goa {Math.round(weather.currentTemp)}°C
              </span>
            )}
            <span className={`hidden sm:inline-flex items-center gap-1.5 ${mutedText}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${backendStatus === "online" ? "bg-emerald-500" : backendStatus === "waking" ? "bg-amber-500" : "bg-neutral-400"}`} />
              {backendStatus === "online" ? "Online" : backendStatus === "waking" ? "Connecting" : "Offline"}
            </span>

            {loginToken && (
              <button
                onClick={() => setStage("myplans")}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${subtleSurfaceClass}`}
              >
                <span>My plans</span>
              </button>
            )}

            {stage === "itinerary" && (
              <button
                onClick={() => setShowNotifPanel(!showNotifPanel)}
                className={`relative inline-flex items-center justify-center rounded-lg border p-2 cursor-pointer ${subtleSurfaceClass}`}
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4 stroke-[1.5]" />
                {notifications.length > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-teal-600 text-[10px] font-medium text-white">
                    {notifications.length > 9 ? "9+" : notifications.length}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label="Toggle light and dark theme"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${subtleSurfaceClass}`}
            >
              {isDark ? <Sun className="h-3.5 w-3.5 stroke-[1.5]" /> : <Moon className="h-3.5 w-3.5 stroke-[1.5]" />}
              <span>{isDark ? "Light" : "Dark"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* NOTIFICATION PERMISSION BANNER (fallback if browser requires user tap) */}
      {notifPermission === "default" && !dismissedPermPrompt && (
        <div className="mx-auto mt-3 w-full max-w-6xl px-4 sm:px-6">
          <div className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 text-xs ${accentBorder}`}>
            <div className="flex items-center gap-2.5 min-w-0">
              <Bell className={`h-4 w-4 shrink-0 stroke-[1.5] ${accentText}`} />
              <span>Allow trip notifications to get live updates when plans change</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={requestNotificationPermission} className={`rounded-lg px-3.5 py-2 text-xs font-medium cursor-pointer ${primaryBtn}`}>Allow</button>
              <button onClick={() => setDismissedPermPrompt(true)} className={`rounded-lg border px-3 py-2 text-xs cursor-pointer ${subtleSurfaceClass}`}>Later</button>
            </div>
          </div>
        </div>
      )}

      {/* NOTIFICATION DRAWER */}
      {showNotifPanel && stage === "itinerary" && (
        <div className="mx-auto mt-3 w-full max-w-6xl px-4 sm:px-6">
          <div className={`rounded-2xl border p-4 ${cardClass}`}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Trip notifications</span>
              <button onClick={() => setShowNotifPanel(false)} className="p-1 cursor-pointer"><X className="h-4 w-4 stroke-[1.5]" /></button>
            </div>
            {userRole === "planner" && (
              <form onSubmit={sendBroadcastUpdate} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={customUpdateMsg}
                  onChange={(e) => setCustomUpdateMsg(e.target.value)}
                  placeholder="Send update to group"
                  className={`flex-1 rounded-lg border px-3 py-2 text-xs focus:outline-none ${inputClass}`}
                />
                <button type="submit" className={`rounded-lg px-3 py-2 text-xs font-medium cursor-pointer ${primaryBtn}`}>Notify</button>
              </form>
            )}
            <div className="mt-3 max-h-48 space-y-2 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className={`text-xs ${mutedText}`}>No updates yet</p>
              ) : (
                notifications.map((n) => (
                  <div key={n.id} className={`rounded-lg border p-2.5 text-xs ${subtleSurfaceClass}`}>
                    <div className="font-medium">{n.title}</div>
                    <div className={mutedText}>{n.message}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 1: LANDING */}
      {stage === "landing" && (
        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              Plan your trip from departure to return
            </h1>
            <p className={`mt-3 text-sm sm:text-base leading-relaxed ${mutedText}`}>
              Select your dates, origin city, and travel mode, then share a 6-digit code with your group.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2">
            <button
              onClick={() => setStage("step1")}
              className={`group flex flex-col justify-between rounded-2xl border p-5 sm:p-6 text-left cursor-pointer ${interactiveCardClass}`}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <Calendar className={`h-4 w-4 stroke-[1.5] ${accentText}`} />
                  <h2 className="text-base font-semibold">Trip planner</h2>
                </div>
                <p className={`mt-2 text-sm ${mutedText}`}>Create a new trip plan step by step</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t pt-4 text-sm font-medium border-current/10">
                <span>Start planning</span>
                <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform group-hover:translate-x-1" />
              </div>
            </button>

            <div className={`flex flex-col justify-between rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Users className={`h-4 w-4 stroke-[1.5] ${mutedText}`} />
                    <h2 className="text-base font-semibold">{landingMode === "login" ? "Planner login" : "Join a trip"}</h2>
                  </div>
                  <button
                    onClick={() => setLandingMode(landingMode === "login" ? "join" : "login")}
                    className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer ${accentText}`}
                  >
                    <LogIn className="h-3.5 w-3.5 stroke-[1.5]" />
                    <span>{landingMode === "login" ? "Join with code" : "Planner login"}</span>
                  </button>
                </div>
                <p className={`mt-2 text-sm ${mutedText}`}>
                  {landingMode === "login"
                    ? "Sign in with your email and auto-generated password"
                    : "Enter the 6-digit code shared by your trip planner"}
                </p>
              </div>

              {landingMode === "default" && (
                <button
                  onClick={() => setLandingMode("join")}
                  className="mt-6 flex w-full items-center justify-between border-t pt-4 text-sm font-medium border-current/10 cursor-pointer"
                >
                  <span>Enter 6-digit code</span>
                  <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                </button>
              )}

              {landingMode === "join" && (
                <form onSubmit={handleJoinSubmit} className="mt-4 space-y-2.5 border-t pt-4 border-current/10">
                  <div className="relative">
                    <KeyRound className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.5] ${mutedText}`} />
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={joinCodeInput}
                      onChange={(e) => setJoinCodeInput(e.target.value.replace(/\D/g, ""))}
                      placeholder="6-digit code"
                      className={`w-full rounded-lg border py-2.5 pl-9 pr-3 text-sm font-mono tracking-widest focus:outline-none ${inputClass}`}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <input type="text" value={joinName} onChange={(e) => setJoinName(e.target.value)} placeholder="Your name" className={`rounded-lg border px-3 py-2 text-sm focus:outline-none ${inputClass}`} />
                    <input type="tel" value={joinMobile} onChange={(e) => setJoinMobile(e.target.value)} placeholder="Mobile number" className={`rounded-lg border px-3 py-2 text-sm font-mono focus:outline-none ${inputClass}`} />
                  </div>
                  {joinError && <p className="text-xs text-rose-500">{joinError}</p>}
                  <button type="submit" className={`w-full rounded-lg px-4 py-2.5 text-sm font-medium cursor-pointer ${primaryBtn}`}>Join trip</button>
                </form>
              )}

              {landingMode === "login" && (
                <form onSubmit={handlePlannerLogin} className="mt-4 space-y-2.5 border-t pt-4 border-current/10">
                  <input type="email" required value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} placeholder="Planner email" className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${inputClass}`} />
                  <input type="password" required value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Password" className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${inputClass}`} />
                  {loginError && <p className="text-xs text-rose-500">{loginError}</p>}
                  <button type="submit" className={`w-full rounded-lg px-4 py-2.5 text-sm font-medium cursor-pointer ${primaryBtn}`}>Sign in</button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between rounded-xl border px-4 py-3 text-xs sm:text-sm border-current/10">
            <span className={mutedText}>Already a planner? Sign in to view your saved trips or create a new plan.</span>
            <button
              onClick={() => setLandingMode("login")}
              className={`shrink-0 font-medium cursor-pointer hover:underline ${accentText}`}
            >
              Already a planner? Log in
            </button>
          </div>
        </main>
      )}

      {/* PLANNER MY PLANS HUB */}
      {stage === "myplans" && (
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Your planned trips</h1>
              <p className={`mt-1 text-xs ${mutedText}`}>Signed in as {plannerEmail}</p>
            </div>
            <button
              onClick={() => {
                setSelectedDestId("");
                setConfirmedToDest(false);
                setSelectedCity(null);
                setCityQuery("");
                setCreatedCredentials(null);
                setStage("step1");
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-medium cursor-pointer ${primaryBtn}`}
            >
              <Plus className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Make new plan</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {plannerTrips.length === 0 ? (
              <div className={`rounded-2xl border p-6 text-sm ${cardClass} ${mutedText}`}>
                No saved trips found yet. Click Make new plan to create one.
              </div>
            ) : (
              plannerTrips.map((t) => (
                <button
                  key={t.joinCode}
                  onClick={() => openSavedTrip(t)}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors cursor-pointer ${cardClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold">{t.destination}</span>
                      <span className={`font-mono text-xs ${accentText}`}>Code {t.joinCode}</span>
                    </div>
                    <div className={`mt-2 text-xs ${mutedText}`}>
                      {t.fromCity} to {t.destination} · {t.travelMode}
                    </div>
                    <div className={`mt-1 font-mono text-xs ${mutedText}`}>
                      Departure: {t.departureDate}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs font-medium border-current/10">
                    <span>Open trip</span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                  </div>
                </button>
              ))
            )}
          </div>
        </main>
      )}

      {/* STEP 1: DEPARTURE DATE & DESTINATION (NOT TICKED BY DEFAULT) */}
      {stage === "step1" && (
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
          <button onClick={() => setStage("landing")} className={`mb-6 inline-flex items-center gap-2 text-xs font-medium cursor-pointer ${mutedText}`}>
            <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" /> Back
          </button>

          <div className={`rounded-2xl border p-5 sm:p-8 ${cardClass}`}>
            <p className={`text-xs font-medium ${accentText}`}>Step 1 of 4</p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight">Departure date and destination</h1>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs font-medium">Departure date</label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className={`w-full rounded-lg border px-3 py-2.5 text-sm font-mono tabular-nums focus:outline-none ${inputClass} ${isDark ? "[color-scheme:dark]" : "[color-scheme:light]"}`}
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium">Days</label>
                <select value={daysCount} onChange={(e) => setDaysCount(Number(e.target.value))} className={`w-full rounded-lg border px-3 py-2.5 text-sm font-mono focus:outline-none ${inputClass}`}>
                  {[2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>{n} days</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium">Travelers</label>
                <select value={adults} onChange={(e) => setAdults(Number(e.target.value))} className={`w-full rounded-lg border px-3 py-2.5 text-sm font-mono focus:outline-none ${inputClass}`}>
                  {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? "adult" : "adults"}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-xs font-medium">Search destination</label>
              <div className="relative">
                <Search className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.5] ${mutedText}`} />
                <input
                  type="text"
                  value={destQuery}
                  onChange={(e) => setDestQuery(e.target.value)}
                  placeholder="Search destination"
                  className={`w-full rounded-lg border py-2.5 pl-9 pr-3 text-sm focus:outline-none ${inputClass}`}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {destinations.map((dest) => {
                const ticked = selectedDestId === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => setSelectedDestId(ticked ? "" : dest.id)}
                    className={`flex items-center justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      ticked ? accentBorder : cardClass
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold">{dest.name}</div>
                      <div className={`mt-0.5 text-xs ${mutedText}`}>{dest.state}, {dest.country}</div>
                    </div>
                    {ticked ? (
                      <CheckCircle2 className={`h-5 w-5 stroke-[1.5] ${accentText}`} />
                    ) : (
                      <Circle className={`h-5 w-5 stroke-[1.5] ${mutedText}`} />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex justify-end border-t pt-6 border-current/10">
              <button
                disabled={!selectedDestId}
                onClick={() => setStage("step2")}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium ${
                  selectedDestId ? `${primaryBtn} cursor-pointer` : disabledBtn
                }`}
              >
                <span>Next: From &amp; To</span>
                <ArrowRight className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>
          </div>
        </main>
      )}

      {/* STEP 2: FROM CITY & TO DESTINATION (NOT TICKED BY DEFAULT) */}
      {stage === "step2" && (
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
          <button onClick={() => setStage("step1")} className={`mb-6 inline-flex items-center gap-2 text-xs font-medium cursor-pointer ${mutedText}`}>
            <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" /> Back
          </button>

          <div className={`rounded-2xl border p-5 sm:p-8 ${cardClass}`}>
            <p className={`text-xs font-medium ${accentText}`}>Step 2 of 4</p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight">Select origin and destination</h1>

            <div className="mt-6 space-y-6">
              {/* FROM CITY */}
              <div className="relative">
                <label className="mb-2 block text-xs font-medium">From which city</label>
                <div className="relative">
                  <Search className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.5] ${mutedText}`} />
                  <input
                    type="text"
                    value={cityQuery}
                    onFocus={() => setShowCityDropdown(true)}
                    onChange={(e) => {
                      setCityQuery(e.target.value);
                      setSelectedCity(null);
                      setShowCityDropdown(true);
                    }}
                    placeholder="Type any city (e.g. Ahmedabad, Mumbai, Panaji)"
                    className={`w-full rounded-lg border py-2.5 pl-9 pr-3 text-sm focus:outline-none ${inputClass}`}
                  />
                </div>
                {showCityDropdown && cityResults.length > 0 && (
                  <div className={`mt-1.5 max-h-56 w-full overflow-y-auto rounded-lg border p-1 ${cardClass}`}>
                    {cityResults.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSelectedCity(c);
                          setCityQuery(c.name);
                          setShowCityDropdown(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm cursor-pointer ${
                          isDark ? "hover:bg-neutral-900" : "hover:bg-neutral-100"
                        }`}
                      >
                        <span className="font-medium">{c.name}</span>
                        <span className={`text-xs ${mutedText}`}>{[c.state, c.country].filter(Boolean).join(", ")}</span>
                      </button>
                    ))}
                  </div>
                )}
                {selectedCity && (
                  <p className={`mt-2 text-xs ${accentText}`}>Selected origin: {selectedCity.name}</p>
                )}
              </div>

              {/* TO DESTINATION (Tickable, not ticked by default) */}
              <div>
                <label className="mb-2 block text-xs font-medium">To destination (tap to confirm)</label>
                <button
                  type="button"
                  onClick={() => setConfirmedToDest(!confirmedToDest)}
                  className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                    confirmedToDest ? accentBorder : cardClass
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className={`h-4 w-4 stroke-[1.5] ${confirmedToDest ? accentText : mutedText}`} />
                    <div>
                      <div className="text-sm font-semibold">Goa</div>
                      <div className={`text-xs ${mutedText}`}>India</div>
                    </div>
                  </div>
                  {confirmedToDest ? (
                    <CheckCircle2 className={`h-5 w-5 stroke-[1.5] ${accentText}`} />
                  ) : (
                    <Circle className={`h-5 w-5 stroke-[1.5] ${mutedText}`} />
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 flex justify-end border-t pt-6 border-current/10">
              <button
                disabled={!selectedCity || !confirmedToDest}
                onClick={() => setStage("step3")}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium ${
                  selectedCity && confirmedToDest ? `${primaryBtn} cursor-pointer` : disabledBtn
                }`}
              >
                <span>Next: Travelling medium</span>
                <ArrowRight className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>
          </div>
        </main>
      )}

      {/* STEP 3: TRAVELLING MEDIUM */}
      {stage === "step3" && (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <div className="mb-6 flex items-center justify-between">
            <button onClick={() => setStage("step2")} className={`inline-flex items-center gap-2 text-xs font-medium cursor-pointer ${mutedText}`}>
              <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" /> Back
            </button>
            <span className={`text-xs font-medium ${accentText}`}>Step 3 of 4</span>
          </div>

          <div className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-4">
              <span className={mutedText}>
                {selectedCity?.name} to Goa · Departing <span className="font-mono">{departureDate}</span>
              </span>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className={`grid grid-cols-3 sm:inline-flex rounded-lg border p-1 ${subtleSurfaceClass}`}>
                {[
                  { id: "train", label: "Train", icon: Train },
                  { id: "flight", label: "Flight", icon: Plane },
                  { id: "car", label: "Car", icon: Car },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setMode(tab.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-md px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        active ? primaryBtn : mutedText
                      }`}
                    >
                      <Icon className="h-4 w-4 stroke-[1.5]" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 ${accentBorder}`}>
                <Clock className={`h-4 w-4 shrink-0 stroke-[1.5] ${accentText}`} />
                <div>
                  <div className={`text-xs font-medium ${accentText}`}>Arrival in Goa</div>
                  <div className="text-sm font-semibold tabular-nums">{arrivalHeadline}</div>
                  {arrivalSubline && <div className={`text-xs ${mutedText}`}>{arrivalSubline}</div>}
                </div>
              </div>
            </div>
          </div>

          {mode === "train" && (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className={`space-y-4 rounded-2xl border p-5 sm:p-6 lg:col-span-7 ${cardClass}`}>
                <h2 className="text-base font-semibold">Train schedule</h2>
                <form onSubmit={(e) => { e.preventDefault(); fetchTrain(trainNo, pnrInput); }} className="flex flex-col sm:flex-row gap-2">
                  <input type="text" value={trainNo} onChange={(e) => setTrainNo(e.target.value)} placeholder="Train number" className={`flex-1 rounded-lg border px-3 py-2.5 font-mono focus:outline-none ${inputClass}`} />
                  <button type="submit" className={`rounded-lg px-4 py-2.5 text-sm font-medium cursor-pointer shrink-0 ${primaryBtn}`}>Fetch</button>
                </form>
                {trainLoading ? (
                  <div className={`flex items-center gap-2 py-4 text-sm ${mutedText}`}><Loader2 className="h-4 w-4 animate-spin" /> Loading</div>
                ) : trainData && (
                  <div className={`rounded-xl border p-4 ${subtleSurfaceClass}`}>
                    <div className="text-sm font-semibold">{trainData.selectedTrain.trainNumber} · {trainData.selectedTrain.trainName}</div>
                    <div className={`mt-1 text-xs font-mono tabular-nums ${mutedText}`}>
                      {trainData.selectedTrain.departureTime} to {trainData.selectedTrain.arrivalTime} ({trainData.selectedTrain.duration}) · ₹{trainData.selectedTrain.estimatedFare3A} per person
                    </div>
                  </div>
                )}
              </div>

              <div className={`space-y-4 rounded-2xl border p-5 sm:p-6 lg:col-span-5 ${cardClass}`}>
                <div className="flex items-center gap-2">
                  <Ticket className={`h-4 w-4 stroke-[1.5] ${mutedText}`} />
                  <h2 className="text-base font-semibold">Train PNR status</h2>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); fetchTrain(trainNo, pnrInput); }} className="flex flex-col sm:flex-row gap-2">
                  <input type="text" inputMode="numeric" maxLength={10} value={pnrInput} onChange={(e) => setPnrInput(e.target.value.replace(/\D/g, ""))} placeholder="10-digit PNR" className={`flex-1 rounded-lg border px-3 py-2.5 font-mono focus:outline-none ${inputClass}`} />
                  <button type="submit" className={`rounded-lg px-4 py-2.5 text-sm font-medium cursor-pointer shrink-0 ${primaryBtn}`}>Check</button>
                </form>
                {trainData?.pnrResult && (
                  <div className={`rounded-xl border p-4 text-xs space-y-1.5 ${subtleSurfaceClass}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-mono tabular-nums">{trainData.pnrResult.pnr}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                        {trainData.pnrResult.code === "CNF" ? <CheckCircle2 className="h-3.5 w-3.5 stroke-[1.5]" /> : <AlertCircle className="h-3.5 w-3.5 stroke-[1.5]" />}
                        {trainData.pnrResult.label}
                      </span>
                    </div>
                    <div className={mutedText}>Coach {trainData.pnrResult.coach} · {trainData.pnrResult.berths.join(", ")}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {mode === "flight" && (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className={`space-y-3 rounded-2xl border p-5 sm:p-6 lg:col-span-7 ${cardClass}`}>
                <h2 className="text-base font-semibold">Flights ({selectedCity?.name} to Goa)</h2>
                {flightLoading ? (
                  <div className={`flex items-center gap-2 py-4 text-sm ${mutedText}`}><Loader2 className="h-4 w-4 animate-spin" /> Loading</div>
                ) : flightData?.recommendedFlights?.map((f) => (
                  <div key={f.flightNumber} className={`flex items-center justify-between rounded-xl border p-4 text-sm ${subtleSurfaceClass}`}>
                    <div>
                      <div className="font-semibold">{f.airline} · {f.flightNumber}</div>
                      <div className={`text-xs font-mono tabular-nums ${mutedText}`}>{f.departureTime} to {f.arrivalTime} ({f.duration}) · {f.airportTo}</div>
                    </div>
                    <div className="font-mono font-semibold tabular-nums">₹{f.estimatedFarePerPerson.toLocaleString("en-IN")}</div>
                  </div>
                ))}
              </div>
              <div className={`space-y-3 rounded-2xl border p-5 sm:p-6 lg:col-span-5 ${cardClass}`}>
                <h2 className="text-base font-semibold">Flight PNR</h2>
                <form onSubmit={(e) => { e.preventDefault(); fetchFlight(flightPnr, flightNoInput); }} className="space-y-2">
                  <input type="text" value={flightPnr} onChange={(e) => setFlightPnr(e.target.value.toUpperCase())} placeholder="Booking PNR" className={`rounded-lg border px-3 py-2.5 font-mono focus:outline-none ${inputClass}`} />
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input type="text" value={flightNoInput} onChange={(e) => setFlightNoInput(e.target.value.toUpperCase())} placeholder="Flight number" className={`flex-1 rounded-lg border px-3 py-2.5 font-mono focus:outline-none ${inputClass}`} />
                    <button type="submit" className={`rounded-lg px-4 py-2.5 text-sm font-medium cursor-pointer shrink-0 ${primaryBtn}`}>Verify</button>
                  </div>
                </form>
                {flightData?.pnrStatus && (
                  <div className={`rounded-xl border p-4 text-xs ${subtleSurfaceClass}`}>
                    <div className="font-semibold">{flightData.pnrStatus.pnr} · {flightData.pnrStatus.status}</div>
                    <div className={`mt-1 ${mutedText}`}>{flightData.pnrStatus.airline} · Terminal {flightData.pnrStatus.terminal}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {mode === "car" && (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className={`space-y-4 rounded-2xl border p-5 sm:p-6 lg:col-span-7 ${cardClass}`}>
                <h2 className="text-base font-semibold">Driving route and fuel cost</h2>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: "petrol", label: "Petrol" },
                    { id: "diesel", label: "Diesel" },
                    { id: "cng", label: "CNG" },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFuel(f.id)}
                      className={`flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium cursor-pointer ${
                        fuel === f.id ? primaryBtn : subtleSurfaceClass
                      }`}
                    >
                      <Fuel className="h-4 w-4 stroke-[1.5]" />
                      {f.label}
                    </button>
                  ))}
                  <input type="number" value={mileage} onChange={(e) => setMileage(e.target.value)} placeholder="km per unit" className={`w-full sm:w-36 rounded-lg border px-3 py-2 font-mono focus:outline-none ${inputClass}`} />
                  <button onClick={() => fetchCar(fuel, mileage)} className={`rounded-lg border px-3 py-2 text-sm font-medium cursor-pointer ${subtleSurfaceClass}`}>Update</button>
                </div>

                {carLoading ? (
                  <div className={`flex items-center gap-2 py-4 text-sm ${mutedText}`}><Loader2 className="h-4 w-4 animate-spin" /> Loading route</div>
                ) : carData && (
                  <>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className={`rounded-xl border p-3 ${subtleSurfaceClass}`}>
                        <div className={`text-xs ${mutedText}`}>Distance</div>
                        <div className="mt-1 font-mono text-lg font-semibold tabular-nums">{carData.distanceKm} km</div>
                      </div>
                      <div className={`rounded-xl border p-3 ${subtleSurfaceClass}`}>
                        <div className={`text-xs ${mutedText}`}>Drive time</div>
                        <div className="mt-1 font-mono text-lg font-semibold tabular-nums">{carData.durationHours} hrs</div>
                      </div>
                      <div className={`rounded-xl border p-3 ${subtleSurfaceClass}`}>
                        <div className={`text-xs ${mutedText}`}>Fuel ({carData.fuelQuantity} {carData.unit})</div>
                        <div className="mt-1 font-mono text-lg font-semibold tabular-nums">₹{carData.fuelCostInr.toLocaleString("en-IN")}</div>
                      </div>
                      <div className={`rounded-xl border p-3 ${accentBorder}`}>
                        <div className={`text-xs ${accentText}`}>Total + tolls</div>
                        <div className="mt-1 font-mono text-lg font-semibold tabular-nums">₹{carData.totalOneWayCostInr.toLocaleString("en-IN")}</div>
                      </div>
                    </div>
                    <RoutePolylinePreview coords={carData.routeCoordinates} isDark={isDark} />
                    <div className={`flex items-center gap-2 text-xs ${mutedText}`}>
                      <Navigation className="h-3.5 w-3.5 stroke-[1.5]" />
                      <span>{carData.routeSummary}</span>
                    </div>
                  </>
                )}
              </div>

              <div className={`space-y-3 rounded-2xl border p-5 sm:p-6 lg:col-span-5 ${cardClass}`}>
                <h2 className="text-base font-semibold">{fuel === "cng" ? "CNG and fuel stations" : "Petrol pumps on route"}</h2>
                <div className="max-h-72 space-y-2 overflow-y-auto">
                  {carData?.stations?.map((s, idx) => (
                    <div key={`${s.name}-${idx}`} className={`flex items-center justify-between rounded-xl border p-3 text-xs ${subtleSurfaceClass}`}>
                      <div>
                        <div className="font-medium">{s.name}</div>
                        <div className={mutedText}>{s.cityHint}</div>
                      </div>
                      <span className={`font-mono text-[11px] ${mutedText}`}>{s.fuelType}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className={`mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border p-4 ${cardClass}`}>
            <span className={`text-xs ${mutedText}`}>Save trip to get your 6-digit group code and login link</span>
            <button
              onClick={() => setStage("save")}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium cursor-pointer ${primaryBtn}`}
            >
              <span>Next: Save &amp; get code</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5]" />
            </button>
          </div>
        </main>
      )}

      {/* STEP 4: SAVE TRIP (PLANNER EMAIL + MOBILE) */}
      {stage === "save" && (
        <main className="mx-auto w-full max-w-lg flex-1 px-4 py-10 sm:px-6">
          <button onClick={() => setStage("step3")} className={`mb-6 inline-flex items-center gap-2 text-xs font-medium cursor-pointer ${mutedText}`}>
            <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" /> Back
          </button>

          <div className={`rounded-2xl border p-6 sm:p-8 ${cardClass}`}>
            <p className={`text-xs font-medium ${accentText}`}>Step 4 of 4</p>
            <h1 className="mt-1.5 text-xl font-semibold">Save trip and get login link</h1>
            <p className={`mt-1 text-xs ${mutedText}`}>
              Enter your email and mobile number to generate your password, login link, and 6-digit group code.
            </p>

            <form onSubmit={handleCreateTrip} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium">Email address</label>
                <input type="email" required value={plannerEmail} onChange={(e) => setPlannerEmail(e.target.value)} placeholder="you@gmail.com" className={`w-full rounded-lg border px-3 py-2.5 text-sm focus:outline-none ${inputClass}`} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">Mobile number</label>
                <input type="tel" required value={plannerMobile} onChange={(e) => setPlannerMobile(e.target.value)} placeholder="+91 98765 43210" className={`w-full rounded-lg border px-3 py-2.5 text-sm font-mono focus:outline-none ${inputClass}`} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">Custom 6-digit join code (optional)</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={customJoinCode}
                  onChange={(e) => setCustomJoinCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="Auto-generated if blank"
                  className={`w-full rounded-lg border px-3 py-2.5 text-sm font-mono tracking-widest focus:outline-none ${inputClass}`}
                />
              </div>
              {saveError && <p className="text-xs text-rose-500">{saveError}</p>}
              <button type="submit" disabled={savingTrip} className={`w-full rounded-lg px-5 py-3 text-sm font-medium cursor-pointer ${primaryBtn}`}>
                {savingTrip ? "Saving trip..." : "Create trip & open itinerary"}
              </button>
            </form>
          </div>
        </main>
      )}

      {/* DYNAMIC TRIP DASHBOARD */}
      {stage === "itinerary" && (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          {createdCredentials && (
            <div className={`mb-6 rounded-2xl border p-4 text-xs ${accentBorder}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">
                  Trip saved · 6-digit code: <span className="font-mono text-sm">{createdCredentials.joinCode}</span>
                </span>
                <button onClick={() => setCreatedCredentials(null)} className="cursor-pointer"><X className="h-4 w-4 stroke-[1.5]" /></button>
              </div>
              <div className={`mt-2 space-y-1 ${mutedText}`}>
                <div>Auto password: <span className="font-mono font-semibold">{createdCredentials.generatedPassword}</span></div>
                <div>{createdCredentials.emailNote}</div>
              </div>
            </div>
          )}

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <button onClick={() => setStage("step3")} className={`inline-flex items-center gap-1.5 text-xs cursor-pointer ${mutedText}`}>
              <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" /> Travel options
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {userRole === "planner" && loginToken && (
                <button onClick={() => setEditingCode(!editingCode)} className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs cursor-pointer ${subtleSurfaceClass}`}>
                  <Edit3 className="h-3.5 w-3.5 stroke-[1.5]" />
                  <span>Edit 6-digit code</span>
                </button>
              )}

              {tripCode && (
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(tripCode).catch(() => {});
                    setCopiedCode(true);
                    setTimeout(() => setCopiedCode(false), 1800);
                  }}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-mono cursor-pointer ${subtleSurfaceClass}`}
                >
                  {copiedCode ? <Check className="h-3.5 w-3.5 stroke-[1.5]" /> : <Share2 className="h-3.5 w-3.5 stroke-[1.5]" />}
                  <span>{copiedCode ? `Copied ${tripCode}` : `Code: ${tripCode}`}</span>
                </button>
              )}
            </div>
          </div>

          {editingCode && (
            <form onSubmit={handleUpdateCode} className={`mb-6 flex flex-wrap items-center gap-2 rounded-xl border p-4 text-xs ${cardClass}`}>
              <input type="text" inputMode="numeric" maxLength={6} value={newCodeInput} onChange={(e) => setNewCodeInput(e.target.value.replace(/\D/g, ""))} placeholder="New 6-digit code" className={`rounded-lg border px-3 py-2 font-mono text-sm focus:outline-none ${inputClass}`} />
              <button type="submit" className={`rounded-lg px-4 py-2 font-medium cursor-pointer ${primaryBtn}`}>Save code</button>
              {codeUpdateMsg && <span className="text-rose-500">{codeUpdateMsg}</span>}
            </form>
          )}

          <div className={`mb-8 rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Goa {daysCount}-day plan</h1>
            <p className={`mt-1 text-sm ${mutedText}`}>
              {selectedCity?.name || "Origin"} to Goa by {mode} · Reaching {arrivalHeadline} · {adults} {adults === 1 ? "adult" : "adults"}
            </p>
            {dynamicPlan?.seasonNote && (
              <p className={`mt-2 text-xs ${accentText}`}>{dynamicPlan.seasonNote}</p>
            )}
          </div>

          {planLoading || !dayPlan ? (
            <div className={`flex items-center gap-2 py-12 text-sm ${mutedText}`}>
              <Loader2 className="h-4 w-4 animate-spin" /> Generating dynamic itinerary
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {days.map((d) => (
                    <button
                      key={d.day}
                      onClick={() => setActiveDay(d.day)}
                      className={`shrink-0 rounded-xl border px-4 py-2.5 text-left transition-colors cursor-pointer ${
                        d.day === activeDay ? primaryBtn : cardClass
                      }`}
                    >
                      <div className="text-xs font-medium">Day {d.day}</div>
                      <div className="text-xs font-mono opacity-80">{d.dateLabel.split("·")[1]?.trim()}</div>
                    </button>
                  ))}
                </div>

                <div className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-semibold">{dayPlan.title}</h2>
                      <p className={`mt-1 text-sm ${mutedText}`}>{dayPlan.subtitle}</p>
                    </div>
                    {userRole === "planner" && tripCode && (
                      <button
                        onClick={() => setShowAddPlace(!showAddPlace)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer ${subtleSurfaceClass}`}
                      >
                        <Plus className="h-3.5 w-3.5 stroke-[1.5]" />
                        <span>Add place</span>
                      </button>
                    )}
                  </div>

                  {showAddPlace && (
                    <div className={`mt-4 rounded-xl border p-4 space-y-3 ${subtleSurfaceClass}`}>
                      {dynamicPlan?.suggestions?.length > 0 && (
                        <div>
                          <div className={`mb-2 text-xs font-medium ${mutedText}`}>Suggested for your dates</div>
                          <div className="flex flex-wrap gap-1.5">
                            {dynamicPlan.suggestions.map((s) => (
                              <button
                                key={s.title}
                                type="button"
                                onClick={() => handleAddPlace(null, s)}
                                className={`rounded-md border px-2.5 py-1 text-[11px] cursor-pointer ${cardClass}`}
                              >
                                + {s.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      <form onSubmit={(e) => handleAddPlace(e)} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                        <input type="text" value={newPlaceTime} onChange={(e) => setNewPlaceTime(e.target.value)} placeholder="Time" className={`sm:col-span-3 rounded-lg border px-2.5 py-2 text-xs font-mono ${inputClass}`} />
                        <input type="text" value={newPlaceTitle} onChange={(e) => setNewPlaceTitle(e.target.value)} placeholder="Custom place or note" className={`sm:col-span-6 rounded-lg border px-2.5 py-2 text-xs ${inputClass}`} />
                        <button type="submit" className={`sm:col-span-3 rounded-lg px-3 py-2 text-xs font-medium cursor-pointer ${primaryBtn}`}>Add to Day {activeDay}</button>
                      </form>
                    </div>
                  )}

                  <div className="mt-5 space-y-2.5">
                    {activeDayItems.map((item, idx) => {
                      const key = `d${dayPlan.day}-${idx}`;
                      const done = !!completedItems[key];
                      return (
                        <div
                          key={item.id || key}
                          className={`flex items-start gap-3 rounded-xl border p-4 transition-colors ${subtleSurfaceClass} ${done ? "opacity-60" : ""}`}
                        >
                          <button onClick={() => toggleItineraryItem(key)} className="cursor-pointer mt-0.5 shrink-0">
                            {done ? <CheckCircle2 className={`h-4 w-4 stroke-[1.5] ${accentText}`} /> : <Circle className={`h-4 w-4 stroke-[1.5] ${mutedText}`} />}
                          </button>
                          <div className="flex-1" onClick={() => toggleItineraryItem(key)}>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <span className={`font-mono text-xs tabular-nums ${mutedText}`}>{item.time}</span>
                                <span className={`text-sm font-medium ${done ? "line-through" : ""}`}>{item.title}</span>
                              </div>
                              {item.bookingType && <span className={`text-[11px] ${mutedText}`}>{item.bookingType}</span>}
                            </div>
                            <p className={`mt-1 text-xs ${mutedText}`}>{item.description}</p>
                          </div>
                          {userRole === "planner" && item.id && (
                            <button
                              onClick={() => handleDeletePlace(item.id)}
                              aria-label="Remove item"
                              className={`p-1 cursor-pointer ${mutedText}`}
                            >
                              <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-4">
                <div className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
                  <div className="flex items-center gap-2">
                    <Wallet className={`h-4 w-4 stroke-[1.5] ${mutedText}`} />
                    <h2 className="text-base font-semibold">Estimated budget</h2>
                  </div>
                  <div className="mt-4 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className={mutedText}>Per person ({daysCount} days)</span>
                      <span className="font-mono tabular-nums font-medium">₹{dynamicPlan.budget.perPersonInr.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={mutedText}>Group total ({adults} {adults === 1 ? "adult" : "adults"})</span>
                      <span className="font-mono tabular-nums font-semibold">₹{dynamicPlan.budget.groupTotalInr.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </div>

                <div className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
                  <h2 className="text-base font-semibold">Local contacts</h2>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {["All", "Scooty & Bike Rental", "Hotel / Stay", "Water Sports", "Nightlife & Casino"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setContactFilter(cat)}
                        className={`rounded-md border px-2.5 py-1.5 text-[11px] cursor-pointer ${
                          contactFilter === cat ? primaryBtn : subtleSurfaceClass
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 max-h-96 space-y-2 overflow-y-auto">
                    {filteredContacts.map((c) => (
                      <div key={c.name} className={`rounded-xl border p-3 text-xs ${subtleSurfaceClass}`}>
                        <div className="font-medium">{c.name}</div>
                        <div className={mutedText}>{c.location}</div>
                        <div className="mt-2 flex gap-3">
                          {c.phone && (
                            <a href={`tel:${c.phone.replace(/\s+/g, "")}`} className={`inline-flex items-center gap-1 font-mono ${accentText}`}>
                              <Phone className="h-3 w-3 stroke-[1.5]" /> {c.phone}
                            </a>
                          )}
                          {c.url && (
                            <a href={c.url} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 ${accentText}`}>
                              <ExternalLink className="h-3 w-3 stroke-[1.5]" /> Website
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* FOOTER: ONLY J-Connect Solution */}
      <footer className={`border-t ${isDark ? "border-white/10" : "border-black/10"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-xs sm:px-6">
          <span className={mutedText}>Developed by J-Connect Solution</span>
        </div>
      </footer>
    </div>
  );
}
