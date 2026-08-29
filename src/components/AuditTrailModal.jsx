import { History, ShieldCheck, User, Clock, CheckCircle2, X } from "lucide-react";

export default function AuditTrailModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const logs = [
    {
      time: "2026-08-29 13:48:12",
      user: "Harshada Hariom Goud [Lead]",
      action: "Executed 3-Way Auto-Reconciliation Algorithm (SUMIFS)",
      details: "Reconciled 12 multi-entity transactions with zero variance discrepancy.",
      status: "SUCCESS",
    },
    {
      time: "2026-08-29 13:45:04",
      user: "Harshada Hariom Goud [Lead]",
      action: "Authorized JNPT Port Wharfage Tonnage Variance (₹1,500)",
      details: "Matched Gate-pass pass slip #GP-8891 against GL direct operating expense.",
      status: "APPROVED",
    },
    {
      time: "2026-08-29 12:30:19",
      user: "System Daemon (OmniLedger AI)",
      action: "Ingested GSTR-2B Input Tax Credit Feed",
      details: "Matched 100% of vendor invoices against GST portal ledger.",
      status: "VERIFIED",
    },
    {
      time: "2026-08-29 11:15:00",
      user: "System Daemon (OmniLedger AI)",
      action: "Double-Entry Balance Sheet Equation Assertion",
      details: "Assets (₹1.88 Cr) = Liabilities (₹0.56 Cr) + Equity (₹1.32 Cr) Verified.",
      status: "BALANCED",
    },
  ];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#140828] border border-pink-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4 font-mono text-xs"
      >
        <div className="flex items-center justify-between border-b border-pink-500/20 pb-3">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-pink-400" />
            <h3 className="text-base font-bold text-white uppercase">
              Financial Audit Trail & Immutable Log
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-900 flex items-center justify-center text-purple-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {logs.map((log, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#1a0733] border border-pink-500/20 space-y-1.5"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-pink-400 font-bold flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  {log.user}
                </span>
                <span className="text-purple-400 flex items-center gap-1 text-[10px]">
                  <Clock className="w-3 h-3" />
                  {log.time}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white">{log.action}</h4>
              <p className="text-purple-300/80 text-[11px]">{log.details}</p>
              <div className="pt-1">
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> {log.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
