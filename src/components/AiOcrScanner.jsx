import { useState } from "react";
import { ScanLine, FileText, CheckCircle2, ArrowRight, UploadCloud, Sparkles, Zap, ShieldCheck } from "lucide-react";
import { sound } from "../utils/sound";

const SAMPLE_INVOICES = [
  {
    id: "SAMPLE-01",
    title: "Maersk Container Shipping Line",
    vendor: "A.P. Moller - Maersk India Pvt. Ltd.",
    gstin: "27AAACM1289P1Z8",
    invoiceNo: "MSK-IN-2026-9904",
    date: "2026-08-28",
    entity: "ASHTE_CFS",
    entityName: "Ashte CFS Logistics Pvt. Ltd.",
    category: "Revenue",
    accountHead: "CFS Container Handling & Storage",
    taxableAmount: 420000,
    gstType: "IGST (18%)",
    gstAmount: 75600,
    total: 495600,
    confidence: 99.4,
  },
  {
    id: "SAMPLE-02",
    title: "Bharat Heavy Crane Overhaul PO",
    vendor: "Bharat Heavy Machinery & Hydraulics",
    gstin: "27AABCB8819L1Z2",
    invoiceNo: "BHM-INV-2026-0811",
    date: "2026-08-27",
    entity: "ASHTE_CFS",
    entityName: "Ashte CFS Logistics Pvt. Ltd.",
    category: "Operating Expense",
    accountHead: "Reach Stacker Maintenance",
    taxableAmount: 185000,
    gstType: "CGST+SGST (18%)",
    gstAmount: 33300,
    total: 218300,
    confidence: 98.9,
  },
  {
    id: "SAMPLE-03",
    title: "Sun Pharma Bulk Consignment",
    vendor: "Sun Pharma Laboratories Ltd.",
    gstin: "27AAACS4412R1Z5",
    invoiceNo: "SPL-WH-2026-0391",
    date: "2026-08-26",
    entity: "SHILPA_MED",
    entityName: "Shilpa Medical Trading Corp",
    category: "Cost of Goods Sold",
    accountHead: "Wholesale Inventory Inflow",
    taxableAmount: 260000,
    gstType: "CGST+SGST (12%)",
    gstAmount: 31200,
    total: 291200,
    confidence: 99.1,
  },
];

export default function AiOcrScanner({ onAutoPostInvoice }) {
  const [selectedSample, setSelectedSample] = useState(SAMPLE_INVOICES[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [extractedData, setExtractedData] = useState(SAMPLE_INVOICES[0]);
  const [postedSuccess, setPostedSuccess] = useState(false);

  const handleRunOcr = (invoice) => {
    sound.playClick();
    setSelectedSample(invoice);
    setIsScanning(true);
    setPostedSuccess(false);

    setTimeout(() => {
      sound.playSuccess();
      setIsScanning(false);
      setExtractedData(invoice);
    }, 1200);
  };

  const handlePostToLedger = () => {
    sound.playSuccess();
    const createdTxn = {
      id: `TXN-OCR-${Math.floor(1000 + Math.random() * 9000)}`,
      date: extractedData.date,
      refNo: extractedData.invoiceNo,
      entity: extractedData.entity,
      entityName: extractedData.entityName,
      counterparty: extractedData.vendor,
      accountHead: extractedData.accountHead,
      category: extractedData.category,
      debit: extractedData.category === "Revenue" ? 0 : extractedData.taxableAmount,
      credit: extractedData.category === "Revenue" ? extractedData.taxableAmount : 0,
      gstType: extractedData.gstType,
      gstAmount: extractedData.gstAmount,
      bankRef: `OCR-AUTO-CLEAR-${Math.floor(100000 + Math.random() * 900000)}`,
      status: "RECONCILED",
      matched: true,
      variance: 0,
      notes: `AI OCR parsed from ${extractedData.vendor} (Confidence: ${extractedData.confidence}%).`,
    };

    onAutoPostInvoice(createdTxn);
    setPostedSuccess(true);
  };

  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-6 sm:p-8 shadow-2xl mb-8 font-mono text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-pink-500/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-bold uppercase tracking-widest mb-2">
            <ScanLine className="w-3.5 h-3.5 animate-pulse" />
            <span>AI Neural OCR Document Ingestion</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Automated Invoice & Gate-Pass Extraction
          </h2>
          <p className="text-purple-300/80 text-xs mt-0.5">
            Extracts Vendor GSTIN, Tax Line Items, and Account Heads with 99%+ AI confidence.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-purple-400 font-bold hidden sm:inline">SELECT SAMPLE:</span>
          {SAMPLE_INVOICES.map((inv) => (
            <button
              key={inv.id}
              onClick={() => handleRunOcr(inv)}
              className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                selectedSample.id === inv.id
                  ? "bg-pink-500/20 border-pink-500 text-pink-300 shadow-[0_0_12px_rgba(236,72,153,0.3)]"
                  : "bg-[#140628] border-purple-800 text-purple-300 hover:text-white"
              }`}
            >
              {inv.id}
            </button>
          ))}
        </div>
      </div>

      {/* Main OCR Interface Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Document Scanner Preview */}
        <div className="lg:col-span-5 rounded-2xl bg-[#140628] border border-pink-500/30 p-5 flex flex-col justify-between relative overflow-hidden">
          {/* Scanning Beam Animation */}
          {isScanning && (
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 animate-[pulseGlow_1.2s_ease-in-out_infinite] shadow-[0_0_20px_rgba(236,72,153,1)] z-20"></div>
          )}

          <div className="flex items-center justify-between border-b border-purple-900/60 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-pink-400" />
              <span className="font-bold text-white uppercase">{selectedSample.title}</span>
            </div>
            <span className="text-[10px] bg-purple-950 px-2 py-0.5 rounded text-purple-300">
              PDF / OCR
            </span>
          </div>

          <div className="space-y-2.5 p-4 rounded-xl bg-[#0c0418] border border-pink-500/15 text-[11px] text-purple-200">
            <div className="p-2 border border-dashed border-pink-500/40 rounded-lg">
              <span className="text-[9px] text-pink-400 font-bold block">VENDOR ENTITY DETECTED:</span>
              <strong className="text-white">{selectedSample.vendor}</strong>
            </div>

            <div className="p-2 border border-dashed border-purple-500/40 rounded-lg flex justify-between">
              <div>
                <span className="text-[9px] text-purple-400 font-bold block">GSTIN:</span>
                <span className="text-white">{selectedSample.gstin}</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-purple-400 font-bold block">INVOICE NO:</span>
                <span className="text-white">{selectedSample.invoiceNo}</span>
              </div>
            </div>

            <div className="p-2 border border-dashed border-emerald-500/40 rounded-lg flex justify-between">
              <span>Taxable: ₹{selectedSample.taxableAmount.toLocaleString()}</span>
              <span className="text-emerald-400 font-bold">Total: ₹{selectedSample.total.toLocaleString()}</span>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between text-[10px] text-purple-400">
            <span>OCR Status: {isScanning ? "Processing NLP Parser..." : "Extraction Complete"}</span>
            <span className="text-emerald-400 font-bold">● {selectedSample.confidence}% Accuracy</span>
          </div>
        </div>

        {/* Extracted Structured JSON & Auto-Post Action */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0d041c] border border-pink-500/30 p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-purple-900/60 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span className="font-bold text-white uppercase">Parsed Normalized Ledger Stream</span>
            </div>
            <span className="text-emerald-400 text-[10px] font-bold">
              {postedSuccess ? "✔ POSTED TO GENERAL LEDGER" : "READY FOR GL INGESTION"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-[11px]">
            <div className="p-3 rounded-xl bg-[#140628] border border-pink-500/20">
              <span className="text-purple-400 text-[10px]">TARGET SUBSIDIARY:</span>
              <p className="font-bold text-white mt-0.5">{extractedData.entityName}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#140628] border border-pink-500/20">
              <span className="text-purple-400 text-[10px]">ACCOUNT HEAD CLASSIFICATION:</span>
              <p className="font-bold text-pink-400 mt-0.5">{extractedData.accountHead}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#140628] border border-pink-500/20">
              <span className="text-purple-400 text-[10px]">TAXABLE VALUE:</span>
              <p className="font-bold text-emerald-400 mt-0.5">₹{extractedData.taxableAmount.toLocaleString()}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#140628] border border-pink-500/20">
              <span className="text-purple-400 text-[10px]">STATUTORY TAX BREAKDOWN:</span>
              <p className="font-bold text-purple-300 mt-0.5">{extractedData.gstType} — ₹{extractedData.gstAmount.toLocaleString()}</p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-purple-300 text-[11px] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>3-Way Verification Passed (Zero Variance)</span>
            </span>

            <button
              onClick={handlePostToLedger}
              disabled={postedSuccess || isScanning}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 text-white font-bold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(236,72,153,0.35)] transition-all shrink-0"
            >
              <Zap className="w-4 h-4" />
              <span>{postedSuccess ? "✔ INVOICE AUTO-POSTED" : "AUTO-POST TO LEDGER →"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
