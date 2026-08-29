import { X, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Database, Building2, FileSpreadsheet } from "lucide-react";
import { sound } from "../utils/sound";

export default function TransactionDetailModal({ txn, isOpen, onClose, onResolve }) {
  if (!isOpen || !txn) return null;

  const isMatched = txn.matched && txn.status === "RECONCILED";

  const handleResolveClick = () => {
    sound.playSuccess();
    onResolve(txn.id, "Variance manually audited and matched against gate-pass records.");
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#140828] border border-pink-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 font-mono text-xs"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-pink-500/20 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-pink-400 font-bold">{txn.id}</span>
              <span className="text-white font-bold text-sm">// {txn.refNo}</span>
            </div>
            <p className="text-[11px] text-purple-300">{txn.entityName} — {txn.accountHead}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-900 flex items-center justify-center text-purple-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Way Split Comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Stream 1 */}
          <div className="p-4 rounded-2xl bg-[#1a0733] border border-pink-500/20 space-y-2">
            <div className="flex items-center gap-1.5 text-purple-400 text-[10px] uppercase font-bold">
              <Database className="w-3.5 h-3.5 text-pink-400" />
              <span>01. Bank Statement</span>
            </div>
            <div className="text-sm font-bold text-white">
              ₹{(txn.credit || txn.debit).toLocaleString()}
            </div>
            <p className="text-[10px] text-purple-300/70">{txn.bankRef}</p>
            <span className="text-[10px] text-emerald-400 font-bold">✔ Bank Cleared</span>
          </div>

          {/* Stream 2 */}
          <div className="p-4 rounded-2xl bg-[#1a0733] border border-pink-500/20 space-y-2">
            <div className="flex items-center gap-1.5 text-purple-400 text-[10px] uppercase font-bold">
              <Building2 className="w-3.5 h-3.5 text-purple-400" />
              <span>02. PO / Gate Pass</span>
            </div>
            <div className="text-sm font-bold text-white">
              ₹{((txn.credit || txn.debit) - (txn.variance || 0)).toLocaleString()}
            </div>
            <p className="text-[10px] text-purple-300/70">CFS Slip Validated</p>
            <span className={txn.variance > 0 ? "text-[10px] text-rose-400 font-bold" : "text-[10px] text-emerald-400 font-bold"}>
              {txn.variance > 0 ? `⚠ Diff: ₹${txn.variance}` : "✔ Matched"}
            </span>
          </div>

          {/* Stream 3 */}
          <div className="p-4 rounded-2xl bg-[#1a0733] border border-pink-500/20 space-y-2">
            <div className="flex items-center gap-1.5 text-purple-400 text-[10px] uppercase font-bold">
              <FileSpreadsheet className="w-3.5 h-3.5 text-teal-400" />
              <span>03. General Ledger</span>
            </div>
            <div className="text-sm font-bold text-white">
              ₹{(txn.credit || txn.debit).toLocaleString()}
            </div>
            <p className="text-[10px] text-purple-300/70">{txn.category}</p>
            <span className="text-[10px] text-pink-400 font-bold">● Double-Entry Logged</span>
          </div>
        </div>

        {/* GST & Tax Details */}
        <div className="p-4 rounded-2xl bg-[#18072e] border border-pink-500/20 space-y-2">
          <span className="text-purple-400 font-bold text-[10px] uppercase">Tax & Compliance Audit Note:</span>
          <p className="text-purple-200 text-xs leading-relaxed">{txn.notes}</p>
          <div className="flex justify-between items-center pt-2 border-t border-purple-900/60 text-[11px]">
            <span>GST Classification: <strong className="text-pink-400">{txn.gstType}</strong></span>
            <span>Tax Amount: <strong className="text-emerald-400">₹{txn.gstAmount.toLocaleString()}</strong></span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2">
          <span
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
              isMatched
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                : "bg-rose-500/10 text-rose-400 border border-rose-500/30"
            }`}
          >
            {isMatched ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
            <span>{isMatched ? "Zero Variance Reconciled" : "Pending Audit Resolution"}</span>
          </span>

          {!isMatched && (
            <button
              onClick={handleResolveClick}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-bold transition-all cursor-pointer shadow-md"
            >
              Authorize & Balance Entry
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
