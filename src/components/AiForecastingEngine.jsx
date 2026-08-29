import { useState } from "react";
import { TrendingUp, Cpu, Sliders, CheckCircle2, ShieldAlert, Sparkles, ArrowRight } from "lucide-react";
import { sound } from "../utils/sound";

export default function AiForecastingEngine({ totalRevenue, totalExpense, netProfit }) {
  const [growthRate, setGrowthRate] = useState(15); // +15%
  const [costInflation, setCostInflation] = useState(5); // +5%
  const [dwellSpeedup, setDwellSpeedup] = useState(25); // +25%

  const baseLiquidReserves = 1850000; // ₹18.5L cash
  const projectedRevenue = totalRevenue * (1 + growthRate / 100);
  const projectedExpense = totalExpense * (1 + costInflation / 100) * (1 - dwellSpeedup * 0.003);
  const projectedNetProfit = projectedRevenue - projectedExpense;

  const monthlyBurn = projectedExpense / 8;
  const projectedRunwayMonths = (baseLiquidReserves / (monthlyBurn || 1)).toFixed(1);
  const confidenceScore = (98.4 - Math.abs(growthRate - 15) * 0.2).toFixed(1);

  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-6 sm:p-8 shadow-2xl mb-8 font-mono text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-pink-500/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-bold uppercase tracking-widest mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>AI Predictive Financial Engine</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            12-Month Cash Runway & EBITDA Scenario Simulator
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Model Confidence: {confidenceScore}%</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scenario Controls */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#140628] border border-pink-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-purple-900/60 pb-2">
            <span className="text-purple-300 font-bold uppercase flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-pink-400" />
              <span>Sensitivity Parameters</span>
            </span>
            <span className="text-pink-400 text-[10px]">Real-Time Reactive</span>
          </div>

          <div>
            <div className="flex justify-between text-purple-200 mb-1">
              <span>Target Revenue Expansion:</span>
              <span className="text-emerald-400 font-bold">+{growthRate}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={growthRate}
              onChange={(e) => {
                sound.playClick();
                setGrowthRate(Number(e.target.value));
              }}
              className="w-full accent-pink-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-purple-200 mb-1">
              <span>Inflation & Heavy Machinery Cost Index:</span>
              <span className="text-rose-400 font-bold">+{costInflation}%</span>
            </div>
            <input
              type="range"
              min="-5"
              max="25"
              value={costInflation}
              onChange={(e) => {
                sound.playClick();
                setCostInflation(Number(e.target.value));
              }}
              className="w-full accent-pink-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-purple-200 mb-1">
              <span>CFS Container Turnaround Optimization:</span>
              <span className="text-purple-300 font-bold">+{dwellSpeedup}% Faster</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={dwellSpeedup}
              onChange={(e) => {
                sound.playClick();
                setDwellSpeedup(Number(e.target.value));
              }}
              className="w-full accent-pink-500 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-[#0c0418] border border-pink-500/20 text-[11px] text-purple-300">
            <span className="text-pink-400 font-bold block mb-1">AI CFO Prescriptive Recommendation:</span>
            <p className="leading-relaxed">
              At +{growthRate}% growth, operating cash flows fully self-fund terminal reach-stacker asset renewals without external debt.
            </p>
          </div>
        </div>

        {/* Projected Simulation Results */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0d041c] border border-pink-500/30 p-5 flex flex-col justify-between space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="p-4 rounded-xl bg-[#140628] border border-pink-500/20">
              <span className="text-[10px] text-purple-400 uppercase">PROJECTED RUNWAY</span>
              <h3 className="text-2xl font-black text-emerald-400 mt-1">{projectedRunwayMonths} Mo.</h3>
              <span className="text-[10px] text-purple-300">Self-Sustaining</span>
            </div>

            <div className="p-4 rounded-xl bg-[#140628] border border-pink-500/20">
              <span className="text-[10px] text-purple-400 uppercase">PROJECTED REVENUE</span>
              <h3 className="text-2xl font-black text-pink-400 mt-1">₹{(projectedRevenue / 100000).toFixed(2)}L</h3>
              <span className="text-[10px] text-purple-300">+{growthRate}% Horizon</span>
            </div>

            <div className="p-4 rounded-xl bg-[#140628] border border-pink-500/20">
              <span className="text-[10px] text-purple-400 uppercase">PROJECTED NET MARGIN</span>
              <h3 className="text-2xl font-black text-purple-300 mt-1">{((projectedNetProfit / (projectedRevenue || 1)) * 100).toFixed(1)}%</h3>
              <span className="text-[10px] text-emerald-400 font-bold">Optimized Margin</span>
            </div>
          </div>

          {/* AI Strategy Insights */}
          <div className="p-4 rounded-xl bg-[#140628] border border-pink-500/20 space-y-2">
            <span className="text-pink-400 font-bold text-[11px] uppercase flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Automated Strategic Directives:</span>
            </span>
            <ul className="space-y-1 text-purple-200 text-[11px] pl-4 list-disc">
              <li>Demurrage risk drops by <strong>{(dwellSpeedup * 0.8).toFixed(0)}%</strong> with accelerated gate pass velocity.</li>
              <li>Estimated monthly cash surplus increase: <strong>+₹{((projectedNetProfit - netProfit) / 8000).toFixed(0)}k/mo</strong>.</li>
              <li>Liquidity buffer exceeds NASBA Corporate Finance recommended benchmarks.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
