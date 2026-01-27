"use client";

import React from "react";
import Image from "next/image";
import { useVoterContext } from "../context/VoterContext";

import { User, ArrowUpRight } from "lucide-react";

const CandidateCard = ({ candidate }: { candidate: any }) => {
  const { castVote, votingStatus, isAdmin } = useVoterContext();

  const getButtonState = () => {
    switch(votingStatus) {
      case 0: return { text: "Polls Pending", disabled: true, className: "bg-white/5 text-gray-500 border border-white/5" };
      case 1: return { text: "Cast Your Vote", disabled: false, className: "bg-white text-black hover:bg-emerald-500 hover:text-white" };
      case 2: return { text: "Election Ended", disabled: true, className: "bg-rose-500/10 text-rose-500 border border-rose-500/20" };
      default: return { text: "Unknown State", disabled: true, className: "bg-white/5" };
    }
  };

  const btn = getButtonState();

  return (
    <div className="glass-card rounded-[40px] p-6 group transition-all duration-500 hover:translate-y-[-8px]">
      <div className="relative mb-6">
        <div className="aspect-[4/5] rounded-[32px] overflow-hidden bg-[#0d0e1a] border border-white/5 relative group">
          {candidate.imageURI ? (
            <img
              src={candidate.imageURI}
              alt={candidate.name}
              className={`w-full h-full object-cover transition-transform duration-700 ${!btn.disabled && "group-hover:scale-110"}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-800">
              <User size={64} />
            </div>
          )}
          
          {/* Vote Overlay */}
          {!btn.disabled && <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />}
          
          <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
            <p className="text-[10px] font-black uppercase text-blue-400 tracking-tighter">ID: {candidate.id.toString()}</p>
          </div>
        </div>

        {/* Floating Vote Count - ONLY FOR ADMIN */}
        {isAdmin && (
          <div className={`absolute -bottom-4 right-6 px-6 py-3 rounded-2xl shadow-2xl border ${votingStatus === 1 ? "bg-emerald-600 text-white border-emerald-400/20" : "bg-blue-600 text-white border-blue-400/20 shadow-blue-500/40"}`}>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Votes</p>
            <h4 className="text-xl font-black leading-none">{candidate.voteCount?.toString() || "0"}</h4>
          </div>
        )}
      </div>

      <div className="px-2 pt-2">
        <h3 className="text-2xl font-black text-white tracking-tight mb-1 truncate">{candidate.name}</h3>
        <p className="text-gray-500 text-sm font-medium mb-6 uppercase tracking-widest flex items-center gap-2">
          {candidate._address.slice(0, 6)}...{candidate._address.slice(-4)}
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
        </p>

        <button
          onClick={() => !btn.disabled && castVote(candidate._address)}
          disabled={btn.disabled}
          className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 disabled:cursor-not-allowed ${btn.className}`}
        >
          {btn.text} {!btn.disabled && <ArrowUpRight size={18} />}
        </button>
      </div>
    </div>
  );
};

export default CandidateCard;
