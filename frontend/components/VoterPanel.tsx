"use client";
import { useState } from "react";
import { useWriteContract, useReadContract, useWaitForTransactionReceipt } from 'wagmi';
import { VOTING_ABI, VOTING_ADDRESS } from '../lib/contract';

export function VoterPanel() {
  const [candidateName, setCandidateName] = useState("");
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>("");

  const { data: hash, writeContract, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  // 1. Fetch current status to show/hide sections
  const { data: currentStatus } = useReadContract({
    address: VOTING_ADDRESS as `0x${string}`,
    abi: VOTING_ABI,
    functionName: 'currentStatus',
  });

  // 2. Register as Candidate
  const handleRegister = () => {
    writeContract({
      address: VOTING_ADDRESS as `0x${string}`,
      abi: VOTING_ABI,
      functionName: 'registerAsCandidate',
      args: [candidateName],
    });
  };

  // 3. Cast Vote
  const handleVote = () => {
    writeContract({
      address: VOTING_ADDRESS as `0x${string}`,
      abi: VOTING_ABI,
      functionName: 'vote',
      args: [BigInt(selectedCandidateId)],
    });
  };

  return (
    <div className="border-blue-500 border-2 p-6 rounded-lg shadow-lg bg-gray-900 text-white">
      <h2 className="text-2xl font-bold mb-4">Voter Dashboard</h2>

      {/* Registration Phase: Show if currentStatus is 0 (Registration) */}
      {currentStatus === 0 && (
        <section className="mb-8 p-4 bg-gray-800 rounded">
          <h3 className="text-lg font-semibold mb-2">Register as a Candidate</h3>
          <input 
            type="text" 
            placeholder="Enter your name"
            className="text-black p-2 rounded w-full mb-2"
            onChange={(e) => setCandidateName(e.target.value)}
          />
          <button 
            onClick={handleRegister}
            disabled={isPending || isConfirming || !candidateName}
            className="bg-blue-600 hover:bg-blue-700 p-2 rounded w-full transition"
          >
            {isPending ? "Confirming..." : "Submit Registration"}
          </button>
        </section>
      )}

      {/* Voting Phase: Show if currentStatus is 1 (Running) */}
      {currentStatus === 1 && (
        <section className="p-4 bg-gray-800 rounded">
          <h3 className="text-lg font-semibold mb-2">Cast Your Vote</h3>
          <input 
            type="number" 
            placeholder="Candidate ID"
            className="text-black p-2 rounded w-full mb-2"
            onChange={(e) => setSelectedCandidateId(e.target.value)}
          />
          <button 
            onClick={handleVote}
            disabled={isPending || isConfirming || !selectedCandidateId}
            className="bg-purple-600 hover:bg-purple-700 p-2 rounded w-full transition"
          >
            Vote for ID {selectedCandidateId}
          </button>
        </section>
      )}

      {/* Transaction Feedback */}
      {isSuccess && <p className="text-green-400 mt-2">Transaction Successful!</p>}
    </div>
  );
}