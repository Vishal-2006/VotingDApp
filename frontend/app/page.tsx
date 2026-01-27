"use client";

import React from "react";
import { useVoterContext } from "../context/VoterContext";
import CandidateCard from "../components/CandidateCard";
import { Award, Users, UserCheck, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { 
    currentAccount,
    candidatesArray, 
    voterCount, 
    candidateCount, 
    winner, 
    isAdmin, 
    votingStatus, 
    startVoting, 
    endVoting,
    resetElection
  } = useVoterContext();

  const getStatusInfo = () => {
    switch(votingStatus) {
      case 0: return { label: "Registration Phase", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" };
      case 1: return { label: "Voting Live", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" };
      case 2: return { label: "Election Ended", color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" };
      default: return { label: "Unknown", color: "text-gray-400", bg: "bg-gray-500/10", border: "border-gray-500/20" };
    }
  };

  const status = getStatusInfo();

  return (
    <div className="max-w-[1400px] mx-auto space-y-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-4">
        <div>
          <h1 className="text-5xl font-black tracking-tighter text-white mb-2">
            Election <span className="grad-text">Live Overview</span>
          </h1>
          <p className="text-gray-500 font-medium">Real-time decentralized voting metrics and administrative control.</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Status Badge */}
          <div className={`flex items-center gap-3 ${status.bg} ${status.border} border px-6 py-3 rounded-2xl`}>
            <div className={`w-2 h-2 rounded-full ${status.color.replace('text', 'bg')} animate-pulse`}></div>
            <span className={`text-[11px] font-black uppercase tracking-[0.2em] ${status.color}`}>{status.label}</span>
          </div>

          {/* Admin Controls */}
          {isAdmin && (
            <div className="flex gap-2">
              {votingStatus === 0 && (
                <button 
                  onClick={startVoting}
                  className="px-6 py-3 bg-white text-black text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-2xl shadow-emerald-500/20"
                >
                  Open Polls
                </button>
              )}
              {votingStatus === 1 && (
                <button 
                  onClick={endVoting}
                  className="px-6 py-3 bg-rose-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-rose-500 hover:scale-105 transition-all duration-300 shadow-2xl shadow-rose-500/20"
                >
                  End Session
                </button>
              )}
              {votingStatus === 2 && (
                <button 
                  onClick={resetElection}
                  className="px-6 py-3 bg-blue-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-blue-500 hover:scale-105 transition-all duration-300 shadow-2xl shadow-blue-500/20"
                >
                  New Election
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: "Candidates", value: candidateCount, icon: <Users size={24} />, color: "text-blue-400", show: true },
          { label: "Registered Voters", value: voterCount, icon: <UserCheck size={24} />, color: "text-green-400", show: true },
          { label: "Total Votes", value: candidatesArray.reduce((acc, c) => acc + Number(c.voteCount || 0), 0), icon: <TrendingUp size={24} />, color: "text-purple-400", show: isAdmin },
          { label: "Voter Turnout", value: voterCount > 0 ? `${Math.round((candidatesArray.reduce((acc, c) => acc + Number(c.voteCount || 0), 0) / voterCount) * 100)}%` : "0%", icon: <Award size={24} />, color: "text-yellow-400", show: isAdmin },
        ].filter(s => s.show).map((stat, i) => (
          <div key={i} className="glass-card rounded-[32px] p-8 group relative overflow-hidden">
            <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-current opacity-[0.03] group-hover:opacity-[0.08] transition-opacity ${stat.color}`}></div>
            <div className="flex items-center gap-6">
              <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 ${stat.color}`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
                <h3 className="text-3xl font-black text-white leading-none">{stat.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Hero Winner Section - ONLY ADMIN SEES */}
      {isAdmin && winner && Number(winner.voteCount) > 0 && (
        <div className="relative group animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-[48px] blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-[#0a0b14]/80 backdrop-blur-3xl border border-white/10 rounded-[48px] p-12 flex flex-col lg:flex-row items-center gap-12 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600 opacity-[0.07] blur-[100px] rounded-full"></div>
            
            <div className="relative z-10 shrink-0">
              <div className="relative p-2 rounded-[40px] bg-gradient-to-br from-yellow-500 via-blue-500 to-emerald-500">
                <div className="w-56 h-56 rounded-[34px] bg-black overflow-hidden shadow-2xl">
                  {winner.imageURI ? (
                    <img src={winner.imageURI} alt="" className="w-full h-full object-cover transition-all duration-700" />
                  ) : (
                    <div className="w-full h-full bg-white/5 flex items-center justify-center">
                      <Users className="text-white/20" size={64} />
                    </div>
                  )}
                </div>
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-black px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-yellow-500/20">
                Current Leader (Admin View)
              </div>
            </div>

            <div className="flex-1 text-center lg:text-left z-10">
              <div className="inline-flex items-center gap-2 bg-yellow-400/10 text-yellow-500 text-[10px] font-black uppercase px-4 py-1.5 rounded-full border border-yellow-400/20 mb-6 tracking-widest">
                <Award size={14} /> Electoral Excellence
              </div>
              <h1 className="text-6xl font-black text-white tracking-tighter mb-4">
                {winner.name}
              </h1>
              <p className="text-gray-400 text-xl font-medium max-w-2xl leading-relaxed mb-8">
                Secured the lead with <span className="text-white font-black underline decoration-blue-500 underline-offset-4">{winner.voteCount?.toString() || "0"} verified ballots</span>. 
                Full results are restricted to administrative oversight.
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl">
                  <span className="block text-[10px] text-gray-500 uppercase font-black mb-1">Total Votes</span>
                  <span className="text-xl font-bold text-white tracking-tight">{winner.voteCount?.toString() || "0"}</span>
                </div>
                <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl">
                  <span className="block text-[10px] text-gray-500 uppercase font-black mb-1">Candidate ID</span>
                  <span className="text-xl font-bold text-white tracking-tight">#{winner.id?.toString() || "0"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Candidate Grid */}
      <div className="space-y-8">
        <div className="flex items-center gap-6">
          <h2 className="text-2xl font-black text-white tracking-tight">Active Candidates</h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent"></div>
        </div>
        
        {candidatesArray.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-10">
            {candidatesArray.map((candidate, i) => (
              <CandidateCard key={i} candidate={candidate} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 glass-card rounded-[48px] border-dashed">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
              <Users className="text-gray-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-400 mb-1">Awaiting Registrations</h3>
            <p className="text-gray-600 text-sm">No active candidates found in the current session.</p>
          </div>
        )}
      </div>
    </div>
  );
}
