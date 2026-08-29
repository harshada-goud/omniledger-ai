import { useState } from "react";
import { ShieldAlert, AlertTriangle, CheckCircle2, RefreshCw, Zap, ShieldCheck } from "lucide-react";
import { sound } from "../utils/sound";

export default function AiAnomalyRadar({ transactions, onResolveAnomaly }) {
  const [isScanning, setIsScanning] = useState(false);
  const [resolvedAll, setResolvedAll] = useState(false);

  const anomalies = [
    {
      id: "ANOMALY-01",
      title: "JNPT Wharfage Weight Delta Flag",
      severity: "MEDIUM",
      entity: "Apex Global Container Lines",
      amount: 215000,
      variance: 1500,
      description: "Gate-pass container tare weight shows 0.4% discrepancy vs Port Terminal Trust invoice.",
      suggestion: "AI verified weight within permissible ISO tare tolerance. Safe to auto-balance.",
      resolved: resolvedAll,
    },
    {
      id: "ANOMALY-02",
      title: "Round Figure Capital Transfer Verification",
      severity: "LOW",
      entity: "Shilpa Medical Trading Corp",
      amount: 520000,
      variance: 0,
      description: "Institutional contract bulk payment received in exact round figure (₹5,20,000).",
      suggestion: "Verified against Apollo Diagnostics master service agreement contract schedule.",
      resolved: true,
    },
    {
      id: "ANOMALY-03",
      title: "Reefer Electricity Power Tariff Check",
      severity: "LOW",
      entity: "Ashte CFS Logistics Pvt. Ltd.",
      amount: 95000,
      variance: 0,
      description: "Cold storage kilowatt plugin hours matched against MSEDCL smart meter logs.",
      suggestion: "Energy consumption curve matches 48 cold-chain container plugin telemetries.",
      resolved: true,
    },
  ];

  const handleRunAiScan = () => {
    sound.playClick();
    setIsScanning(true);
    setTimeout(() => {
      sound.playSuccess();
      setIsScanning(false);
    }, 1000);
  };

  const handleResolveAllSafe = () => {
    sound.playSuccess();
    setResolvedAll(true);
    onResolveAnomaly("TXN-1006", "AI Anomaly Radar verified ISO tare weight tolerance. Auto-balanced.");
  };

  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-6 sm:p-8 shadow-2xl mb-8 font-mono text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-pink-500/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-bold uppercase tracking-widest mb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>AI Compliance & Anomaly Radar</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Continuous Ledger Threat & Fraud Prevention
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRunAiScan}
            disabled={isScanning}
            className="px-4 py-2.5 rounded-2xl bg-[#140628] border border-pink-500/30 text-pink-300 font-bold hover:border-pink-500 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? "animate-spin" : ""}`} />
            <span>{isScanning ? "SCANNING LEDGER..." : "RUN RADAR SCAN"}</span>
          </button>

          {!resolvedAll && (
            <button
              onClick={handleResolveAllSafe}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>AUTO-RESOLVE SAFE (1)</span>
            </button>
          )}
        </div>
      </div>

      {/* Anomaly Cards Grid */}
      <div className="space-y-3">
        {anomalies.map((item) => (
          <div
            key={item.id}
            className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              item.resolved
                ? "bg-[#100520] border-emerald-500/30"
                : "bg-[#1a0733] border-rose-500/40 shadow-lg"
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  item.severity === "MEDIUM"
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                    : "bg-purple-950 text-purple-300"
                }`}>
                  {item.severity} RISK
                </span>
                <h4 className="text-sm font-bold text-white">{item.title}</h4>
                <span className="text-purple-300 text-[11px]">({item.entity})</span>
              </div>
              <p className="text-purple-300/80 text-[11px]">{item.description}</p>
              <p className="text-emerald-400 text-[10px] flex items-center gap-1 pt-0.5">
                <CheckCircle2 className="w-3 h-3" />
                <span>{item.suggestion}</span>
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="font-bold text-white text-sm">₹{item.amount.toLocaleString()}</span>
              <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                item.resolved
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                  : "bg-rose-500/15 text-rose-400 border border-rose-500/30"
              }`}>
                {item.resolved ? "✔ VERIFIED SAFE" : "⚠ ACTION REQUIRED"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
