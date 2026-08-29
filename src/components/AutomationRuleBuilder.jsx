import { useState } from "react";
import { Zap, CheckCircle2, ShieldCheck, ToggleLeft, ToggleRight, Plus, Sliders, Play } from "lucide-react";
import { sound } from "../utils/sound";

const DEFAULT_RULES = [
  {
    id: "RULE-01",
    name: "Zero-Variance 3-Way Auto-Match",
    description: "Automatically reconcile entries when Bank Feed, Gate-Pass PO, and Ledger amounts match within ₹0 variance.",
    triggerCount: 42,
    enabled: true,
    condition: "Variance == 0 AND BankRef.IsValid()",
  },
  {
    id: "RULE-02",
    name: "CFS Container Demurrage Tariff Classifier",
    description: "Auto-apply 18% IGST and flag containers with dwell duration > 7 days for extended terminal charges.",
    triggerCount: 19,
    enabled: true,
    condition: "DwellDays > 7 -> ApplyTariff(18% IGST)",
  },
  {
    id: "RULE-03",
    name: "GSTR-2B Input Tax Credit Assertion",
    description: "Verify vendor GSTIN against active GSTN ledger before releasing Accounts Payable clearance.",
    triggerCount: 31,
    enabled: true,
    condition: "Vendor.GSTIN.Matches(GSTR2B.Registry)",
  },
  {
    id: "RULE-04",
    name: "High-Value Transaction Dual-Authentication",
    description: "Trigger executive audit flag on debits exceeding ₹5,00,000 for mandatory secondary sign-off.",
    triggerCount: 8,
    enabled: false,
    condition: "DebitAmount >= 500000 -> FlagAudit()",
  },
];

export default function AutomationRuleBuilder() {
  const [rules, setRules] = useState(DEFAULT_RULES);
  const [isCreatingRule, setIsCreatingRule] = useState(false);
  const [newRule, setNewRule] = useState({
    name: "",
    description: "",
    condition: "",
  });

  const toggleRule = (id) => {
    sound.playClick();
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const handleAddRule = (e) => {
    e.preventDefault();
    if (!newRule.name) return;

    sound.playSuccess();
    const created = {
      id: `RULE-0${rules.length + 1}`,
      name: newRule.name,
      description: newRule.description || "Custom robotic financial automation rule.",
      triggerCount: 0,
      enabled: true,
      condition: newRule.condition || "CustomCondition == True",
    };

    setRules((prev) => [...prev, created]);
    setIsCreatingRule(false);
    setNewRule({ name: "", description: "", condition: "" });
  };

  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-6 sm:p-8 shadow-2xl mb-8 font-mono text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-pink-500/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-bold uppercase tracking-widest mb-2">
            <Zap className="w-3.5 h-3.5" />
            <span>Robotic Process Automation (RPA)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Automated Financial Rules & Continuous Execution Engine
          </h2>
        </div>

        <button
          onClick={() => {
            sound.playClick();
            setIsCreatingRule(true);
          }}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold transition-all shadow-[0_0_20px_rgba(236,72,153,0.35)] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>NEW AUTOMATION RULE</span>
        </button>
      </div>

      {/* Rules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between space-y-3 ${
              rule.enabled
                ? "bg-[#140628] border-pink-500/40 shadow-lg"
                : "bg-[#0d041c] border-purple-900/40 opacity-70"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 rounded-md bg-purple-950 border border-purple-800 text-[10px] text-pink-300 font-bold">
                  {rule.id}
                </span>

                <button
                  onClick={() => toggleRule(rule.id)}
                  className="flex items-center gap-1.5 cursor-pointer"
                >
                  <span className={`text-[10px] font-bold ${rule.enabled ? "text-emerald-400" : "text-purple-400"}`}>
                    {rule.enabled ? "ACTIVE" : "PAUSED"}
                  </span>
                  {rule.enabled ? (
                    <ToggleRight className="w-6 h-6 text-emerald-400" />
                  ) : (
                    <ToggleLeft className="w-6 h-6 text-purple-600" />
                  )}
                </button>
              </div>

              <h4 className="text-sm font-bold text-white mb-1">{rule.name}</h4>
              <p className="text-purple-300/80 text-[11px] leading-relaxed">{rule.description}</p>
            </div>

            <div className="p-2.5 rounded-xl bg-[#0c0418] border border-pink-500/20 text-[10px] text-emerald-400">
              <code>{rule.condition}</code>
            </div>

            <div className="flex items-center justify-between text-[10px] text-purple-400 pt-2 border-t border-purple-900/50">
              <span>Lifetime Triggers: <strong>{rule.triggerCount} Executions</strong></span>
              <span className="text-pink-400 font-bold">● Micro-Latency (0.04s)</span>
            </div>
          </div>
        ))}
      </div>

      {/* New Rule Modal */}
      {isCreatingRule && (
        <div className="fixed inset-0 z-[100000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#140828] border border-pink-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-3 font-mono text-xs">
            <h3 className="text-base font-bold text-white uppercase">Configure Financial RPA Rule</h3>
            <p className="text-purple-300 text-[11px]">
              Define conditional matching logic to execute on incoming general ledger batches.
            </p>

            <form onSubmit={handleAddRule} className="space-y-3 pt-2">
              <div>
                <label className="block text-purple-300 mb-1">Rule Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Instant Fuel Surcharge Reconciliation"
                  value={newRule.name}
                  onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                  className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block text-purple-300 mb-1">Description & Business Logic</label>
                <textarea
                  rows="2"
                  placeholder="e.g. Auto-approves diesel fuel expenses below ₹2,00,000 against fleet GPS logs."
                  value={newRule.description}
                  onChange={(e) => setNewRule({ ...newRule, description: e.target.value })}
                  className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-purple-300 mb-1">Logic Formula Expression</label>
                <input
                  type="text"
                  placeholder="e.g. Category == 'Fuel' AND Amount <= 200000 -> AutoMatch()"
                  value={newRule.condition}
                  onChange={(e) => setNewRule({ ...newRule, condition: e.target.value })}
                  className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsCreatingRule(false)}
                  className="px-4 py-2 rounded-xl bg-purple-950 text-purple-300 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold cursor-pointer shadow-md"
                >
                  Deploy Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
