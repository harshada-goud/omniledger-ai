import { useState } from "react";
import {
  Search,
  Plus,
  CheckCircle,
  AlertCircle,
  CheckSquare,
  Square,
  Layers,
  Calendar,
  Eye,
} from "lucide-react";
import { sound } from "../utils/sound";

export default function GeneralLedgerTable({
  transactions,
  onAddTransaction,
  onSelectTxn,
  onBatchReconcile,
  entities,
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedIds, setSelectedIds] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState("TABLE"); // 'TABLE' | 'CARDS'

  // Form State
  const [newTxn, setNewTxn] = useState({
    entity: "ASHTE_CFS",
    entityName: "Ashte CFS Logistics Pvt. Ltd.",
    counterparty: "",
    accountHead: "Logistics Handling",
    category: "Revenue",
    amount: "",
    type: "CREDIT",
    gstType: "IGST (18%)",
    notes: "",
  });

  const filtered = transactions.filter((t) => {
    const matchesSearch =
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.refNo.toLowerCase().includes(search.toLowerCase()) ||
      t.counterparty.toLowerCase().includes(search.toLowerCase()) ||
      t.accountHead.toLowerCase().includes(search.toLowerCase()) ||
      t.entityName.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" ? true : t.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const toggleSelectAll = () => {
    sound.playClick();
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((t) => t.id));
    }
  };

  const toggleSelect = (id, e) => {
    e.stopPropagation();
    sound.playClick();
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBatchAction = () => {
    sound.playSuccess();
    onBatchReconcile(selectedIds);
    setSelectedIds([]);
  };

  const handleSubmitNew = (e) => {
    e.preventDefault();
    if (!newTxn.counterparty || !newTxn.amount) return;

    sound.playSuccess();
    const amt = parseFloat(newTxn.amount);
    const gstRate = newTxn.gstType.includes("18%") ? 0.18 : newTxn.gstType.includes("12%") ? 0.12 : 0;
    const gstAmt = amt * gstRate;

    const matchedEnt = entities?.find((ent) => ent.id === newTxn.entity);

    const created = {
      id: `TXN-${1000 + transactions.length + 1}`,
      date: new Date().toISOString().split("T")[0],
      refNo: `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      entity: newTxn.entity,
      entityName: matchedEnt ? matchedEnt.name : "Ashte CFS Logistics",
      counterparty: newTxn.counterparty,
      accountHead: newTxn.accountHead,
      category: newTxn.category,
      debit: newTxn.type === "DEBIT" ? amt : 0,
      credit: newTxn.type === "CREDIT" ? amt : 0,
      gstType: newTxn.gstType,
      gstAmount: gstAmt,
      bankRef: `AUTO-REF-${Math.floor(100000 + Math.random() * 900000)}`,
      status: "RECONCILED",
      matched: true,
      variance: 0,
      notes: newTxn.notes || "Manual ledger entry reconciled via OmniLedger AI.",
    };

    onAddTransaction(created);
    setIsAddModalOpen(false);
    setNewTxn({
      entity: "ASHTE_CFS",
      entityName: "Ashte CFS Logistics Pvt. Ltd.",
      counterparty: "",
      accountHead: "Logistics Handling",
      category: "Revenue",
      amount: "",
      type: "CREDIT",
      gstType: "IGST (18%)",
      notes: "",
    });
  };

  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-pink-500/30 p-5 sm:p-8 shadow-2xl">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <span>Multi-Entity General Ledger</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-pink-500/10 text-pink-400 font-mono">
              {filtered.length} Entries
            </span>
          </h2>
          <p className="text-xs font-mono text-purple-300/80">
            Click on any transaction row to inspect 3-way reconciliation streams.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search ref, counterparty, head..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-[#140628] border border-pink-500/30 rounded-2xl pl-10 pr-4 py-2 text-xs font-mono text-white placeholder:text-purple-400/60 outline-none focus:border-pink-500 transition-colors w-full sm:w-56"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1 bg-[#140628] border border-pink-500/30 rounded-2xl p-1 text-xs font-mono">
            {["ALL", "RECONCILED", "PENDING_AUDIT"].map((st) => (
              <button
                key={st}
                onClick={() => {
                  sound.playClick();
                  setStatusFilter(st);
                }}
                className={`px-3 py-1.5 rounded-xl transition-colors cursor-pointer ${
                  statusFilter === st
                    ? "bg-pink-500 text-white font-bold"
                    : "text-purple-300 hover:text-white"
                }`}
              >
                {st === "PENDING_AUDIT" ? "PENDING" : st}
              </button>
            ))}
          </div>

          {/* Add Entry Button */}
          <button
            onClick={() => {
              sound.playClick();
              setIsAddModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-mono text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>POST ENTRY</span>
          </button>
        </div>
      </div>

      {/* Bulk Action Bar if Selected */}
      {selectedIds.length > 0 && (
        <div className="mb-4 p-3 bg-gradient-to-r from-pink-500/20 to-purple-900/30 border border-pink-500/40 rounded-2xl flex items-center justify-between font-mono text-xs text-purple-200">
          <span className="font-bold text-pink-300">
            {selectedIds.length} transactions selected
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleBatchAction}
              className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-colors cursor-pointer"
            >
              Batch Auto-Reconcile ({selectedIds.length})
            </button>
            <button
              onClick={() => setSelectedIds([])}
              className="px-3 py-1.5 rounded-xl bg-purple-950 text-purple-300 cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Ledger Table */}
      <div className="overflow-x-auto rounded-2xl border border-pink-500/20">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-[#18072e] text-purple-300 uppercase text-[10px] tracking-wider border-b border-pink-500/20">
            <tr>
              <th className="p-3.5 pl-4 w-10">
                <button
                  onClick={toggleSelectAll}
                  className="text-purple-400 hover:text-pink-400 cursor-pointer"
                >
                  {selectedIds.length === filtered.length && filtered.length > 0 ? (
                    <CheckSquare className="w-4 h-4 text-pink-500" />
                  ) : (
                    <Square className="w-4 h-4" />
                  )}
                </button>
              </th>
              <th className="p-3.5">Txn ID / Date</th>
              <th className="p-3.5">Entity</th>
              <th className="p-3.5">Counterparty & Head</th>
              <th className="p-3.5">GST Tax (INR)</th>
              <th className="p-3.5 text-right">Debit (Dr)</th>
              <th className="p-3.5 text-right">Credit (Cr)</th>
              <th className="p-3.5 text-center">Status</th>
              <th className="p-3.5 text-center w-12">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-pink-500/10 text-purple-100">
            {filtered.map((t) => {
              const isSelected = selectedIds.includes(t.id);
              return (
                <tr
                  key={t.id}
                  onClick={() => {
                    sound.playClick();
                    onSelectTxn(t);
                  }}
                  className={`hover:bg-pink-500/10 transition-colors cursor-pointer ${
                    isSelected ? "bg-pink-500/15" : ""
                  }`}
                >
                  <td className="p-3.5 pl-4" onClick={(e) => toggleSelect(t.id, e)}>
                    {isSelected ? (
                      <CheckSquare className="w-4 h-4 text-pink-500" />
                    ) : (
                      <Square className="w-4 h-4 text-purple-400" />
                    )}
                  </td>
                  <td className="p-3.5">
                    <div className="font-bold text-white">{t.id}</div>
                    <div className="text-[10px] text-purple-400">{t.date}</div>
                  </td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded-md bg-purple-950 border border-purple-800 text-[10px] text-pink-300 font-bold">
                      {t.entityName}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <div className="font-bold text-white">{t.counterparty}</div>
                    <div className="text-[11px] text-purple-300/80">{t.accountHead}</div>
                  </td>
                  <td className="p-3.5">
                    <div>₹{t.gstAmount.toLocaleString()}</div>
                    <div className="text-[10px] text-purple-400">{t.gstType}</div>
                  </td>
                  <td className="p-3.5 text-right font-bold text-rose-400">
                    {t.debit > 0 ? `₹${t.debit.toLocaleString()}` : "—"}
                  </td>
                  <td className="p-3.5 text-right font-bold text-emerald-400">
                    {t.credit > 0 ? `₹${t.credit.toLocaleString()}` : "—"}
                  </td>
                  <td className="p-3.5 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        t.status === "RECONCILED"
                          ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                          : "bg-rose-500/15 border-rose-500/30 text-rose-400"
                      }`}
                    >
                      {t.status === "RECONCILED" ? (
                        <>
                          <CheckCircle className="w-3 h-3" /> MATCHED
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3 h-3" /> AUDIT FLAG
                        </>
                      )}
                    </span>
                  </td>
                  <td className="p-3.5 text-center text-purple-400 hover:text-pink-400">
                    <Eye className="w-4 h-4 mx-auto" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Post Entry Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#140828] border border-pink-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-1">Post General Ledger Entry</h3>
            <p className="text-xs font-mono text-purple-300 mb-4">
              Enter transaction parameters for immediate SUMIFS cross-validation.
            </p>

            <form onSubmit={handleSubmitNew} className="space-y-3 font-mono text-xs">
              <div>
                <label className="block text-purple-300 mb-1">Entity</label>
                <select
                  value={newTxn.entity}
                  onChange={(e) => setNewTxn({ ...newTxn, entity: e.target.value })}
                  className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none cursor-pointer"
                >
                  {entities?.filter((e) => e.id !== "ALL").map((ent) => (
                    <option key={ent.id} value={ent.id}>
                      {ent.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-purple-300 mb-1">Counterparty / Vendor</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maersk India, Indian Oil Corp"
                  value={newTxn.counterparty}
                  onChange={(e) => setNewTxn({ ...newTxn, counterparty: e.target.value })}
                  className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-purple-300 mb-1">Amount (₹ INR)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 250000"
                    value={newTxn.amount}
                    onChange={(e) => setNewTxn({ ...newTxn, amount: e.target.value })}
                    className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500"
                  />
                </div>
                <div>
                  <label className="block text-purple-300 mb-1">Entry Type</label>
                  <select
                    value={newTxn.type}
                    onChange={(e) => setNewTxn({ ...newTxn, type: e.target.value })}
                    className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none cursor-pointer"
                  >
                    <option value="CREDIT">Credit (Revenue / Inflow)</option>
                    <option value="DEBIT">Debit (Expense / Asset Inflow)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-purple-300 mb-1">Account Head & Description</label>
                <input
                  type="text"
                  placeholder="e.g. CFS Yard Storage & Handling"
                  value={newTxn.accountHead}
                  onChange={(e) => setNewTxn({ ...newTxn, accountHead: e.target.value })}
                  className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-purple-950 text-purple-300 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold cursor-pointer shadow-md"
                >
                  Post to Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
