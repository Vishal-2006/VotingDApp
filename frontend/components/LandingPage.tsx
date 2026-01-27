"use client";

import React from "react";
import { useVoterContext } from "../context/VoterContext";
import { Shield, Vote, Users, BarChart3, Zap, ArrowRight, Github } from "lucide-react";

export default function LandingPage() {
  const { connectWallet } = useVoterContext();

  return (
    <div className="min-h-screen bg-[#0a0b14] text-white relative overflow-hidden flex flex-col items-center justify-center">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 w-full flex flex-col items-center">
        {/* Navbar-like logo */}
        <div className="flex items-center gap-2 mb-16">
          <div className="w-12 h-12 grad-blue rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/20">
            <span className="text-2xl font-black italic text-white uppercase tracking-tighter">V</span>
          </div>
          <span className="text-4xl font-black tracking-tighter grad-text">VOTE.IO</span>
        </div>

        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-blue-400 text-xs font-black uppercase tracking-widest animate-fade-in">
            <Zap size={14} fill="currentColor" /> Web3 Governance is Here
          </div>
          
          <h1 className="text-7xl md:text-8xl font-black tracking-tight leading-[0.9] mb-8">
            The Future of <br />
            <span className="grad-text">Decentralized Voting</span>
          </h1>
          
          <p className="text-gray-400 text-xl md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed">
            Secure, anonymous, and transparent voting powered by Ethereum. 
            Join the revolution of trustless governance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <button 
              onClick={connectWallet}
              className="group flex items-center gap-3 bg-white text-black px-10 py-5 rounded-[24px] font-black uppercase tracking-tighter text-lg transition-all hover:bg-emerald-500 hover:text-white hover:scale-105 active:scale-95 shadow-2xl shadow-emerald-500/20"
            >
              Get Started <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <a 
              href="https://github.com/Vishal-2006/VotingDapp" 
              target="_blank"
              className="flex items-center gap-3 bg-white/5 border border-white/10 text-white px-10 py-5 rounded-[24px] font-black uppercase tracking-tighter text-lg transition-all hover:bg-white/10"
            >
              <Github size={20} /> Repository
            </a>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {[
            { 
              title: "Immutable Records", 
              desc: "Every vote is stored permanently on the blockchain, making it impossible to tamper with results.",
              icon: <Shield className="text-blue-400" size={32} />,
              color: "border-blue-500/10 bg-blue-500/5 shadow-blue-500/5"
            },
            { 
              title: "Admin Privacy", 
              desc: "Our unique logic ensures real-time results are strictly restricted to administrative oversight.",
              icon: <Users className="text-emerald-400" size={32} />,
              color: "border-emerald-500/10 bg-emerald-500/5 shadow-emerald-500/5"
            },
            { 
              title: "Instant Results", 
              desc: "Automated tallying provides immediate, verified winners as soon as the election ends.",
              icon: <BarChart3 className="text-purple-400" size={32} />,
              color: "border-purple-500/10 bg-purple-500/5 shadow-purple-500/5"
            }
          ].map((feature, i) => (
            <div key={i} className={`p-10 rounded-[32px] border transition-all hover:scale-105 ${feature.color}`}>
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black mb-4">{feature.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Platform Integration Badge */}
        <div className="mt-32 pt-20 border-t border-white/5 w-full flex flex-col items-center">
          <p className="text-[10px] font-black uppercase text-gray-600 tracking-[0.5em] mb-8">Built with industry standards</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {/* You can add partner logos or technologies here */}
            <span className="text-2xl font-black">ETHEREUM</span>
            <span className="text-2xl font-black">NEXT.JS</span>
            <span className="text-2xl font-black">VIEM</span>
            <span className="text-2xl font-black">HARDHAT</span>
            <span className="text-2xl font-black">SOLIDITY</span>
          </div>
        </div>
      </div>

      {/* Footer Decoration */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
    </div>
  );
}
