import { useState } from "react";
import { Building2, X, Plus, CheckCircle, ShieldCheck } from "lucide-react";
import { sound } from "../utils/sound";

export default function AddEntityModal({ isOpen, onClose, onAddEntity }) {
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    location: "",
    domain: "Logistics & Supply Chain",
    gstin: "",
    openingBalance: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.code) return;

    sound.playSuccess();
    const newEntity = {
      id: `ENT_${formData.code.toUpperCase().replace(/[^A-Z0-9]/g, "_")}`,
      name: formData.name,
      code: formData.code.toUpperCase(),
      location: formData.location || "Navi Mumbai, Maharashtra",
      domain: formData.domain,
      gstin: formData.gstin || "27AAAAA0000A1Z5",
      openingBalance: parseFloat(formData.openingBalance) || 0,
      createdAt: new Date().toISOString().split("T")[0],
    };

    onAddEntity(newEntity);
    onClose();
    setFormData({
      name: "",
      code: "",
      location: "",
      domain: "Logistics & Supply Chain",
      gstin: "",
      openingBalance: "",
    });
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
            <Building2 className="w-5 h-5 text-pink-400" />
            <h3 className="text-base font-bold text-white uppercase">
              Register New Business Entity
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-900 flex items-center justify-center text-purple-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-purple-300 text-[11px]">
          Add a multi-entity subsidiary to participate in automated ledger normalization and cross-entity balancing.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3 pt-2">
          <div>
            <label className="block text-purple-300 mb-1">Entity / Corporate Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Ashte Cold Chain Logistics Ltd."
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-purple-300 mb-1">Entity Code *</label>
              <input
                type="text"
                required
                placeholder="e.g. ENT-05"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500"
              />
            </div>

            <div>
              <label className="block text-purple-300 mb-1">Domain / Industry</label>
              <select
                value={formData.domain}
                onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none cursor-pointer"
              >
                <option value="Logistics & Supply Chain">Logistics & Supply Chain (CFS)</option>
                <option value="Healthcare & Pharma">Healthcare & Pharmaceuticals</option>
                <option value="Ocean Freight & Port Operations">Ocean Freight & Port Operations</option>
                <option value="Retail & E-Commerce Delivery">Retail & E-Commerce Delivery</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-purple-300 mb-1">Facility / Yard Location</label>
              <input
                type="text"
                placeholder="e.g. Panvel Yard, Raigad"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500"
              />
            </div>

            <div>
              <label className="block text-purple-300 mb-1">Opening Balance (₹)</label>
              <input
                type="number"
                placeholder="e.g. 500000"
                value={formData.openingBalance}
                onChange={(e) => setFormData({ ...formData, openingBalance: e.target.value })}
                className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-purple-300 mb-1">GSTIN Tax Registration Number</label>
            <input
              type="text"
              placeholder="e.g. 27AAACA1234F1Z9"
              value={formData.gstin}
              onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
              className="w-full bg-[#1e0a38] border border-pink-500/30 rounded-xl p-2.5 text-white outline-none focus:border-pink-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-purple-950 text-purple-300 font-bold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Register Entity</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
