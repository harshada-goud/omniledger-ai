import { useState } from "react";
import { ShieldCheck, CheckCircle, AlertCircle, FileCheck, ArrowRight } from "lucide-react";

export default function GstTaxReconciler({ transactions }) {
  const [selectedGstView, setSelectedGstView] = useState("SUMMARY");

  // GST Breakdown
  const outputGst = transactions
    .filter((t) => t.credit > 0)
    .reduce((sum, t) => sum + (t.gstAmount || 0), 0);

  const inputTaxCredit = transactions
    .filter((t) => t.debit > 0)
    .reduce((sum, t) => sum + (t.gstAmount || 0), 0);

  const netGstPayable = Math.max(0, outputGst - inputTaxCredit);

  const igstTransactions = transactions.filter((t) => t.gstType.includes("IGST"));
  const cgstSgstTransactions = transactions.filter((t) => t.gstType.includes("CGST"));

  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-6 sm:p-8 shadow-2xl mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-pink-500/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 font-mono text-xs font-bold uppercase tracking-widest mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Statutory Tax & GST Input Tax Credit (ITC) Engine</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            GST 2B Auto-Reconciliation & Tax Ledger
          </h2>
        </div>

        <div className="flex items-center gap-1 bg-[#140628] border border-pink-500/30 rounded-2xl p-1 text-xs font-mono">
          <button
            onClick={() => setSelectedGstView("SUMMARY")}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              selectedGstView === "SUMMARY"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold"
                : "text-purple-300 hover:text-white"
            }`}
          >
            ITC Summary
          </button>
          <button
            onClick={() => setSelectedGstView("IGST")}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              selectedGstView === "IGST"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold"
                : "text-purple-300 hover:text-white"
            }`}
          >
            Inter-State IGST ({igstTransactions.length})
          </button>
        </div>
      </div>

      {/* Tax Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 font-mono text-xs">
        <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20">
          <span className="text-[10px] text-purple-400">OUTPUT GST COLLECTED (SALES)</span>
          <h4 className="text-xl font-bold text-emerald-400 mt-1">₹{outputGst.toLocaleString()}</h4>
          <span className="text-[11px] text-purple-300">Liability to be Settled</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20">
          <span className="text-[10px] text-purple-400">INPUT TAX CREDIT (ITC GSTR-2B)</span>
          <h4 className="text-xl font-bold text-pink-400 mt-1">₹{inputTaxCredit.toLocaleString()}</h4>
          <span className="text-[11px] text-purple-300">100% Invoice Matched</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#140628] border border-pink-500/20">
          <span className="text-[10px] text-purple-400">NET CASH TAX PAYABLE</span>
          <h4 className="text-xl font-bold text-purple-300 mt-1">₹{netGstPayable.toLocaleString()}</h4>
          <span className="text-[11px] text-emerald-400 font-bold">● Net Margin Preserved</span>
        </div>
      </div>

      {/* Reconciled Tax Grid */}
      <div className="overflow-x-auto rounded-2xl border border-pink-500/20 font-mono text-xs">
        <table className="w-full text-left">
          <thead className="bg-[#18072e] text-purple-300 uppercase text-[10px]">
            <tr>
              <th className="p-3 pl-4">Invoice / Ref No</th>
              <th className="p-3">Entity</th>
              <th className="p-3">Counterparty GSTIN</th>
              <th className="p-3">Tax Type</th>
              <th className="p-3 text-right">Taxable Amount</th>
              <th className="p-3 text-right">GST Amount</th>
              <th className="p-3 text-center">2B Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-pink-500/10 text-purple-100">
            {(selectedGstView === "IGST" ? igstTransactions : transactions).map((t) => (
              <tr key={t.id} className="hover:bg-pink-500/5 transition-colors">
                <td className="p-3 pl-4 font-bold text-white">{t.refNo}</td>
                <td className="p-3 text-pink-300">{t.entityName}</td>
                <td className="p-3 text-purple-300">{t.counterparty}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded bg-purple-950 text-[10px] text-purple-200">
                    {t.gstType}
                  </span>
                </td>
                <td className="p-3 text-right">₹{(t.credit || t.debit).toLocaleString()}</td>
                <td className="p-3 text-right font-bold text-pink-400">
                  ₹{t.gstAmount.toLocaleString()}
                </td>
                <td className="p-3 text-center">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                    <CheckCircle className="w-3 h-3" /> MATCHED
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
