"use client";

import React, { useEffect, useState } from "react";
import { useVoterContext } from "../context/VoterContext";
import { createPublicClient, http, formatEther } from "viem";
import { localhost } from "viem/chains";
import { LogOut, RefreshCw } from "lucide-react";

const Navbar = () => {
  const { currentAccount, connectWallet, switchAccount, disconnectWallet } = useVoterContext();
  const [balance, setBalance] = useState("0");

  const getBalance = async () => {
    if (currentAccount) {
      const publicClient = createPublicClient({ chain: localhost, transport: http() });
      const bal = await publicClient.getBalance({ address: currentAccount as `0x${string}` });
      setBalance(formatEther(bal));
    }
  };

  useEffect(() => {
    getBalance();
  }, [currentAccount]);

  return (
    <nav className="flex justify-between items-center p-6 bg-[#0a0b14]/50 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 grad-blue rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <span className="text-xl font-black italic text-white">V</span>
        </div>
        <div className="text-2xl font-black tracking-tighter grad-text">
          VOTE.IO
        </div>
      </div>

      <div className="flex items-center gap-6">
        {currentAccount && (
          <div className="hidden lg:flex items-center gap-3 bg-white/5 px-5 py-2 rounded-2xl border border-white/5">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 uppercase font-black leading-none">Wallet Balance</span>
              <span className="text-sm font-bold text-white leading-tight">{parseFloat(balance).toFixed(4)} ETH</span>
            </div>
          </div>
        )}

        {currentAccount ? (
          <div className="flex items-center gap-3">
            <div className="group relative">
              <div className="bg-gradient-to-r from-blue-600 to-blue-400 p-[1px] rounded-2xl transition-all group-hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                <div className="bg-[#0a0b14] px-5 py-2.5 rounded-[15px] flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <span className="text-[10px] text-blue-400 font-bold">ETH</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-300">
                    {currentAccount.slice(0, 6)}...{currentAccount.slice(-4)}
                  </span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={switchAccount}
              title="Switch Account"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
            >
              <RefreshCw size={16} />
            </button>

            <button 
              onClick={disconnectWallet}
              title="Disconnect"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={connectWallet}
            className="grad-blue text-white px-8 py-3 rounded-2xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-blue-500/25 flex items-center gap-2"
          >
            Connect Wallet
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
