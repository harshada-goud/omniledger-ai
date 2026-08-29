import { useState } from "react";
import { TrendingUp, BarChart3, PieChart, Activity } from "lucide-react";
import { MONTHLY_TRENDS, ENTITIES } from "../data/mockData";

export default function AnalyticsCharts({ transactions }) {
  const [activeChart, setActiveChart] = useState("TRENDS"); // 'TRENDS' | 'ENTITIES' | 'CATEGORIES'

  // Entity breakdown
  const entityTotals = ENTITIES.filter((e) => e.id !== "ALL").map((ent) => {
    const entTxns = transactions.filter((t) => t.entity === ent.id);
    const rev = entTxns.reduce((acc, t) => acc + (t.credit || 0), 0);
    const exp = entTxns.reduce((acc, t) => acc + (t.debit || 0), 0);
    return {
      name: ent.name,
      code: ent.code,
      revenue: rev,
      expense: exp,
      profit: rev - exp,
    };
  });

  const totalRevAll = entityTotals.reduce((acc, e) => acc + e.revenue, 0) || 1;

  // Max value for bar scaling
  const maxMonthRev = Math.max(...MONTHLY_TRENDS.map((m) => m.revenue));

  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-6 sm:p-8 shadow-2xl mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-pink-500/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 font-mono text-xs font-bold uppercase tracking-widest mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Financial Telemetry & Variance Analytics</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Revenue Velocity & Entity Profitability Curves
          </h2>
        </div>

        {/* Chart View Toggle */}
        <div className="flex items-center gap-1 bg-[#140628] border border-pink-500/30 rounded-2xl p-1 text-xs font-mono">
          <button
            onClick={() => setActiveChart("TRENDS")}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeChart === "TRENDS"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold"
                : "text-purple-300 hover:text-white"
            }`}
          >
            Monthly Trends
          </button>
          <button
            onClick={() => setActiveChart("ENTITIES")}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeChart === "ENTITIES"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold"
                : "text-purple-300 hover:text-white"
            }`}
          >
            Entity Matrix
          </button>
        </div>
      </div>

      {activeChart === "TRENDS" ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-purple-300">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-400"></span>
                <span>Revenue Inflow</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-purple-600"></span>
                <span>Operating Expense</span>
              </span>
            </div>
            <span className="text-[11px] text-emerald-400 font-bold">
              ● 8-Month YTD Operating Surplus: +46.8%
            </span>
          </div>

          {/* Bar Chart Visualization */}
          <div className="h-64 flex items-end justify-between gap-2 sm:gap-4 pt-6 pb-2 px-2 border-b border-pink-500/20">
            {MONTHLY_TRENDS.map((m, idx) => {
              const revHeight = (m.revenue / maxMonthRev) * 100;
              const expHeight = (m.expenses / maxMonthRev) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="w-full flex items-end justify-center gap-1 h-full">
                    {/* Revenue Bar */}
                    <div
                      style={{ height: `${revHeight}%` }}
                      className="w-full max-w-[20px] rounded-t-lg bg-gradient-to-t from-pink-600 to-rose-400 transition-all duration-500 group-hover:brightness-125 relative shadow-[0_0_10px_rgba(236,72,153,0.3)]"
                    >
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 bg-[#18072e] border border-pink-500 text-[9px] font-mono text-white px-2 py-0.5 rounded shadow-lg whitespace-nowrap z-20 pointer-events-none">
                        ₹{(m.revenue / 100000).toFixed(1)}L
                      </div>
                    </div>

                    {/* Expense Bar */}
                    <div
                      style={{ height: `${expHeight}%` }}
                      className="w-full max-w-[20px] rounded-t-lg bg-gradient-to-t from-purple-800 to-purple-500 transition-all duration-500 group-hover:brightness-125 relative"
                    >
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 bg-[#18072e] border border-purple-500 text-[9px] font-mono text-white px-2 py-0.5 rounded shadow-lg whitespace-nowrap z-20 pointer-events-none">
                        ₹{(m.expenses / 100000).toFixed(1)}L
                      </div>
                    </div>
                  </div>

                  <span className="font-mono text-[10px] text-purple-300 font-bold group-hover:text-pink-400">
                    {m.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {entityTotals.map((ent, i) => {
            const share = ((ent.revenue / totalRevAll) * 100).toFixed(1);
            return (
              <div
                key={i}
                className="p-5 rounded-2xl bg-[#140628] border border-pink-500/20 space-y-3 font-mono text-xs"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-purple-400 uppercase">{ent.code}</span>
                    <h4 className="text-sm font-bold text-white">{ent.name}</h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 font-bold text-[11px]">
                    {share}% Share
                  </span>
                </div>

                <div className="space-y-1 text-purple-200">
                  <div className="flex justify-between">
                    <span>Gross Revenue:</span>
                    <span className="text-emerald-400 font-bold">₹{ent.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Operating Expenses:</span>
                    <span className="text-rose-400 font-bold">₹{ent.expense.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t border-purple-900/60 pt-1">
                    <span>Net Entity Surplus:</span>
                    <span className="text-pink-400 font-bold">₹{ent.profit.toLocaleString()}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-purple-950 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${share}%` }}
                    className="h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full"
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
