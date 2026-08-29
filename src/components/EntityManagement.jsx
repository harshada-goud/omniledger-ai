import { useState } from "react";
import { Building2, Plus, DollarSign, MapPin, ShieldCheck, ArrowRight, CheckCircle } from "lucide-react";
import { sound } from "../utils/sound";

export default function EntityManagement({
  entities,
  transactions,
  selectedEntity,
  setSelectedEntity,
  onOpenAddEntity,
}) {
  const entityStats = entities.filter((e) => e.id !== "ALL").map((ent) => {
    const entTxns = transactions.filter((t) => t.entity === ent.id);
    const rev = entTxns.reduce((sum, t) => sum + (t.credit || 0), 0);
    const exp = entTxns.reduce((sum, t) => sum + (t.debit || 0), 0);
    const varianceCount = entTxns.filter((t) => !t.matched || t.status === "PENDING_AUDIT").length;
    return {
      ...ent,
      txnCount: entTxns.length,
      revenue: rev,
      expense: exp,
      netSurplus: rev - exp,
      varianceCount,
    };
  });

  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-6 sm:p-8 shadow-2xl mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-pink-500/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 font-mono text-xs font-bold uppercase tracking-widest mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>Corporate Multi-Entity Directory</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Registered Subsidiaries & Operational Units ({entityStats.length})
          </h2>
        </div>

        <button
          onClick={() => {
            sound.playClick();
            onOpenAddEntity();
          }}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-mono text-xs font-bold shadow-[0_0_20px_rgba(236,72,153,0.35)] transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>ADD NEW ENTITY</span>
        </button>
      </div>

      {/* Grid of Entity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 font-mono text-xs">
        {entityStats.map((ent) => {
          const isSelected = selectedEntity === ent.id;
          return (
            <div
              key={ent.id}
              onClick={() => {
                sound.playClick();
                setSelectedEntity(ent.id);
              }}
              className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 group ${
                isSelected
                  ? "bg-gradient-to-br from-pink-500/20 to-purple-900/40 border-pink-500 shadow-[0_0_25px_rgba(236,72,153,0.3)]"
                  : "bg-[#140628] border-pink-500/20 hover:border-pink-500/50 hover:bg-[#1a0833]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded-md bg-purple-950 border border-purple-800 text-[10px] text-pink-300 font-bold">
                    {ent.code}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      ent.varianceCount === 0
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                        : "bg-rose-500/10 text-rose-400 border border-rose-500/30"
                    }`}
                  >
                    {ent.varianceCount === 0 ? "✔ 100% BALANCED" : `⚠ ${ent.varianceCount} VARIANCES`}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-pink-400 transition-colors">
                  {ent.name}
                </h3>

                <p className="text-[11px] text-purple-300/80 flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-pink-400" />
                  <span>{ent.location || "Navi Mumbai, Maharashtra"}</span>
                </p>
              </div>

              {/* Financial Snapshot */}
              <div className="p-3 rounded-xl bg-[#18072e] border border-pink-500/10 space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-purple-300">Ledger Postings:</span>
                  <span className="text-white font-bold">{ent.txnCount} Transactions</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-300">Revenue Inflow:</span>
                  <span className="text-emerald-400 font-bold">₹{ent.revenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-300">Operating Expenses:</span>
                  <span className="text-rose-400 font-bold">₹{ent.expense.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-purple-900/60 pt-1">
                  <span className="text-purple-300">Net Surplus (PAT):</span>
                  <span className="text-pink-400 font-bold">₹{ent.netSurplus.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-purple-400 pt-1 border-t border-purple-900/40">
                <span>Domain: {ent.domain || "Logistics"}</span>
                <span className="text-pink-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  {isSelected ? "ACTIVE VIEW" : "SELECT ENTITY →"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
