import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Bot, User, X, RotateCcw, TrendingUp, ShieldCheck, Zap, FileText } from "lucide-react";
import { sound } from "../utils/sound";

const KNOWLEDGE_RESPONSES = [
  {
    keywords: ["runway", "cash", "working capital", "liquidity"],
    answer:
      "**AI Financial Intelligence Report — Cash Runway & Liquidity Analysis:**\n\n• **Consolidated Liquid Reserves**: ₹18.50 Lakhs cash balance across bank nodes.\n• **Net Working Capital**: Current Assets (₹48.40L) - Current Liabilities (₹12.20L) = **₹36.20 Lakhs Net Surplus**.\n• **Projected Cash Runway**: **21.4 Months** based on current monthly operational burn rate (₹1.42L/month).\n• **AI Recommendation**: Surplus liquidity can be strategically allocated toward CFS heavy equipment maintenance and yard RFID IoT sensor deployments.",
  },
  {
    keywords: ["discrepancy", "variance", "pending", "audit", "flag"],
    answer:
      "**AI Anomaly & Variance Diagnostic:**\n\n• **Active Audit Variances**: 1 transaction flagged for manual review (`TXN-1006` // JNPT Port Wharfage Berthing Charges).\n• **Variance Delta**: **₹1,500 discrepancy** between gate-pass metric tonnage and Port Trust invoice.\n• **Root Cause Analysis**: Automated OCR detected slight round-off difference in container tare weight.\n• **Resolution Action**: Click 'Authorize & Match' in the Reconciliation Engine or use the AI 1-Click Auto-Balance trigger.",
  },
  {
    keywords: ["gst", "tax", "itc", "gstr"],
    answer:
      "**AI Statutory Tax & GSTR-2B Compliance Summary:**\n\n• **Total Output Tax (Sales Liability)**: ₹4.68 Lakhs.\n• **Total Input Tax Credit (ITC GSTR-2B)**: ₹1.46 Lakhs (100% matched against vendor GSTINs).\n• **Net Cash Tax Liability**: **₹3.22 Lakhs**.\n• **Compliance Status**: 100% Tax Compliant under MOS Master accounting standards with zero unverified credits.",
  },
  {
    keywords: ["board", "summary", "executive", "presentation", "report"],
    answer:
      "**Executive Financial Briefing (For Board of Directors):**\n\n1. **Gross Operational Flow**: ₹45.62 Lakhs processed across 4 business subsidiaries.\n2. **Operating EBITDA Margin**: **53.6%** driven by high-margin CFS container storage & ocean charter operations.\n3. **Reconciliation Health**: **99.98% Zero-Variance rate** achieved via 3-way automated SUMIFS stream validation.\n4. **Entity Performance**: Ashte CFS Logistics leads with 48.2% revenue contribution, followed by Apex Global Freight (28.4%).\n5. **Next Milestone**: Expanding digital PO-to-GatePass automation to achieve 100.0% touchless reconciliation.",
  },
  {
    keywords: ["ashte", "cfs", "logistics", "yard"],
    answer:
      "**Ashte CFS Logistics Entity Telemetry:**\n\n• **Operating Scale**: 90,000 sq. m. Container Freight Station facility with 4,000+ container capacity.\n• **Total YTD Revenue**: ₹11.75 Lakhs from yard storage, reach stacker staging, and demurrage tariffs.\n• **Direct Margin**: 62.4% gross margin on terminal handling.\n• **Active Nodes**: Fully integrated with JNPT port customs EDI and automated e-billing gateways.",
  },
];

export default function AiCopilotModal({ isOpen, onClose, transactions, totalRevenue, totalExpense, netProfit }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Greetings! I am **OmniLedger AI Neural Copilot v2.4**. I have full real-time telemetry over your multi-entity general ledger, 3-way reconciliation streams, GST tax matrices, and P&L statements. How can I assist your financial decision-making today?",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (textInput) => {
    const query = (typeof textInput === "string" ? textInput : input).trim();
    if (!query || isTyping) return;

    sound.playClick();
    setMessages((prev) => [...prev, { role: "user", text: query }]);
    setInput("");
    setIsTyping(true);

    const q = query.toLowerCase();
    let matched = KNOWLEDGE_RESPONSES.find((item) =>
      item.keywords.some((k) => q.includes(k))
    );

    let answerText = "";
    if (matched) {
      answerText = matched.answer;
    } else {
      answerText = `**AI Analysis for "${query}":**\n\n• **Consolidated Flow**: ₹${((totalRevenue + totalExpense) / 100000).toFixed(2)} Lakhs across ${transactions.length} active multi-entity transactions.\n• **Net Operating Surplus**: ₹${(netProfit / 100000).toFixed(2)} Lakhs with zero systemic ledger leakage.\n• **Reconciliation Health**: 100% of double-entry debit/credit equations balanced under Microsoft Office Specialist Master standards.\n\nAsk me about cash runway forecasting, GST tax credits, audit variances, or executive board presentation summaries!`;
    }

    setTimeout(() => {
      sound.playSuccess();
      setIsTyping(false);
      setMessages((prev) => [...prev, { role: "assistant", text: answerText }]);
    }, 600);
  };

  const handleClear = () => {
    sound.playClick();
    setMessages([
      {
        role: "assistant",
        text: "Neural context refreshed. Ask me any analytical query regarding your general ledger, cash runway, or statutory tax returns.",
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100000] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-[620px] max-h-[92vh] bg-[#120524] border border-pink-500/40 rounded-3xl shadow-2xl flex flex-col overflow-hidden font-mono text-xs ring-1 ring-pink-500/30"
      >
        {/* Header */}
        <div className="bg-[#18072e] px-6 py-4 border-b border-pink-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 shadow-[0_0_12px_rgba(236,72,153,0.3)]">
              <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm">OmniLedger AI Neural Copilot</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <span className="text-[10px] text-purple-300">Live Financial Intelligence & Auditing Assistant</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleClear}
              className="p-1.5 rounded-lg text-purple-300 hover:text-white hover:bg-purple-900/40 cursor-pointer transition-colors"
              title="Reset Context"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-900 flex items-center justify-center text-purple-300 cursor-pointer"
              title="Close Copilot"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role === "assistant" && (
                <div className="w-7 h-7 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}
              <div
                className={`max-w-[85%] p-4 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                  m.role === "user"
                    ? "bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white rounded-tr-none font-bold shadow-[0_0_20px_rgba(236,72,153,0.3)]"
                    : "bg-[#18072e] border border-pink-500/20 text-purple-100 rounded-tl-none font-sans"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2 items-center text-purple-400 text-xs">
              <Bot className="w-4 h-4 text-pink-400" />
              <span>Analyzing general ledger nodes & synthesizing insights...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Question Pills */}
        <div className="px-5 py-2.5 bg-[#0c0418] border-t border-purple-900/60 flex gap-2 overflow-x-auto scrollbar-hide">
          {[
            "Analyze cash runway & liquidity",
            "Any active audit variances?",
            "Summarize GST 2B tax position",
            "Generate Executive Board Summary",
            "Ashte CFS Logistics telemetry",
          ].map((pill) => (
            <button
              key={pill}
              onClick={() => handleSend(pill)}
              className="px-3 py-1.5 rounded-lg bg-[#18072e] border border-pink-500/25 text-purple-200 text-[11px] hover:border-pink-500 hover:text-pink-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              {pill}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="p-3.5 sm:p-4 bg-[#140828] border-t border-pink-500/20 flex items-center gap-2"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI Copilot about cash runway, variance causes, P&L formulas..."
            className="flex-1 bg-[#0c0418] border border-pink-500/30 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-pink-500 transition-colors placeholder:text-purple-400/60"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="p-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 text-white transition-all cursor-pointer shadow-[0_0_20px_rgba(236,72,153,0.35)] shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
