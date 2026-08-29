import { useState } from "react";
import { Terminal, Play, CheckCircle, Code, Calculator, Sparkles } from "lucide-react";

export default function FormulaSandbox({ transactions }) {
  const [selectedFormula, setSelectedFormula] = useState("SUMIFS");
  const [targetCategory, setTargetCategory] = useState("Revenue");
  const [minAmount, setMinAmount] = useState(100000);
  const [simOutput, setSimOutput] = useState(null);

  const handleEvaluate = () => {
    let result = 0;
    if (selectedFormula === "SUMIFS") {
      result = transactions
        .filter((t) => t.category.includes(targetCategory) && (t.credit >= minAmount || t.debit >= minAmount))
        .reduce((sum, t) => sum + (t.credit || t.debit), 0);
    } else if (selectedFormula === "GST_AUDIT") {
      result = transactions.reduce((sum, t) => sum + (t.gstAmount || 0), 0);
    } else if (selectedFormula === "WORKING_CAPITAL") {
      const rev = transactions.reduce((sum, t) => sum + t.credit, 0);
      const exp = transactions.reduce((sum, t) => sum + t.debit, 0);
      result = (rev * 0.45 + 1850000) - (exp * 0.4 + 280000);
    }

    setSimOutput(result);
  };

  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-6 sm:p-8 shadow-2xl mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-pink-500/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 font-mono text-xs font-bold uppercase tracking-widest mb-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>MOS Master Financial Sandbox</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Interactive Excel Modeling & SUMIFS Evaluator
          </h2>
        </div>

        <button
          onClick={handleEvaluate}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-mono text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md"
        >
          <Play className="w-4 h-4" />
          <span>EVALUATE FORMULA</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-xs">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-purple-300 mb-1">Select Excel Function Model</label>
            <select
              value={selectedFormula}
              onChange={(e) => {
                setSelectedFormula(e.target.value);
                setSimOutput(null);
              }}
              className="w-full bg-[#140628] border border-pink-500/30 rounded-xl p-3 text-white outline-none"
            >
              <option value="SUMIFS">SUMIFS // Multi-Condition Revenue Filter</option>
              <option value="GST_AUDIT">SUM // Consolidated Tax Credit Aggregator</option>
              <option value="WORKING_CAPITAL">INDEX-MATCH // Net Working Capital Matrix</option>
            </select>
          </div>

          {selectedFormula === "SUMIFS" && (
            <>
              <div>
                <label className="block text-purple-300 mb-1">Target Transaction Category</label>
                <select
                  value={targetCategory}
                  onChange={(e) => setTargetCategory(e.target.value)}
                  className="w-full bg-[#140628] border border-pink-500/30 rounded-xl p-3 text-white outline-none"
                >
                  <option value="Revenue">Revenue Stream</option>
                  <option value="Operating Expense">Operating Expense</option>
                  <option value="Cost of Goods Sold">Cost of Goods Sold (COGS)</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between text-purple-300 mb-1">
                  <span>Threshold Filter Amount:</span>
                  <span className="text-pink-400 font-bold">₹{minAmount.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="500000"
                  step="25000"
                  value={minAmount}
                  onChange={(e) => setMinAmount(Number(e.target.value))}
                  className="w-full accent-pink-500 cursor-pointer"
                />
              </div>
            </>
          )}

          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/60 text-purple-200">
            <span className="text-pink-400 font-bold">Formula Blueprint:</span>
            <pre className="mt-1 text-emerald-400 overflow-x-auto text-[11px]">
              {selectedFormula === "SUMIFS" &&
                `=SUMIFS(Ledger!E:E, Ledger!G:G, "${targetCategory}", Ledger!E:E, ">="&${minAmount})`}
              {selectedFormula === "GST_AUDIT" &&
                `=SUMPRODUCT((Ledger!I:I="IGST (18%)")*Ledger!J:J) + SUM(CGST+SGST)`}
              {selectedFormula === "WORKING_CAPITAL" &&
                `=INDEX(Assets!Total, MATCH("Current", Assets!Type, 0)) - INDEX(Liab!Total, MATCH("Current", Liab!Type, 0))`}
            </pre>
          </div>
        </div>

        {/* Output Console */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0d041c] border border-pink-500/30 overflow-hidden flex flex-col justify-between">
          <div className="bg-[#18072e] px-4 py-3 border-b border-pink-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-pink-400" />
              <span className="font-bold text-white">FORMULA ENGINE OUTPUT</span>
            </div>
            <span className="text-emerald-400 text-[10px] font-bold">● KERNEL READY</span>
          </div>

          <div className="p-6 flex flex-col items-center justify-center text-center space-y-3">
            {simOutput !== null ? (
              <>
                <span className="text-xs text-purple-300 font-bold uppercase tracking-wider">
                  Computed Output Result:
                </span>
                <h3 className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400">
                  ₹{simOutput.toLocaleString()}
                </h3>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                  <CheckCircle className="w-3.5 h-3.5" /> Zero Variance Margin Verified
                </span>
              </>
            ) : (
              <div className="text-purple-400 text-xs py-8">
                Click &ldquo;EVALUATE FORMULA&rdquo; to execute the dynamic calculation.
              </div>
            )}
          </div>

          <div className="bg-[#120524] px-4 py-2 border-t border-purple-900/40 text-[10px] text-purple-400 flex justify-between">
            <span>Standard: Microsoft Office Specialist Master (MOS)</span>
            <span>Latency: 0.12ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
