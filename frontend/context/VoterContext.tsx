"use client";

import React, { useState, useEffect, createContext, useContext } from "react";
import { createPublicClient, http, createWalletClient, custom, parseEther, formatEther, defineChain } from "viem";
import { localhost } from "viem/chains";
import { VOTING_ABI, VOTING_ADDRESS } from "../lib/contract";
import axios from "axios";

// Define the Hardhat chain explicitly to avoid 1337 vs 31337 conflicts
const hardhatChain = defineChain({
  id: 31337,
  name: "Hardhat",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["http://127.0.0.1:8545"] },
  },
});

interface VoterContextType {
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchAccount: () => Promise<void>;
  currentAccount: string | null;
  candidatesArray: any[];
  votersArray: any[];
  isAdmin: boolean;
  error: string;
  uploadToIPFS: (file: File) => Promise<string | undefined>;
  addCandidate: (name: string, age: string, address: string, image: string) => Promise<void>;
  authorizeVoter: (name: string, address: string) => Promise<void>;
  castVote: (address: string) => Promise<void>;
  candidateCount: number;
  voterCount: number;
  winner: any;
  votingStatus: number;
  startVoting: () => Promise<void>;
  endVoting: () => Promise<void>;
  resetElection: () => Promise<void>;
}

const VoterContext = createContext<VoterContextType | undefined>(undefined);

export const VoterProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentAccount, setCurrentAccount] = useState<string | null>(null);
  const [candidatesArray, setCandidatesArray] = useState<any[]>([]);
  const [votersArray, setVotersArray] = useState<any[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState("");
  const [candidateCount, setCandidateCount] = useState(0);
  const [voterCount, setVoterCount] = useState(0);
  const [winner, setWinner] = useState<any>(null);
  const [votingStatus, setVotingStatus] = useState<number>(0);

  const publicClient = createPublicClient({
    chain: hardhatChain,
    transport: http(),
  });

  // --- CHECK IF WALLET IS CONNECTED ---
  const checkIfWalletIsConnected = async () => {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      try {
        const accounts = await (window as any).ethereum.request({
          method: "eth_accounts",
        });

        if (accounts.length > 0) {
          const address = accounts[0];
          setCurrentAccount(address);
          checkIfAdmin(address);
        }
      } catch (err) {
        console.error("Error checking wallet connection:", err);
      }
    }
  };

  // --- DISCONNECT WALLET ---
  const disconnectWallet = () => {
    setCurrentAccount(null);
    setIsAdmin(false);
  };

  // --- SWITCH ACCOUNT ---
  const switchAccount = async () => {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      try {
        await (window as any).ethereum.request({
          method: "wallet_requestPermissions",
          params: [{ eth_accounts: {} }],
        });
        const accounts = await (window as any).ethereum.request({
          method: "eth_requestAccounts",
        });
        setCurrentAccount(accounts[0]);
        checkIfAdmin(accounts[0]);
      } catch (err) {
        setError("Error switching account");
      }
    }
  };

  // --- CONNECT WALLET ---
  const connectWallet = async () => {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      try {
        const chainId = await (window as any).ethereum.request({ method: "eth_chainId" });
        
        // Hardhat default chainId is 0x7a69 (31337) or 0x539 (1337)
        if (chainId !== "0x7a69" && chainId !== "0x539") {
          try {
            await (window as any).ethereum.request({
              method: "wallet_switchEthereumChain",
              params: [{ chainId: "0x7a69" }], // Try to switch to Hardhat 31337
            });
          } catch (switchError: any) {
            // This error code indicates that the chain has not been added to MetaMask.
            if (switchError.code === 4902) {
              await (window as any).ethereum.request({
                method: "wallet_addEthereumChain",
                params: [{
                  chainId: "0x7a69",
                  chainName: "Hardhat Local",
                  nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
                  rpcUrls: ["http://127.0.0.1:8545"],
                }],
              });
            }
          }
        }

        const [address] = await (window as any).ethereum.request({
          method: "eth_requestAccounts",
        });
        setCurrentAccount(address);
        checkIfAdmin(address);
      } catch (err) {
        setError("Error connecting wallet or switching network");
      }
    } else {
      setError("Please install MetaMask");
    }
  };

  // --- CHECK IF ADMIN ---
  const checkIfAdmin = async (address: string) => {
    try {
      const adminAddress = await publicClient.readContract({
        address: VOTING_ADDRESS,
        abi: VOTING_ABI,
        functionName: "admin",
      }) as string;
      setIsAdmin(adminAddress.toLowerCase() === address.toLowerCase());
    } catch (err) {
      console.error(err);
    }
  };

  // --- UPLOAD TO IPFS ---
  const uploadToIPFS = async (file: File) => {
    if (file) {
      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await axios({
          method: "post",
          url: "https://api.pinata.cloud/pinning/pinFileToIPFS",
          data: formData,
          headers: {
            pinata_api_key: process.env.NEXT_PUBLIC_PINATA_API_KEY,
            pinata_secret_api_key: process.env.NEXT_PUBLIC_PINATA_SECRET_KEY,
            "Content-Type": "multipart/form-data",
          },
        });

        const ImgHash = `https://gateway.pinata.cloud/ipfs/${response.data.IpfsHash}`;
        return ImgHash;
      } catch (err) {
        setError("Error uploading to IPFS");
        console.error(err);
      }
    }
  };

  // --- ADD CANDIDATE ---
  const addCandidate = async (name: string, age: string, address: string, image: string) => {
    if (!name || !age || !address || !image) return setError("Missing info");
    try {
      const walletClient = createWalletClient({
        chain: hardhatChain,
        transport: custom((window as any).ethereum),
      });

      const { request } = await publicClient.simulateContract({
        account: currentAccount as `0x${string}`,
        address: VOTING_ADDRESS,
        abi: VOTING_ABI,
        functionName: "addCandidate",
        args: [address as `0x${string}`, name, age, image],
      });

      const hash = await walletClient.writeContract(request);
      await publicClient.waitForTransactionReceipt({ hash });
      fetchData();
    } catch (err) {
      setError("Error adding candidate");
      console.error(err);
    }
  };

  // --- AUTHORIZE VOTER ---
  const authorizeVoter = async (name: string, address: string) => {
    if (!name || !address) return setError("Missing info");
    try {
      const walletClient = createWalletClient({
        chain: hardhatChain,
        transport: custom((window as any).ethereum),
      });

      const { request } = await publicClient.simulateContract({
        account: currentAccount as `0x${string}`,
        address: VOTING_ADDRESS,
        abi: VOTING_ABI,
        functionName: "authorizeVoter",
        args: [address as `0x${string}`, name],
      });

      const hash = await walletClient.writeContract(request);
      await publicClient.waitForTransactionReceipt({ hash });
      fetchData();
    } catch (err) {
      setError("Error authorizing voter");
      console.error(err);
    }
  };

  // --- CAST VOTE ---
  const castVote = async (address: string) => {
    try {
      const walletClient = createWalletClient({
        chain: hardhatChain,
        transport: custom((window as any).ethereum),
      });

      const { request } = await publicClient.simulateContract({
        account: currentAccount as `0x${string}`,
        address: VOTING_ADDRESS,
        abi: VOTING_ABI,
        functionName: "castVote",
        args: [address as `0x${string}`],
      });

      const hash = await walletClient.writeContract(request);
      await publicClient.waitForTransactionReceipt({ hash });
      fetchData();
    } catch (err) {
      setError("Error casting vote");
      console.error(err);
    }
  };

  // --- START VOTING ---
  const startVoting = async () => {
    try {
      const walletClient = createWalletClient({
        chain: hardhatChain,
        transport: custom((window as any).ethereum),
      });

      const { request } = await publicClient.simulateContract({
        account: currentAccount as `0x${string}`,
        address: VOTING_ADDRESS,
        abi: VOTING_ABI,
        functionName: "startVoting",
      });

      const hash = await walletClient.writeContract(request);
      await publicClient.waitForTransactionReceipt({ hash });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  // --- END VOTING ---
  const endVoting = async () => {
    try {
      const walletClient = createWalletClient({
        chain: hardhatChain,
        transport: custom((window as any).ethereum),
      });

      const { request } = await publicClient.simulateContract({
        account: currentAccount as `0x${string}`,
        address: VOTING_ADDRESS,
        abi: VOTING_ABI,
        functionName: "endVoting",
      });

      const hash = await walletClient.writeContract(request);
      await publicClient.waitForTransactionReceipt({ hash });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  // --- RESET ELECTION ---
  const resetElection = async () => {
    try {
      const walletClient = createWalletClient({
        chain: hardhatChain,
        transport: custom((window as any).ethereum),
      });

      const { request } = await publicClient.simulateContract({
        account: currentAccount as `0x${string}`,
        address: VOTING_ADDRESS,
        abi: VOTING_ABI,
        functionName: "resetElection",
      });

      const hash = await walletClient.writeContract(request);
      await publicClient.waitForTransactionReceipt({ hash });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  // --- FETCH DATA ---
  const fetchData = async () => {
    try {
      const status = await publicClient.readContract({
        address: VOTING_ADDRESS,
        abi: VOTING_ABI,
        functionName: "currentStatus",
      }) as number;
      setVotingStatus(status);

      const candidates = await publicClient.readContract({
        address: VOTING_ADDRESS,
        abi: VOTING_ABI,
        functionName: "getAllCandidates",
        account: currentAccount as `0x${string}` || undefined,
      }) as any[];
      setCandidatesArray([...candidates]);

      const voters = await publicClient.readContract({
        address: VOTING_ADDRESS,
        abi: VOTING_ABI,
        functionName: "getAllVoters",
        account: currentAccount as `0x${string}` || undefined,
      }) as any[];
      setVotersArray([...voters]);

      // Calculate winner
      if (candidates.length > 0) {
        let maxVotes = 0;
        let currentWinner = candidates[0];
        candidates.forEach((c) => {
          if (Number(c.voteCount) > maxVotes) {
            maxVotes = Number(c.voteCount);
            currentWinner = c;
          }
        });
        setWinner(currentWinner);
      }

      setCandidateCount(candidates.length);
      setVoterCount(voters.length);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    checkIfWalletIsConnected();
  }, []);

  useEffect(() => {
    fetchData();
  }, [currentAccount]);

  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length > 0) {
          setCurrentAccount(accounts[0]);
          checkIfAdmin(accounts[0]);
        } else {
          setCurrentAccount(null);
          setIsAdmin(false);
        }
      };

      (window as any).ethereum.on("accountsChanged", handleAccountsChanged);

      return () => {
        (window as any).ethereum.removeListener("accountsChanged", handleAccountsChanged);
      };
    }
  }, []);

  return (
    <VoterContext.Provider
      value={{
        connectWallet,
        disconnectWallet,
        switchAccount,
        currentAccount,
        candidatesArray,
        votersArray,
        isAdmin,
        error,
        uploadToIPFS,
        addCandidate,
        authorizeVoter,
        castVote,
        candidateCount,
        voterCount,
        winner,
        votingStatus,
        startVoting,
        endVoting,
        resetElection,
      }}
    >
      {children}
    </VoterContext.Provider>
  );
};

export const useVoterContext = () => {
  const context = useContext(VoterContext);
  if (!context) throw new Error("useVoterContext must be used within a VoterProvider");
  return context;
};
