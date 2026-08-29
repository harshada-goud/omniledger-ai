import { useState, useEffect } from "react";
import {
  FileSpreadsheet,
  Building2,
  CheckCircle,
  RefreshCw,
  Download,
  Upload,
  History,
  Plus,
  Volume2,
  VolumeX,
  Sparkles,
} from "lucide-react";
import { sound } from "../utils/sound";

export default function Navbar({
  entities,
  selectedEntity,
  setSelectedEntity,
  onRunReconciliation,
  isReconciling,
  onExportCSV,
  onOpenAuditLogs,
  onOpenImport,
  onOpenAddEntity,
  onOpenAiCopilot,
  reconciledCount,
  totalCount,
}) {
  const [time, setTime] = useState("");
  const [isAudioMuted, setIsAudioMuted] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAudioToggle = () => {
    const isMuted = sound.playToggle();
    setIsAudioMuted(isMuted);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#041911]/90 backdrop-blur-2xl border-b border-emerald-500/25 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xl">
      {/* Brand & Telemetry */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-700 p-0.5 shadow-[0_0_20px_rgba(16,185,129,0.5)] flex items-center justify-center">
          <div className="w-full h-full bg-[#031c13] rounded-[14px] flex items-center justify-center">
            <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base sm:text-lg font-black text-white tracking-tight flex items-center gap-1.5">
              OmniLedger <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">AI</span>
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[10px] font-bold">
              MOS MASTER // GENERAL LEDGER
            </span>
          </div>
          <p className="text-[10px] font-mono text-emerald-300/80 flex items-center gap-2">
            <span>● 3-WAY AUTO-RECONCILIATION</span>
            <span>•</span>
            <span>{time}</span>
          </p>
        </div>
      </div>

      {/* Entity Selector Filter + Quick Add Entity Trigger */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 bg-[#05261b] border border-emerald-500/30 rounded-2xl px-3 py-1.5 shadow-sm">
          <Building2 className="w-4 h-4 text-emerald-400" />
          <select
            value={selectedEntity}
            onChange={(e) => {
              sound.playClick();
              setSelectedEntity(e.target.value);
            }}
            className="bg-transparent text-xs font-mono font-bold text-emerald-100 outline-none cursor-pointer pr-2"
          >
            {entities.map((ent) => (
              <option key={ent.id} value={ent.id} className="bg-[#05261b] text-white">
                {ent.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => {
            sound.playClick();
            onOpenAddEntity();
          }}
          className="p-2 rounded-xl bg-[#05261b] hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 hover:text-white transition-colors cursor-pointer"
          title="Register New Corporate Entity"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Action Tools */}
      <div className="flex flex-wrap items-center gap-2">
        {/* AI Copilot Trigger */}
        <button
          onClick={() => {
            sound.playClick();
            onOpenAiCopilot();
          }}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-600/20 hover:from-emerald-500/30 hover:to-teal-600/30 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold transition-all cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.3)]"
          title="Open AI Copilot"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span>AI COPILOT</span>
        </button>

        {/* Audio Toggle */}
        <button
          onClick={handleAudioToggle}
          className="p-2 rounded-xl bg-[#05261b] hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-200 hover:text-emerald-300 transition-colors cursor-pointer"
          title={isAudioMuted ? "Enable Sound" : "Mute Sound"}
        >
          {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {/* Audit Logs */}
        <button
          onClick={() => {
            sound.playClick();
            onOpenAuditLogs();
          }}
          className="p-2 rounded-xl bg-[#05261b] hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-200 hover:text-emerald-300 transition-colors cursor-pointer"
          title="View Audit Trail & Exceptions"
        >
          <History className="w-4 h-4" />
        </button>

        {/* Import Batch Data */}
        <button
          onClick={() => {
            sound.playClick();
            onOpenImport();
          }}
          className="p-2 rounded-xl bg-[#05261b] hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-200 hover:text-emerald-300 transition-colors cursor-pointer"
          title="Import Bank Feed CSV"
        >
          <Upload className="w-4 h-4" />
        </button>

        {/* Export CSV */}
        <button
          onClick={() => {
            sound.playClick();
            onExportCSV();
          }}
          className="p-2 rounded-xl bg-[#05261b] hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-200 hover:text-emerald-300 transition-colors cursor-pointer"
          title="Export Reconciled General Ledger (.csv)"
        >
          <Download className="w-4 h-4" />
        </button>

        {/* Run Auto-Reconciliation Button */}
        <button
          onClick={() => {
            sound.playClick();
            onRunReconciliation();
          }}
          disabled={isReconciling}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-mono text-xs font-bold shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isReconciling ? "animate-spin" : ""}`} />
          <span>{isReconciling ? "RECONCILING..." : "AUTO-RECONCILE"}</span>
        </button>
      </div>
    </header>
  );
}
