"use client";

import React from "react";

const VoterCard = ({ voter }: { voter: any }) => {
  return (
    <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:bg-white/[0.05] transition-all group">
      <div className="flex items-center gap-5">
        <div className="w-14 h-14 rounded-2xl bg-[#0a0b14] border border-white/10 flex items-center justify-center relative overflow-hidden group-hover:border-blue-500/30 transition-all">
          <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <span className="text-xl font-black text-white relative z-10">#{voter.voterID?.toString() || "0"}</span>
        </div>
        <div>
          <h4 className="text-lg font-black text-white tracking-tight mb-0.5">{voter.name}</h4>
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{voter._address}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <div className={`flex-1 sm:flex-none text-center px-4 py-2.5 rounded-xl border text-[10px] font-black uppercase tracking-widest ${
          voter.isAllowed 
            ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5" 
            : "border-gray-500/20 text-gray-500 bg-gray-500/5"
        }`}>
          {voter.isAllowed ? "Authorized Access" : "Pending Access"}
        </div>
        <div className={`flex-1 sm:flex-none text-center px-4 py-2.5 rounded-xl border text-[10px] font-black uppercase tracking-widest ${
          voter.hasVoted 
            ? "border-blue-500/20 text-blue-400 bg-blue-500/5" 
            : "border-red-500/20 text-red-500 bg-red-500/5"
        }`}>
          {voter.hasVoted ? "Ballot Cast" : "Awaiting Vote"}
        </div>
      </div>
    </div>
  );
};

export default VoterCard;
