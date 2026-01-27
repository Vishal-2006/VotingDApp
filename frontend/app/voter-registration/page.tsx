"use client";

import React, { useState } from "react";
import { useVoterContext } from "../../context/VoterContext";
import VoterCard from "../../components/VoterCard";
import { ShieldCheck, UserPlus, Search, ListFilter } from "lucide-react";

const VoterRegistration = () => {
  const { votersArray, authorizeVoter, isAdmin, votingStatus } = useVoterContext();
  const [formInput, setFormInput] = useState({ name: "", address: "" });
  const [loading, setLoading] = useState(false);

  const isRegistrationClosed = votingStatus !== 0;

  const handleAuthorize = async () => {
    if (isRegistrationClosed) return alert("Registration phase is closed!");
    if (!formInput.name || !formInput.address) return alert("Please fill all fields");
    setLoading(true);
    try {
      await authorizeVoter(formInput.name, formInput.address);
      alert("Voter authorized successfully!");
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase px-4 py-1.5 rounded-full border border-emerald-500/20 mb-6 tracking-widest">
            <ShieldCheck size={14} /> Identity Management
          </div>
          <h1 className="text-5xl font-black text-white tracking-tighter mb-2">
            Voter <span className="grad-text">Authorization</span>
          </h1>
          <p className="text-gray-500 font-medium text-lg">Manage decentralized identity protocols and voting eligibility.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Authorize Form (Admin Only) */}
        {isAdmin ? (
          <div className="lg:col-span-5">
            <div className="glass-card rounded-[48px] p-10 space-y-8 sticky top-24">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-[18px] grad-blue flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                  <UserPlus size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">New Enrollment</h3>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Administrator Tool</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">Legal Identity</label>
                  <div className="relative h-16">
                    <input
                      type="text"
                      disabled={isRegistrationClosed}
                      placeholder={isRegistrationClosed ? "REGISTRATION CLOSED" : "ENTER VOTER FULL NAME"}
                      className="w-full h-full bg-white/5 border border-white/5 rounded-2xl px-6 text-white text-sm font-bold placeholder:text-gray-700 focus:bg-white/10 focus:border-blue-500/30 outline-none transition-all disabled:opacity-50"
                      onChange={(e) => setFormInput({ ...formInput, name: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">Wallet Public Key (0X...)</label>
                  <div className="relative h-16">
                    <input
                      type="text"
                      disabled={isRegistrationClosed}
                      placeholder={isRegistrationClosed ? "ACCESS DENIED" : "AUTHENTICATION ADDRESS"}
                      className="w-full h-full bg-white/5 border border-white/5 rounded-2xl px-6 text-white text-sm font-bold placeholder:text-gray-700 focus:bg-white/10 focus:border-blue-500/30 outline-none transition-all disabled:opacity-50"
                      onChange={(e) => setFormInput({ ...formInput, address: e.target.value })}
                    />
                  </div>
                </div>

                <button
                  onClick={handleAuthorize}
                  disabled={loading || isRegistrationClosed}
                  className={`w-full h-20 rounded-[32px] text-white font-black uppercase tracking-[0.3em] text-sm shadow-2xl transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:grayscale ${isRegistrationClosed ? "bg-rose-500/20 text-rose-500" : "grad-blue shadow-blue-500/20 hover:scale-[1.02]"}`}
                >
                  {loading ? "Authenticating..." : isRegistrationClosed ? (
                    <>Session Locked <ShieldCheck size={20} /></>
                  ) : (
                    <>Authorize Voter <ShieldCheck size={20} /></>
                  )}
                </button>
              </div>

              <div className="p-6 rounded-3xl bg-emerald-500/[0.03] border border-emerald-500/10">
                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Security Protocol</p>
                <p className="text-xs font-medium text-gray-500 leading-relaxed">
                  Encryption keys will be generated upon authorization. This action is irreversible on the blockchain ledger.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-5">
             <div className="glass-card rounded-[48px] p-10 text-center py-20">
                <div className="w-20 h-20 rounded-[28px] bg-white/5 flex items-center justify-center mx-auto mb-8 text-gray-700">
                  <ShieldCheck size={40} />
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Registration Locked</h3>
                <p className="text-gray-500 leading-relaxed">
                  Only the central administration can authorize new accounts for the current voting cycle.
                </p>
             </div>
          </div>
        )}

        {/* Right: Voters List */}
        <div className="lg:col-span-7">
          <div className="glass-card rounded-[48px] p-10 min-h-[600px] border-white/5">
             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400">
                    <ListFilter size={20} />
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight">Access Ledger</h3>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search identity..." 
                    className="w-full bg-black/40 border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-xs font-bold text-white outline-none focus:border-blue-500/50"
                  />
                </div>
             </div>

             <div className="grid grid-cols-1 gap-6">
                {votersArray.length > 0 ? (
                  votersArray.map((voter, i) => (
                    <VoterCard key={i} voter={voter} />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-32 border border-dashed border-white/5 rounded-[40px]">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 text-gray-700">
                      <Search size={32} />
                    </div>
                    <p className="text-gray-600 font-bold uppercase tracking-widest text-xs">No records found on chain</p>
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoterRegistration;
