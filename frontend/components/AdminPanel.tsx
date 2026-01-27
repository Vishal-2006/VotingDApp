"use client";
import { useWriteContract } from 'wagmi';
import { VOTING_ABI, VOTING_ADDRESS } from '../lib/contract';

export function AdminPanel() {
  const { writeContract, isPending } = useWriteContract();

  const handleStart = () => {
    writeContract({
      address: VOTING_ADDRESS as `0x${string}`,
      abi: VOTING_ABI,
      functionName: 'startVoting',
    });
  };

  return (
    <div className="border-red-500 border-2 p-5 rounded">
      <h2 className="font-bold">Admin Dashboard</h2>
      <button 
        onClick={handleStart} 
        disabled={isPending}
        className="bg-green-600 p-2 text-white rounded mt-2"
      >
        {isPending ? "Starting..." : "Start Voting"}
      </button>
    </div>
  );
}