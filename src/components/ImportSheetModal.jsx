import { useState } from "react";
import { UploadCloud, FileSpreadsheet, CheckCircle2, AlertCircle, X, ArrowRight } from "lucide-react";

export default function ImportSheetModal({ isOpen, onClose, onImportBatch }) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadDone, setUploadDone] = useState(false);

  if (!isOpen) return null;

  const handleSimulateUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploadDone(true);
      setTimeout(() => {
        onImportBatch();
        onClose();
      }, 800);
    }, 1500);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#140828] border border-pink-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4 font-mono text-xs"
      >
        <div className="flex items-center justify-between border-b border-pink-500/20 pb-3">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-pink-400" />
            <h3 className="text-base font-bold text-white uppercase">
              Batch Ingest Excel / CSV Statement
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-900 flex items-center justify-center text-purple-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="border-2 border-dashed border-pink-500/40 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3 bg-[#18072e]/50 hover:bg-pink-500/5 transition-colors cursor-pointer">
          <UploadCloud className="w-10 h-10 text-pink-400 animate-bounce" />
          <div>
            <h4 className="text-sm font-bold text-white">Drag & drop Financial Workbooks</h4>
            <p className="text-purple-300 text-[11px] mt-0.5">
              Supports .xlsx, .csv, .xls, Tally XML feeds & SAP extracts
            </p>
          </div>

          <button
            onClick={handleSimulateUpload}
            disabled={isUploading || uploadDone}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold transition-all shadow-md cursor-pointer disabled:opacity-50"
          >
            {isUploading
              ? "PARSING & NORMALIZING DATA (SUMIFS)..."
              : uploadDone
              ? "✔ BATCH INGESTED SUCCESSFULLY"
              : "LOAD DEMO MULTI-ENTITY BATCH"}
          </button>
        </div>

        <div className="p-3 bg-[#18072e] rounded-xl border border-pink-500/20 text-[11px] text-purple-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Automatic column header mapping & GSTIN checksum verification included.</span>
        </div>
      </div>
    </div>
  );
}
