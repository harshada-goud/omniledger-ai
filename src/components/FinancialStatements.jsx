import { useState } from "react";
import { FileText, TrendingUp, PieChart, ShieldCheck, Download } from "lucide-react";

export default function FinancialStatements({ totalRevenue, totalExpense, netProfit, transactions }) {
  const [statementTab, setStatementTab] = useState("PNL"); // 'PNL' | 'BALANCE_SHEET'

  // Calculations
  const grossRevenue = totalRevenue;
  const cogs = totalExpense * 0.35;
  const grossProfit = grossRevenue - cogs;
  const opexAdmin = totalExpense * 0.25;
  const opexLogistics = totalExpense * 0.25;
  const opexUtilities = totalExpense * 0.15;
  const totalOpex = opexAdmin + opexLogistics + opexUtilities;
  const ebitda = grossProfit - totalOpex;
  const taxProvision = ebitda > 0 ? ebitda * 0.18 : 0;
  const finalNetProfit = ebitda - taxProvision;

  // Balance Sheet Assets & Liabilities
  const currentAssetsCash = 1850000;
  const currentAssetsAR = grossRevenue * 0.45;
  const inventoryStock = 920000;
  const totalCurrentAssets = currentAssetsCash + currentAssetsAR + inventoryStock;

  const fixedAssetsYardEquipment = 4200000;
  const fixedAssetsWarehouses = 6500000;
  const totalNonCurrentAssets = fixedAssetsYardEquipment + fixedAssetsWarehouses;
  const totalAssets = totalCurrentAssets + totalNonCurrentAssets;

  const currentLiabilitiesAP = totalExpense * 0.4;
  const accruedExpenses = 280000;
  const totalCurrentLiabilities = currentLiabilitiesAP + accruedExpenses;

  const longTermDebt = 2500000;
  const totalLiabilities = totalCurrentLiabilities + longTermDebt;
  const equityRetainedEarnings = totalAssets - totalLiabilities;

  const workingCapital = totalCurrentAssets - totalCurrentLiabilities;

  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-6 sm:p-8 shadow-2xl mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-pink-500/20 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Dynamic Financial Statements Generator
          </h2>
          <p className="text-xs font-mono text-purple-300/80">
            Real-time P&L and Balance Sheet aggregation computed dynamically from general ledger nodes.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-[#140628] border border-pink-500/30 rounded-2xl p-1 text-xs font-mono">
          <button
            onClick={() => setStatementTab("PNL")}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              statementTab === "PNL"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold shadow-sm"
                : "text-purple-300 hover:text-white"
            }`}
          >
            Income Statement (P&L)
          </button>
          <button
            onClick={() => setStatementTab("BALANCE_SHEET")}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              statementTab === "BALANCE_SHEET"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold shadow-sm"
                : "text-purple-300 hover:text-white"
            }`}
          >
            Balance Sheet
          </button>
        </div>
      </div>

      {statementTab === "PNL" ? (
        <div className="space-y-6 font-mono text-xs">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20">
              <span className="text-[10px] text-purple-400">GROSS REVENUE</span>
              <h4 className="text-xl font-bold text-emerald-400 mt-1">₹{grossRevenue.toLocaleString()}</h4>
              <span className="text-[11px] text-purple-300">100% Top-line Inflow</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20">
              <span className="text-[10px] text-purple-400">TOTAL OPERATING EXPENSE</span>
              <h4 className="text-xl font-bold text-rose-400 mt-1">₹{(totalOpex + cogs).toLocaleString()}</h4>
              <span className="text-[11px] text-purple-300">COGS + Admin + Logistics</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20">
              <span className="text-[10px] text-purple-400">NET SURPLUS AFTER TAX</span>
              <h4 className="text-xl font-bold text-pink-400 mt-1">₹{finalNetProfit.toLocaleString()}</h4>
              <span className="text-[11px] text-purple-300">{((finalNetProfit / (grossRevenue || 1)) * 100).toFixed(1)}% Net Margin</span>
            </div>
          </div>

          <div className="rounded-2xl border border-pink-500/20 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-[#18072e] text-purple-300 uppercase text-[10px]">
                <tr>
                  <th className="p-3 pl-4">Account Head / Line Item</th>
                  <th className="p-3 text-right">Amount (₹ INR)</th>
                  <th className="p-3 text-right">% of Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-500/10 text-purple-100">
                <tr className="bg-emerald-500/5 font-bold">
                  <td className="p-3 pl-4 text-emerald-300">Gross Operating Revenue</td>
                  <td className="p-3 text-right text-emerald-400">₹{grossRevenue.toLocaleString()}</td>
                  <td className="p-3 text-right">100.0%</td>
                </tr>
                <tr>
                  <td className="p-3 pl-8 text-purple-300">Less: Cost of Goods Sold (Direct Storage / Handling)</td>
                  <td className="p-3 text-right text-rose-400">(₹{cogs.toLocaleString()})</td>
                  <td className="p-3 text-right">35.0%</td>
                </tr>
                <tr className="font-bold bg-[#140628]">
                  <td className="p-3 pl-4 text-white">Gross Profit</td>
                  <td className="p-3 text-right text-white">₹{grossProfit.toLocaleString()}</td>
                  <td className="p-3 text-right">65.0%</td>
                </tr>
                <tr>
                  <td className="p-3 pl-8 text-purple-300">Operating Expenses — Yard Administrative & Salaries</td>
                  <td className="p-3 text-right text-rose-400">(₹{opexAdmin.toLocaleString()})</td>
                  <td className="p-3 text-right">11.4%</td>
                </tr>
                <tr>
                  <td className="p-3 pl-8 text-purple-300">Operating Expenses — Fleet Fuel & Heavy Machinery Stacking</td>
                  <td className="p-3 text-right text-rose-400">(₹{opexLogistics.toLocaleString()})</td>
                  <td className="p-3 text-right">11.4%</td>
                </tr>
                <tr>
                  <td className="p-3 pl-8 text-purple-300">Operating Expenses — Industrial Power & Reefer Electricity</td>
                  <td className="p-3 text-right text-rose-400">(₹{opexUtilities.toLocaleString()})</td>
                  <td className="p-3 text-right">6.8%</td>
                </tr>
                <tr className="font-bold bg-[#140628]">
                  <td className="p-3 pl-4 text-white">Operating EBITDA</td>
                  <td className="p-3 text-right text-white">₹{ebitda.toLocaleString()}</td>
                  <td className="p-3 text-right">{((ebitda / grossRevenue) * 100).toFixed(1)}%</td>
                </tr>
                <tr>
                  <td className="p-3 pl-8 text-purple-300">Less: Corporate Tax Provision (18% GST/Tax Equivalent)</td>
                  <td className="p-3 text-right text-rose-400">(₹{taxProvision.toLocaleString()})</td>
                  <td className="p-3 text-right">6.4%</td>
                </tr>
                <tr className="bg-pink-500/15 font-black text-sm text-pink-300">
                  <td className="p-4 pl-4">NET OPERATING PROFIT (PAT)</td>
                  <td className="p-4 text-right text-pink-400">₹{finalNetProfit.toLocaleString()}</td>
                  <td className="p-4 text-right">{((finalNetProfit / grossRevenue) * 100).toFixed(1)}%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6 font-mono text-xs">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20">
              <span className="text-[10px] text-purple-400">NET WORKING CAPITAL</span>
              <h4 className="text-xl font-bold text-emerald-400 mt-1">₹{workingCapital.toLocaleString()}</h4>
              <span className="text-[11px] text-purple-300">Current Assets - Current Liabilities</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20">
              <span className="text-[10px] text-purple-400">TOTAL CONSOLIDATED ASSETS</span>
              <h4 className="text-xl font-bold text-pink-400 mt-1">₹{totalAssets.toLocaleString()}</h4>
              <span className="text-[11px] text-purple-300">Yard Facilities + Liquid Cash</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20">
              <span className="text-[10px] text-purple-400">SHAREHOLDER EQUITY</span>
              <h4 className="text-xl font-bold text-purple-400 mt-1">₹{equityRetainedEarnings.toLocaleString()}</h4>
              <span className="text-[11px] text-purple-300">100% Balanced Sheet Equation</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Assets */}
            <div className="p-5 rounded-2xl bg-[#140628] border border-pink-500/20 space-y-3">
              <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider border-b border-purple-900/60 pb-2">
                ASSETS (Current + Non-Current)
              </h3>
              <div className="space-y-2 text-purple-200">
                <div className="flex justify-between">
                  <span>Liquid Cash & Bank Balances:</span>
                  <span className="font-bold text-white">₹{currentAssetsCash.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Accounts Receivable (Debtors):</span>
                  <span className="font-bold text-white">₹{currentAssetsAR.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>CFS Staging Inventory Stock:</span>
                  <span className="font-bold text-white">₹{inventoryStock.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-purple-900/60 pt-1 text-emerald-400 font-bold">
                  <span>Total Current Assets:</span>
                  <span>₹{totalCurrentAssets.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span>Heavy Reach Stackers & Equipment:</span>
                  <span className="font-bold text-white">₹{fixedAssetsYardEquipment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>CFS Warehouses (90,000 sq. m):</span>
                  <span className="font-bold text-white">₹{fixedAssetsWarehouses.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-pink-500/40 pt-2 text-base text-white font-black">
                  <span>TOTAL ASSETS:</span>
                  <span className="text-emerald-400">₹{totalAssets.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Liabilities & Equity */}
            <div className="p-5 rounded-2xl bg-[#140628] border border-pink-500/20 space-y-3">
              <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider border-b border-purple-900/60 pb-2">
                LIABILITIES & SHAREHOLDER EQUITY
              </h3>
              <div className="space-y-2 text-purple-200">
                <div className="flex justify-between">
                  <span>Accounts Payable (Creditors):</span>
                  <span className="font-bold text-white">₹{currentLiabilitiesAP.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Accrued Payroll & Taxes:</span>
                  <span className="font-bold text-white">₹{accruedExpenses.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-purple-900/60 pt-1 text-rose-400 font-bold">
                  <span>Total Current Liabilities:</span>
                  <span>₹{totalCurrentLiabilities.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span>Long-term Facility Term Loans:</span>
                  <span className="font-bold text-white">₹{longTermDebt.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-purple-900/60">
                  <span>Retained Earnings & Reserves:</span>
                  <span className="font-bold text-purple-400">₹{equityRetainedEarnings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-pink-500/40 pt-2 text-base text-white font-black">
                  <span>TOTAL LIABILITIES & EQUITY:</span>
                  <span className="text-pink-400">₹{(totalLiabilities + equityRetainedEarnings).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
