import { useState } from "react";
import confetti from "canvas-confetti";
import Navbar from "./components/Navbar";
import MetricCards from "./components/MetricCards";
import ReconciliationEngine from "./components/ReconciliationEngine";
import GeneralLedgerTable from "./components/GeneralLedgerTable";
import FinancialStatements from "./components/FinancialStatements";
import FormulaSandbox from "./components/FormulaSandbox";
import AnalyticsCharts from "./components/AnalyticsCharts";
import GstTaxReconciler from "./components/GstTaxReconciler";
import EntityManagement from "./components/EntityManagement";
import AddEntityModal from "./components/AddEntityModal";
import TransactionDetailModal from "./components/TransactionDetailModal";
import AuditTrailModal from "./components/AuditTrailModal";
import ImportSheetModal from "./components/ImportSheetModal";
import AiCopilotModal from "./components/AiCopilotModal";
import AiOcrScanner from "./components/AiOcrScanner";
import AiForecastingEngine from "./components/AiForecastingEngine";
import AiAnomalyRadar from "./components/AiAnomalyRadar";
import AutomationRuleBuilder from "./components/AutomationRuleBuilder";
import { INITIAL_TRANSACTIONS, ENTITIES } from "./data/mockData";
import { sound } from "./utils/sound";
import {
  FileSpreadsheet,
  Layers,
  TrendingUp,
  Table,
  Calculator,
  ShieldCheck,
  Zap,
  BarChart3,
  Building2,
  ScanLine,
  Cpu,
  ShieldAlert,
  Bot,
} from "lucide-react";

export default function App() {
  const [entities, setEntities] = useState(ENTITIES);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [selectedEntity, setSelectedEntity] = useState("ALL");
  const [activeTab, setActiveTab] = useState("RECONCILIATION"); // 'RECONCILIATION' | 'LEDGER' | 'OCR' | 'FORECAST' | 'RULES' | 'RADAR' | 'ENTITIES' | 'STATEMENTS' | 'CHARTS' | 'GST' | 'SANDBOX'
  const [isReconciling, setIsReconciling] = useState(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isAddEntityModalOpen, setIsAddEntityModalOpen] = useState(false);
  const [isAiCopilotOpen, setIsAiCopilotOpen] = useState(false);
  const [selectedTxnForDetail, setSelectedTxnForDetail] = useState(null);

  // Filter transactions by selected entity
  const displayedTransactions = transactions.filter((t) =>
    selectedEntity === "ALL" ? true : t.entity === selectedEntity
  );

  const totalRevenue = displayedTransactions.reduce((acc, t) => acc + (t.credit || 0), 0);
  const totalExpense = displayedTransactions.reduce((acc, t) => acc + (t.debit || 0), 0);
  const netProfit = totalRevenue - totalExpense;
  const varianceCount = displayedTransactions.filter((t) => !t.matched || t.status === "PENDING_AUDIT").length;
  const reconciledCount = displayedTransactions.length - varianceCount;

  const handleRunReconciliation = () => {
    setIsReconciling(true);
    sound.playClick();
    setTimeout(() => {
      setTransactions((prev) =>
        prev.map((t) => ({
          ...t,
          status: "RECONCILED",
          matched: true,
          variance: 0,
        }))
      );
      setIsReconciling(false);
      sound.playSuccess();
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ["#ec4899", "#a855f7", "#10b981", "#ffffff"],
      });
    }, 1200);
  };

  const handleResolveTransaction = (id, note) => {
    sound.playSuccess();
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: "RECONCILED",
              matched: true,
              variance: 0,
              notes: note,
            }
          : t
      )
    );
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#10b981", "#ec4899", "#a855f7"],
    });
  };

  const handleBatchReconcile = (ids) => {
    sound.playSuccess();
    setTransactions((prev) =>
      prev.map((t) =>
        ids.includes(t.id)
          ? { ...t, status: "RECONCILED", matched: true, variance: 0 }
          : t
      )
    );
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#10b981", "#ec4899", "#a855f7"],
    });
  };

  const handleAddTransaction = (newTxn) => {
    setTransactions((prev) => [newTxn, ...prev]);
  };

  const handleAddEntity = (newEntity) => {
    sound.playSuccess();
    setEntities((prev) => [...prev, newEntity]);
    setSelectedEntity(newEntity.id);
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.5 },
      colors: ["#ec4899", "#a855f7", "#ffffff"],
    });
  };

  const handleImportBatch = () => {
    sound.playSuccess();
    const demoBatch = [
      {
        id: `TXN-${1000 + transactions.length + 1}`,
        date: "2026-08-25",
        refNo: "BATCH-2026-881",
        entity: "ASHTE_CFS",
        entityName: "Ashte CFS Logistics Pvt. Ltd.",
        counterparty: "Hapag-Lloyd Container Lines",
        accountHead: "CFS Reefer Monitoring & Staging",
        category: "Revenue",
        debit: 0,
        credit: 375000,
        gstType: "IGST (18%)",
        gstAmount: 67500,
        bankRef: "HDFC-RTGS-772189",
        status: "RECONCILED",
        matched: true,
        variance: 0,
        notes: "Automated batch feed ingestion verified.",
      },
      {
        id: `TXN-${1000 + transactions.length + 2}`,
        date: "2026-08-26",
        refNo: "BATCH-2026-882",
        entity: "SHILPA_MED",
        entityName: "Shilpa Medical Trading Corp",
        counterparty: "Cipla Pharmaceuticals",
        accountHead: "Essential Drug Formulations",
        category: "Cost of Goods Sold",
        debit: 195000,
        credit: 0,
        gstType: "CGST+SGST (12%)",
        gstAmount: 23400,
        bankRef: "SBI-NEFT-339102",
        status: "RECONCILED",
        matched: true,
        variance: 0,
        notes: "Automated batch feed ingestion verified.",
      },
    ];

    setTransactions((prev) => [...demoBatch, ...prev]);
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#ec4899", "#a855f7", "#ffffff"],
    });
  };

  const handleExportCSV = () => {
    sound.playClick();
    const headers = ["Txn ID,Date,Ref No,Entity,Counterparty,Account Head,Category,Debit,Credit,GST Type,GST Amount,Status,Notes\n"];
    const rows = displayedTransactions.map((t) =>
      `"${t.id}","${t.date}","${t.refNo}","${t.entityName}","${t.counterparty}","${t.accountHead}","${t.category}",${t.debit},${t.credit},"${t.gstType}",${t.gstAmount},"${t.status}","${t.notes}"\n`
    );
    const blob = new Blob([...headers, ...rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `OmniLedger_${selectedEntity}_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#02140d] text-white flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar
        entities={entities}
        selectedEntity={selectedEntity}
        setSelectedEntity={setSelectedEntity}
        onRunReconciliation={handleRunReconciliation}
        isReconciling={isReconciling}
        onExportCSV={handleExportCSV}
        onOpenAuditLogs={() => setIsAuditModalOpen(true)}
        onOpenImport={() => setIsImportModalOpen(true)}
        onOpenAddEntity={() => setIsAddEntityModalOpen(true)}
        onOpenAiCopilot={() => setIsAiCopilotOpen(true)}
        reconciledCount={reconciledCount}
        totalCount={displayedTransactions.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8">
        {/* Metric Overview Cards */}
        <MetricCards
          transactions={displayedTransactions}
          totalRevenue={totalRevenue}
          totalExpense={totalExpense}
          netProfit={netProfit}
          varianceCount={varianceCount}
        />

        {/* Tab Navigation Controls */}
        <div className="flex flex-wrap items-center gap-2 mb-8 bg-[#042017] p-1.5 rounded-2xl border border-emerald-500/30 w-fit">
          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("RECONCILIATION");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "RECONCILIATION"
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md"
                : "text-emerald-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Reconciliation</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("LEDGER");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "LEDGER"
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md"
                : "text-emerald-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Table className="w-3.5 h-3.5" />
            <span>General Ledger</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("OCR");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "OCR"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                : "text-purple-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <ScanLine className="w-3.5 h-3.5 text-pink-400" />
            <span>AI OCR Ingestion</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("FORECAST");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "FORECAST"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                : "text-purple-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
            <span>AI Forecasting</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("RADAR");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "RADAR"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                : "text-purple-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Threat Radar</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("RULES");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "RULES"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                : "text-purple-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>RPA Rules</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("ENTITIES");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "ENTITIES"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                : "text-purple-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Entities ({entities.length - 1})</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("CHARTS");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "CHARTS"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                : "text-purple-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Analytics</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("STATEMENTS");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "STATEMENTS"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                : "text-purple-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>P&L / BS</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("GST");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "GST"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                : "text-purple-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>GST 2B</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab("SANDBOX");
            }}
            className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "SANDBOX"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                : "text-purple-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Sandbox</span>
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === "RECONCILIATION" && (
          <>
            <ReconciliationEngine
              transactions={displayedTransactions}
              onResolveTransaction={handleResolveTransaction}
              isReconciling={isReconciling}
              onRunReconciliation={handleRunReconciliation}
            />
            <GeneralLedgerTable
              transactions={displayedTransactions}
              onAddTransaction={handleAddTransaction}
              onSelectTxn={(t) => setSelectedTxnForDetail(t)}
              onBatchReconcile={handleBatchReconcile}
              entities={entities}
            />
          </>
        )}

        {activeTab === "LEDGER" && (
          <GeneralLedgerTable
            transactions={displayedTransactions}
            onAddTransaction={handleAddTransaction}
            onSelectTxn={(t) => setSelectedTxnForDetail(t)}
            onBatchReconcile={handleBatchReconcile}
            entities={entities}
          />
        )}

        {activeTab === "OCR" && (
          <AiOcrScanner onAutoPostInvoice={handleAddTransaction} />
        )}

        {activeTab === "FORECAST" && (
          <AiForecastingEngine
            totalRevenue={totalRevenue}
            totalExpense={totalExpense}
            netProfit={netProfit}
          />
        )}

        {activeTab === "RADAR" && (
          <AiAnomalyRadar
            transactions={displayedTransactions}
            onResolveAnomaly={handleResolveTransaction}
          />
        )}

        {activeTab === "RULES" && (
          <AutomationRuleBuilder />
        )}

        {activeTab === "ENTITIES" && (
          <EntityManagement
            entities={entities}
            transactions={transactions}
            selectedEntity={selectedEntity}
            setSelectedEntity={setSelectedEntity}
            onOpenAddEntity={() => setIsAddEntityModalOpen(true)}
          />
        )}

        {activeTab === "CHARTS" && (
          <AnalyticsCharts transactions={displayedTransactions} />
        )}

        {activeTab === "STATEMENTS" && (
          <FinancialStatements
            totalRevenue={totalRevenue}
            totalExpense={totalExpense}
            netProfit={netProfit}
            transactions={displayedTransactions}
          />
        )}

        {activeTab === "GST" && (
          <GstTaxReconciler transactions={displayedTransactions} />
        )}

        {activeTab === "SANDBOX" && (
          <FormulaSandbox transactions={displayedTransactions} />
        )}
      </main>

      {/* AI Copilot Modal */}
      <AiCopilotModal
        isOpen={isAiCopilotOpen}
        onClose={() => setIsAiCopilotOpen(false)}
        transactions={displayedTransactions}
        totalRevenue={totalRevenue}
        totalExpense={totalExpense}
        netProfit={netProfit}
      />

      {/* Add Entity Modal */}
      <AddEntityModal
        isOpen={isAddEntityModalOpen}
        onClose={() => setIsAddEntityModalOpen(false)}
        onAddEntity={handleAddEntity}
      />

      {/* Transaction Detail 3-Way Drilldown Modal */}
      <TransactionDetailModal
        txn={selectedTxnForDetail}
        isOpen={Boolean(selectedTxnForDetail)}
        onClose={() => setSelectedTxnForDetail(null)}
        onResolve={handleResolveTransaction}
      />

      {/* Audit Trail Modal */}
      <AuditTrailModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
      />

      {/* Import Sheet Modal */}
      <ImportSheetModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImportBatch={handleImportBatch}
      />

      {/* Footer */}
      <footer className="border-t border-pink-500/20 py-6 px-4 sm:px-8 bg-[#0d041c] text-center font-mono text-xs text-purple-400/80 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto w-full">
        <div>
          OmniLedger AI // Harshada Hariom Goud • MOS Master Financial Suite
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://ashtecfs.in/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-400 transition-colors"
          >
            Ashte CFS Logistics Link
          </a>
          <span>•</span>
          <a
            href="https://www.linkedin.com/in/harshada-goud"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-400 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
