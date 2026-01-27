# 🗳️ Professional Decentralized Voting DApp (VotingDapp)

A high-performance, secure, and privacy-focused Decentralized Voting application built using **Next.js 15**, **Solidity**, **Hardhat**, and **Viem**. 

## 🚀 Key Features

*   **Premium Dashboard**: High-fidelity Glassmorphism UI with real-time electoral metrics.
*   **Privacy-First Voting**: Smart contract logic ensures that **only the Admin** can see real-time vote counts and the current leader.
*   **Admin Controls**:
    *   Authorized Voter Registration.
    *   Candidate Addition (with Image/Age details).
    *   Election Lifecycle Management: **Start**, **End**, and **Reset** polls.
*   **Responsive Experience**: Built with Tailwind CSS 4 for a seamless mobile and desktop experience.
*   **Decentralized Storage**: Integrated with IPFS (via Pinata) for candidate profiles.

## 🛠️ Tech Stack

*   **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS 4, Lucide Icons.
*   **Web3 Library**: Viem 2.x (Lightweight & Type-safe).
*   **Smart Contracts**: Solidity 0.8.28.
*   **Development Framework**: Hardhat & Hardhat Ignition.
*   **Icons**: Lucide-React.

## 📂 Project Structure

```
├── contract/          # Solidity Smart Contracts & Hardhat Configuration
│   ├── contracts/     # Voting.sol
│   ├── ignition/      # Deployment Modules
│   └── test/          # Smart Contract Tests
└── frontend/          # Next.js Web Application
    ├── app/           # App Router Pages
    ├── components/    # Reusable UI Components
    ├── context/       # Global State (VoterContext)
    └── lib/           # Blockchain Configuration (ABI/Address)
```

## ⚙️ Prerequisites

*   **Node.js**: v20 or higher.
*   **MetaMask**: Installed in your browser.
*   **Hardhat Node**: For local development.

## 🏁 Getting Started

### 1. Smart Contract Setup
```bash
cd contract
npm install
npx hardhat node
```
*In a second terminal, deploy the contract:*
```bash
npx hardhat ignition deploy ./ignition/modules/Voting.ts --network localhost
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Visit `http://localhost:3000` and connect your MetaMask (Set network to `Localhost 8545`).

## 🛡️ Security & Rules

1.  **Admin Visibility**: Voters can see active candidates but cannot see the votes count per candidate.
2.  **Registration Locking**: Once the Admin clicks "Open Polls", no more candidates or voters can be added.
3.  **Unique Voting**: Each authorized user can only cast exactly one vote.
4.  **Reset Mechanism**: The Admin can reset the election state to start a fresh cycle at any time.

## 📄 License
This project is licensed under the MIT License.

---
Developed with 💙 by [Vishal](https://github.com/Vishal-2006)
