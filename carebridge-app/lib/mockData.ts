export type OrganStatus = "stable" | "attention";
export type Trend = "up" | "down" | "flat";
export type DocKind = "lab" | "prescription" | "imaging" | "discharge";
export type ItemStatus = "pending" | "verified" | "edited" | "confirmed";

export const patient = {
  name: "Suresh",
  relation: "Dad",
  age: 68,
  location: "Vijayawada",
};

// ---------- Citation ----------
// Every AI claim (ripple alerts, briefing bullets, what-to-mention lines) carries
// a `source` string pointing at the exact record + date it was derived from, so
// nothing shown to the family or the doctor is a black box.

export type Cited = { text: string; source: string };

export type Organ = {
  id: string;
  name: string;
  icon: "HeartPulse" | "Droplets" | "Bone";
  status: OrganStatus;
  latestLabel: string;
  latestValue: string;
  unit: string;
  trend: Trend;
  history: number[]; // for sparkline, oldest -> newest
  records: {
    id: string;
    date: string;
    doctor: string;
    label: string;
    value: string;
  }[];
};

export const organs: Organ[] = [
  {
    id: "cardio",
    name: "Cardiovascular",
    icon: "HeartPulse",
    status: "stable",
    latestLabel: "Blood pressure",
    latestValue: "134/84",
    unit: "mmHg",
    trend: "down",
    history: [152, 148, 145, 140, 138, 134],
    records: [
      { id: "c1", date: "12 Jun 2026", doctor: "Dr. Rao", label: "Blood pressure", value: "134/84 mmHg" },
      { id: "c2", date: "14 May 2026", doctor: "Dr. Rao", label: "Blood pressure", value: "138/86 mmHg" },
      { id: "c3", date: "2 Apr 2026", doctor: "Dr. Rao", label: "Blood pressure", value: "140/88 mmHg" },
      { id: "c4", date: "12 Jun 2026", doctor: "Dr. Rao", label: "LDL cholesterol", value: "110 mg/dL" },
      { id: "c5", date: "12 Jun 2026", doctor: "Dr. Rao", label: "HDL cholesterol", value: "42 mg/dL" },
      { id: "c6", date: "2 Apr 2026", doctor: "Dr. Rao", label: "Ramipril", value: "5 mg, once daily" },
      { id: "c7", date: "16 Jul 2026", doctor: "Dr. Rao", label: "Spironolactone", value: "25 mg, once daily \u2014 added for BP control" },
    ],
  },
  {
    id: "renal",
    name: "Renal",
    icon: "Droplets",
    status: "attention",
    latestLabel: "Creatinine",
    latestValue: "1.4",
    unit: "mg/dL",
    trend: "up",
    history: [1.0, 1.05, 1.1, 1.1, 1.3, 1.4],
    records: [
      { id: "r1", date: "18 Jun 2026", doctor: "Dr. Mehta", label: "Creatinine", value: "1.4 mg/dL" },
      { id: "r2", date: "2 May 2026", doctor: "Dr. Mehta", label: "Creatinine", value: "1.3 mg/dL" },
      { id: "r3", date: "20 Mar 2026", doctor: "Dr. Mehta", label: "Creatinine", value: "1.1 mg/dL" },
      { id: "r4", date: "18 Jun 2026", doctor: "Dr. Mehta", label: "eGFR", value: "58 mL/min" },
      { id: "r5", date: "18 Jun 2026", doctor: "Dr. Mehta", label: "Potassium", value: "4.6 mmol/L" },
    ],
  },
  {
    id: "musculo",
    name: "Musculoskeletal",
    icon: "Bone",
    status: "stable",
    latestLabel: "Knee X-ray",
    latestValue: "Mild",
    unit: "narrowing",
    trend: "flat",
    history: [1.8, 1.9, 2.0, 2.0, 2.2, 2.3],
    records: [
      { id: "m1", date: "20 Jun 2026", doctor: "Dr. Sharma", label: "Knee X-ray", value: "Mild joint space narrowing" },
      { id: "m2", date: "20 Jun 2026", doctor: "Dr. Sharma", label: "Etoricoxib", value: "90 mg, once daily" },
      { id: "m3", date: "15 Mar 2026", doctor: "Dr. Sharma", label: "Knee X-ray", value: "Mild joint space narrowing (baseline)" },
    ],
  },
];

// ---------- Dashboard review queue ----------
// `maskedText` is what's shown before a human confirms it \u2014 the uncertain
// token is never silently guessed. `text` is only revealed after verification.

export type ReviewItem = {
  id: string;
  maskedText: string;
  text: string;
  detail: string;
  source: string;
  confidence: number; // 0-1
  organId: string;
  date: string;
};

export const reviewQueue: ReviewItem[] = [
  {
    id: "rev1",
    maskedText: "Etoricoxib \u2014 [Unreadable dose]",
    text: "Etoricoxib \u2014 90mg",
    detail: "Prescribed by Dr. Sharma for knee pain",
    source: "Handwritten Rx, Dr. Sharma, 20 Jun 2026 \u2014 dosage partly covered by clinic stamp",
    confidence: 0.82,
    organId: "musculo",
    date: "20 Jun 2026",
  },
  {
    id: "rev2",
    maskedText: "Creatinine \u2014 [Unreadable]",
    text: "Creatinine \u2014 1.4 mg/dL",
    detail: "Lab panel from Apex Diagnostics",
    source: "Apex Diagnostics printed report, 18 Jun 2026 \u2014 low print contrast on this line",
    confidence: 0.94,
    organId: "renal",
    date: "18 Jun 2026",
  },
  {
    id: "rev3",
    maskedText: "Ramipril \u2014 5mg",
    text: "Ramipril \u2014 5mg",
    detail: "Prescribed by Dr. Rao",
    source: "Printed prescription, Dr. Rao, 2 Apr 2026",
    confidence: 0.99,
    organId: "cardio",
    date: "2 Apr 2026",
  },
];

export function getPendingReviewCount() {
  return reviewQueue.filter((i) => i.confidence < 0.98).length;
}

// ---------- Brand-mapping check (FM-2) ----------
// A separate failure mode from confidence: the AI read the text fine, but
// doesn't yet know what generic medicine a regional brand name maps to.

export type BrandItem = {
  id: string;
  brandName: string;
  suggestedGeneric: string;
  source: string;
  organId: string;
};

export const brandCheckQueue: BrandItem[] = [
  {
    id: "brand1",
    brandName: "Glycomet-GP 1",
    suggestedGeneric: "Metformin 500mg + Glimepiride 1mg",
    source: "Printed prescription, Dr. Mehta, 2 May 2026",
    organId: "renal",
  },
];

// ---------- Specialists & briefings ----------

export type Specialist = {
  id: string;
  name: string;
  specialty: string;
  organId: string;
  lastVisit: string;
  nextVisit: string;
  briefingReady: boolean; // has a family member manually generated this briefing yet?
  briefing: {
    trends: Cited[];
    activeMeds: Cited[];
    flags: Cited[];
  };
  whatToMention: Cited[];
};

export const specialists: Specialist[] = [
  {
    id: "cardiology",
    name: "Dr. Rao",
    specialty: "Cardiology",
    organId: "cardio",
    lastVisit: "12 Jun 2026",
    nextVisit: "4 Aug 2026",
    briefingReady: false,
    briefing: {
      trends: [
        { text: "BP averaging 134/84 mmHg over the last 30 days, trending down from 152/94 in April", source: "3 BP readings, 2 Apr \u2013 12 Jun 2026, Dr. Rao" },
        { text: "LDL cholesterol at 110 mg/dL, HDL at 42 mg/dL", source: "Lipid panel, 12 Jun 2026, Dr. Rao" },
      ],
      activeMeds: [
        { text: "Ramipril 5mg, once daily, since Apr 2026", source: "Prescription, Dr. Rao, 2 Apr 2026" },
        { text: "Spironolactone 25mg, once daily, added Jul 2026", source: "Prescription, Dr. Rao, 16 Jul 2026" },
      ],
      flags: [
        { text: "New NSAID (Etoricoxib) started by Orthopedics on 20 Jun \u2014 confirm it's safe alongside current heart medicines", source: "Knee Rx, Dr. Sharma, 20 Jun 2026" },
        { text: "Ramipril + Spironolactone together can raise potassium \u2014 last checked potassium was 4.6 mmol/L, worth a recheck", source: "Potassium 4.6 mmol/L, 18 Jun 2026, Dr. Mehta \u00b7 fixed interaction table" },
      ],
    },
    whatToMention: [
      { text: "Dr. Sharma (knee doctor) started me on Etoricoxib on 20 Jun \u2014 is that okay with my heart medicine?", source: "Knee Rx, 20 Jun 2026" },
      { text: "My blood pressure has been coming down \u2014 134/84 average this month.", source: "3 BP readings, Apr\u2013Jun 2026" },
      { text: "Should we recheck potassium now that I'm on two medicines that both raise it?", source: "Potassium 4.6 mmol/L, 18 Jun 2026" },
    ],
  },
  {
    id: "nephrology",
    name: "Dr. Mehta",
    specialty: "Nephrology",
    organId: "renal",
    lastVisit: "18 Jun 2026",
    nextVisit: "20 Aug 2026",
    briefingReady: true,
    briefing: {
      trends: [
        { text: "Creatinine rising: 1.1 \u2192 1.3 \u2192 1.4 mg/dL over 3 months", source: "3 Creatinine readings, 20 Mar \u2013 18 Jun 2026, Dr. Mehta" },
        { text: "eGFR at 58 mL/min, down from an earlier stable baseline", source: "eGFR panel, 18 Jun 2026, Dr. Mehta" },
      ],
      activeMeds: [
        { text: "Ramipril 5mg, once daily", source: "Prescription, Dr. Rao, 2 Apr 2026" },
        { text: "Glycomet-GP 1, once daily (Metformin + Glimepiride)", source: "Prescription, Dr. Mehta, 2 May 2026" },
      ],
      flags: [
        { text: "New NSAID (Etoricoxib) started 20 Jun \u2014 NSAIDs can reduce kidney blood flow; please confirm safety given rising creatinine", source: "Knee Rx, 20 Jun 2026 + Creatinine 1.4 mg/dL, 18 Jun 2026" },
      ],
    },
    whatToMention: [
      { text: "My creatinine has gone from 1.1 to 1.4 over the last 3 months \u2014 should I be worried?", source: "3 Creatinine readings, Mar\u2013Jun 2026" },
      { text: "I just started a new knee pain tablet (Etoricoxib) \u2014 is that safe for my kidneys?", source: "Knee Rx, 20 Jun 2026" },
      { text: "Do I need to adjust my blood pressure medicines now that there are two?", source: "Prescriptions, Dr. Rao, Apr & Jul 2026" },
    ],
  },
  {
    id: "orthopedics",
    name: "Dr. Sharma",
    specialty: "Orthopedics",
    organId: "musculo",
    lastVisit: "20 Jun 2026",
    nextVisit: "15 Sep 2026",
    briefingReady: true,
    briefing: {
      trends: [
        { text: "Knee X-ray shows mild joint space narrowing, essentially unchanged since Mar 2026", source: "2 Knee X-rays, 15 Mar & 20 Jun 2026, Dr. Sharma" },
      ],
      activeMeds: [
        { text: "Etoricoxib 90mg, once daily, started 20 Jun 2026", source: "Prescription, Dr. Sharma, 20 Jun 2026" },
      ],
      flags: [
        { text: "Patient's creatinine is elevated and rising (1.4 mg/dL) \u2014 confirm Etoricoxib is still appropriate or suggest an alternative", source: "Creatinine 1.4 mg/dL, 18 Jun 2026, Dr. Mehta" },
      ],
    },
    whatToMention: [
      { text: "My kidney doctor mentioned my creatinine is going up \u2014 is the knee pain tablet still okay?", source: "Creatinine 1.4 mg/dL, 18 Jun 2026" },
      { text: "The knee pain has improved a little since starting the tablet.", source: "Self-reported, no test needed" },
      { text: "Is there a knee-friendly exercise I should be doing at home?", source: "Knee X-ray, 20 Jun 2026" },
    ],
  },
];

// ---------- Safety alerts (Fixed Safety-Check Engine) ----------
// Two independent examples, both generated by the deterministic contraindication
// table \u2014 never by the AI's own judgement \u2014 so the engine's behaviour
// doesn't look like a single lucky example.

export type SafetyAlert = {
  id: string;
  kind: "ripple" | "interaction";
  message: string;
  citations: string[];
  organIds: string[];
  specialistIds: string[];
};

export const safetyAlerts: SafetyAlert[] = [
  {
    id: "alert-ripple-1",
    kind: "ripple",
    message:
      "Etoricoxib (for knee pain) may reduce kidney blood flow \u2014 Dad's creatinine is already elevated and rising.",
    citations: ["Etoricoxib 90mg, Dr. Sharma, 20 Jun 2026", "Creatinine 1.4 mg/dL (rising from 1.1), Dr. Mehta, 18 Jun 2026"],
    organIds: ["musculo", "renal"],
    specialistIds: ["orthopedics", "nephrology"],
  },
  {
    id: "alert-interaction-1",
    kind: "interaction",
    message:
      "Ramipril + Spironolactone together can raise blood potassium (hyperkalemia risk) \u2014 worth a recheck before the next dose change.",
    citations: ["Ramipril 5mg, Dr. Rao, 2 Apr 2026", "Spironolactone 25mg, Dr. Rao, 16 Jul 2026", "Fixed CDSCO-keyed interaction table, not an AI judgement"],
    organIds: ["cardio"],
    specialistIds: ["cardiology"],
  },
];

// (superseded by `safetyAlerts` above; both alerts now render on the dashboard)

// ---------- On-site fallback (the point-of-care safety net) ----------

export const onSiteFallback = {
  specialistId: "cardiology",
  appointmentIn: "2 days",
  manuallyGenerated: false,
  sentTo: "Lakshmi (on-site)",
  sentVia: "WhatsApp",
  sentWhen: "this morning, 24h before the visit",
};

// ---------- Family ----------

export const familyMembers = [
  { id: "f1", name: "Arjun", role: "Admin", relation: "Son (you)", location: "Bengaluru" },
  { id: "f2", name: "Lakshmi", role: "Viewer", relation: "Spouse \u00b7 usually on-site at visits", location: "Vijayawada" },
];

// ---------- Reports Vault ----------
// Deliberately includes a few records that are NOT clinically relevant to any
// tracked organ (dental, dermatology, general checkup) so the Vault holds
// everything, while specialist briefings above only surface what matters \u2014
// that filtering is the point of the Health Tree.

export type VaultDoc = {
  id: string;
  name: string;
  date: string;
  doctor: string;
  type: string;
  kind: DocKind;
  organId: string | null;
  confidence: number;
  maskedText?: string;
  text: string;
  source: string;
  status: ItemStatus;
};

export const vaultDocuments: VaultDoc[] = [
  {
    id: "v1",
    name: "Lipid Profile \u2014 Lal PathLabs",
    date: "12 Jun 2026",
    doctor: "Dr. Rao",
    type: "Lab report",
    kind: "lab",
    organId: "cardio",
    confidence: 0.99,
    text: "LDL 110 mg/dL, HDL 42 mg/dL, Triglycerides 158 mg/dL",
    source: "Lal PathLabs, 12 Jun 2026",
    status: "pending",
  },
  {
    id: "v2",
    name: "Knee X-ray Report",
    date: "20 Jun 2026",
    doctor: "Dr. Sharma",
    type: "Imaging",
    kind: "imaging",
    organId: "musculo",
    confidence: 0.97,
    text: "Mild joint space narrowing, right knee",
    source: "City Scans & Imaging, 20 Jun 2026",
    status: "pending",
  },
  {
    id: "v3",
    name: "Discharge Summary \u2014 Apollo",
    date: "3 Mar 2026",
    doctor: "Apollo Hospitals",
    type: "Discharge summary",
    kind: "discharge",
    organId: "cardio",
    confidence: 0.99,
    text: "Admitted for chest pain evaluation; discharged stable, no intervention needed",
    source: "Apollo Hospitals, 3 Mar 2026",
    status: "pending",
  },
  {
    id: "v4",
    name: "Creatinine & eGFR Panel \u2014 Apex Diagnostics",
    date: "18 Jun 2026",
    doctor: "Dr. Mehta",
    type: "Lab report",
    kind: "lab",
    organId: "renal",
    confidence: 0.94,
    maskedText: "Creatinine [Unreadable], eGFR 58 mL/min",
    text: "Creatinine 1.4 mg/dL, eGFR 58 mL/min",
    source: "Apex Diagnostics, 18 Jun 2026 \u2014 low print contrast",
    status: "pending",
  },
  {
    id: "v5",
    name: "Handwritten Prescription \u2014 Knee Pain",
    date: "20 Jun 2026",
    doctor: "Dr. Sharma",
    type: "Prescription",
    kind: "prescription",
    organId: "musculo",
    confidence: 0.82,
    maskedText: "Etoricoxib \u2014 [Unreadable dose]",
    text: "Etoricoxib 90mg, once daily",
    source: "Handwritten Rx, 20 Jun 2026 \u2014 dosage partly covered by clinic stamp",
    status: "pending",
  },
  {
    id: "v6",
    name: "Dental Cleaning & Checkup",
    date: "5 Jan 2026",
    doctor: "Dr. Iyer (Dentist)",
    type: "General note",
    kind: "prescription",
    organId: null,
    confidence: 0.98,
    text: "Routine scaling and polishing, no cavities found",
    source: "Bright Smile Dental Clinic, 5 Jan 2026",
    status: "pending",
  },
  {
    id: "v7",
    name: "Skin Mole Check",
    date: "22 Feb 2026",
    doctor: "Dr. Fernandes (Dermatologist)",
    type: "General note",
    kind: "prescription",
    organId: null,
    confidence: 0.99,
    text: "Benign seborrheic keratosis, no action needed, review in 1 year",
    source: "Skin & Care Clinic, 22 Feb 2026",
    status: "pending",
  },
  {
    id: "v8",
    name: "Annual General Checkup",
    date: "10 Jan 2026",
    doctor: "Dr. Naidu (General Physician)",
    type: "General note",
    kind: "lab",
    organId: null,
    confidence: 0.99,
    text: "Weight 78kg, no new concerns, continue current medicines",
    source: "Sunrise Family Clinic, 10 Jan 2026",
    status: "pending",
  },
];

export const calendarItems = [
  { id: "cal1", title: "Cardiology follow-up \u2014 Dr. Rao", date: "4 Aug 2026", type: "Appointment" },
  { id: "cal2", title: "Repeat Creatinine test", date: "18 Aug 2026", type: "Lab reminder" },
  { id: "cal3", title: "Nephrology follow-up \u2014 Dr. Mehta", date: "20 Aug 2026", type: "Appointment" },
  { id: "cal4", title: "Repeat Potassium check", date: "6 Aug 2026", type: "Lab reminder" },
  { id: "cal5", title: "Orthopedics follow-up \u2014 Dr. Sharma", date: "15 Sep 2026", type: "Appointment" },
];

export const emergencyId = {
  bloodGroup: "B+",
  allergies: ["Penicillin"],
  conditions: ["Hypertension", "Early chronic kidney disease", "Knee osteoarthritis"],
  currentMeds: ["Ramipril 5mg", "Spironolactone 25mg", "Etoricoxib 90mg", "Glycomet-GP 1"],
  emergencyContact: { name: "Arjun (Son)", phone: "+91 98xxxxxx21" },
};
