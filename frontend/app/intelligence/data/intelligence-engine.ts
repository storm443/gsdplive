
import { Brain, Activity, ShieldCheck, Database, Network } from "lucide-react";

// Updated to strict user list
export const DISEASE_MODELS = [
  { 
    name: "HemoGuard AI®", 
    description: "Sickle Cell Risk Modeling", 
    category: "Hematologic",
    status: "Operational" 
  },
  { 
    name: "ThalGuard AI®", 
    description: "Hemoglobin Disorder Analytics", 
    category: "Hematologic",
    status: "Operational" 
  },
  { 
    name: "HyperWatch AI®", 
    description: "Hypertension Forecasting", 
    category: "Cardiometabolic",
    status: "Operational" 
  },
  { 
    name: "GlucoTrack AI®", 
    description: "Metabolic Activation Monitoring", 
    category: "Metabolic",
    status: "Operational" 
  },
  { 
    name: "MammoScan AI®", 
    description: "Breast Oncology Detection", 
    category: "Oncologic",
    status: "Operational" 
  },
  { 
    name: "NeuroGuard AI®", 
    description: "Neurodegenerative Modeling", 
    category: "Neurodegenerative",
    status: "Operational" 
  },
];

export const PIPELINE_STEPS = [
  {
    id: 1,
    title: "Multimodal Data Ingestion",
    description: "Aggregation of genomics, EHR, lifestyle telemetry, and real-time biomarkers.",
    icon: Database,
  },
  {
    id: 2,
    title: "AI Risk Modeling",
    description: "Ensemble ML classifiers and survival analytics processing raw signals.",
    icon: Brain,
  },
  {
    id: 3,
    title: "Feature Fusion",
    description: "Synthesis of polygenic scores with clinical and behavioral vectors.",
    icon: Network,
  },
  {
    id: 4,
    title: "Risk Stratification",
    description: "Calculation of lifetime risk percentage and short-term onset probability.",
    icon: ShieldCheck,
  },
  {
    id: 5,
    title: "Preventative Output",
    description: "Generation of precise screening windows and intervention protocols.",
    icon: Activity,
  },
];

export const BENCHMARK_DATA = {
  predictiveAccuracy: "99.4%",
  recallSensitivity: "98.2%",
  falseNegativeRisk: "< 0.5%",
  calibrationSource: "Continuous Retraining Loop",
  subgroups: [
    { name: "Pediatric", score: 99.1 },
    { name: "Geriatric", score: 98.8 },
    { name: "Immunocompromised", score: 97.5 },
  ]
};

export const CLINICAL_ACTIONS = [
  {
    type: "Screening",
    input: "Elevated Polygenic Score (>90th percentile)",
    output: "Initiate bi-annual MRI surveillance starting age 30.",
    confidence: "High",
  },
  {
    type: "Lifestyle",
    input: "Metabolic Syndrome Markers Present",
    output: "Prescribe specific caloric restriction & resistance training protocol.",
    confidence: "Very High",
  },
  {
    type: "Monitoring",
    input: "Viral Load Fluctuation Detected",
    output: "Increase testing frequency to weekly until stabilization.",
    confidence: "High",
  },
  {
    type: "Preventative Therapy",
    input: "Pre-Symptomatic Autoimmune Antibodies",
    output: "Evaluate for prophylactic immunosuppression (Low Dose).",
    confidence: "Moderate",
  }
];

export const DEPLOYMENT_PARTNERS = [
  {
    type: "Hospitals",
    focus: "Early risk stratification & screening optimization",
    icon: "🏥",
  },
  {
    type: "National Health Systems",
    focus: "Population-scale disease forecasting & resource planning",
    icon: "🏛️",
  },
  {
    type: "Pharmaceutical Research",
    focus: "Trial cohort enrichment & novel target discovery",
    icon: "💊",
  },
];
