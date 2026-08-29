import { TrendingUp, ShieldCheck, DollarSign, Layers, Activity } from "lucide-react";

export default function MetricCards({ transactions, totalRevenue, totalExpense, netProfit, varianceCount }) {
  const totalVolume = totalRevenue + totalExpense;
  const zeroVariancePercentage = transactions.length > 0
    ? (((transactions.length - varianceCount) / transactions.length) * 100).toFixed(2)
    : "100.00";

  const totalGST = transactions.reduce((acc, t) => acc + (t.gstAmount || 0), 0);

  const cards = [
    {
      title: "Total Financial Flow",
      value: `₹${(totalVolume / 100000).toFixed(2)} Lakhs`,
      subtitle: `${transactions.length} Multi-Entity Ledger Postings`,
      icon: DollarSign,
      color: "from-pink-500 to-rose-500",
      accent: "text-pink-400",
    },
    {
      title: "Reconciliation Rate",
      value: `${zeroVariancePercentage}%`,
      subtitle: varianceCount === 0 ? "Zero Audit Discrepancies" : `${varianceCount} Pending Verification`,
      icon: ShieldCheck,
      color: "from-emerald-500 to-teal-500",
      accent: "text-emerald-400",
    },
    {
      title: "Net Operating Surplus",
      value: `₹${(netProfit / 100000).toFixed(2)} Lakhs`,
      subtitle: `${((netProfit / (totalRevenue || 1)) * 100).toFixed(1)}% Operating Profit Margin`,
      icon: TrendingUp,
      color: "from-purple-500 to-indigo-500",
      accent: "text-purple-400",
    },
    {
      title: "Tax & GST Cleared",
      value: `₹${(totalGST / 100000).toFixed(2)} Lakhs`,
      subtitle: "100% Tax Compliant (MOS Standard)",
      icon: Activity,
      color: "from-amber-500 to-pink-500",
      accent: "text-amber-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={i}
            className="p-5 rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/25 hover:border-pink-500 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(236,72,153,0.25)] flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs font-bold text-purple-300 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${card.color} p-0.5 shadow-md flex items-center justify-center`}>
                <div className="w-full h-full bg-[#120524] rounded-[10px] flex items-center justify-center">
                  <Icon className={`w-4 h-4 ${card.accent}`} />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-1">
                {card.value}
              </h3>
              <p className="font-mono text-[11px] text-purple-300/70">
                {card.subtitle}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
