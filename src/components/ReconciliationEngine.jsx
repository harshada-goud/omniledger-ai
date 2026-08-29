import { useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Zap,
  ArrowRight,
  ShieldAlert,
  Database,
  Building,
  Check,
  Code,
} from "lucide-react";

export default function ReconciliationEngine({
  transactions,
  onResolveTransaction,
  isReconciling,
  onRunReconciliation,
}) {
  const [selectedTxn, setSelectedTxn] = useState(null);
  const [adjustNote, setAdjustNote] = useState("");

  const pendingTxns = transactions.filter((t) => !t.matched || t.status === "PENDING_AUDIT");
  const reconciledTxns = transactions.filter((t) => t.matched && t.status === "RECONCILED");

  const handleResolve = (txn) => {
    onResolveTransaction(txn.id, adjustNote || "Variance investigated and approved by Finance Lead.");
    setSelectedTxn(null);
    setAdjustNote("");
  };

  return (
    <div className="mb-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-6 sm:p-8 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-pink-500/20 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 font-mono text-xs font-bold uppercase tracking-widest mb-2">
            <Zap className="w-3.5 h-3.5" />
            <span>AI Automated 3-Way Matching Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Multi-Entity Ledger Cross-Validation
          </h2>
          <p className="text-sm font-mono text-purple-200/80 mt-1">
            Reconciles Bank Statements, Vendor Invoices & CFS Gate Passes using nested SUMIFS / INDEX-MATCH rules.
          </p>
        </div>

        <button
          onClick={onRunReconciliation}
          disabled={isReconciling}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-mono text-xs font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all cursor-pointer shrink-0"
        >
          {isReconciling ? "RUNNING MATCH ALGORITHM..." : "EXECUTE SUMIFS AUDIT"}
        </button>
      </div>

      {/* 3-Way Pipeline Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-purple-400 uppercase">STREAM 01</span>
            <h4 className="text-sm font-bold text-white">Bank Feed (RTGS/NEFT)</h4>
            <span className="text-xs text-emerald-400 font-mono">100% Ingested</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-purple-400 uppercase">STREAM 02</span>
            <h4 className="text-sm font-bold text-white">CFS Gate Pass & POs</h4>
            <span className="text-xs text-emerald-400 font-mono">4,000+ Units Monitored</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-purple-400 uppercase">STREAM 03</span>
            <h4 className="text-sm font-bold text-white">Consolidated GL Balance</h4>
            <span className="text-xs text-pink-400 font-mono">Zero-Variance Target</span>
          </div>
        </div>
      </div>

      {/* Exception & Discrepancy Box */}
      {pendingTxns.length > 0 ? (
        <div className="p-5 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>{pendingTxns.length} Reconciliation Exceptions Detected</span>
            </div>
            <span className="font-mono text-xs text-rose-300">Action Required</span>
          </div>

          <div className="space-y-2">
            {pendingTxns.map((txn) => (
              <div
                key={txn.id}
                className="p-3.5 rounded-xl bg-[#18072e] border border-rose-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-rose-400 font-bold">{txn.id}</span>
                    <span className="text-white font-bold">{txn.entityName}</span>
                    <span className="text-purple-300">({txn.counterparty})</span>
                  </div>
                  <p className="text-purple-300/80 text-[11px] mt-0.5">{txn.notes}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-rose-400 font-bold">Variance: ₹{txn.variance.toLocaleString()}</span>
                  <button
                    onClick={() => handleResolve(txn)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Authorize & Match</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-emerald-400 font-mono text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span className="font-bold">ALL ENTITIES 100% RECONCILED. ZERO AUDIT VARIANCES FOUND.</span>
          </div>
          <span className="text-[10px] bg-emerald-500/20 px-2.5 py-1 rounded-full border border-emerald-500/40">
            AUDIT CERTIFIED (MOS MASTER)
          </span>
        </div>
      )}
    </div>
  );
}
