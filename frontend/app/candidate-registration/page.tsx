"use client";

import React, { useState } from "react";
import { useVoterContext } from "../../context/VoterContext";
import { Upload, User, Calendar, MapPin, CheckCircle } from "lucide-react";

const CandidateRegistration = () => {
  const { uploadToIPFS, addCandidate, isAdmin, votingStatus } = useVoterContext();
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [formInput, setFormInput] = useState({ name: "", age: "", address: "" });
  const [loading, setLoading] = useState(false);

  const isRegistrationClosed = votingStatus !== 0;

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isRegistrationClosed) return alert("Registration is closed!");
    const file = e.target.files?.[0];
    if (file) {
      setLoading(true);
      const url = await uploadToIPFS(file);
      if (url) setFileUrl(url);
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (isRegistrationClosed) return alert("Registration phase is closed!");
    if (!fileUrl) return alert("Please upload an image first");
    if (!formInput.name || !formInput.address || !formInput.age) return alert("Please fill all fields");
    setLoading(true);
    try {
      await addCandidate(formInput.name, formInput.age, formInput.address, fileUrl);
      alert("Candidate registered successfully!");
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center max-w-lg mx-auto">
        <div className="w-24 h-24 rounded-[32px] bg-red-500/10 flex items-center justify-center border border-red-500/20 mb-8 animate-pulse">
          <MapPin size={40} className="text-red-500" />
        </div>
        <h2 className="text-4xl font-black text-white tracking-tighter mb-4">Restricted Access</h2>
        <p className="text-gray-500 text-lg leading-relaxed">
          The candidate registration protocol is strictly limited to <span className="text-white font-bold">Authorized Administrators</span>. 
          Please connect with an administrative wallet.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-500 text-[10px] font-black uppercase px-4 py-1.5 rounded-full border border-blue-500/20 mb-6 tracking-widest">
          <Upload size={14} /> System Enrollment
        </div>
        <h1 className="text-5xl font-black text-white tracking-tighter mb-4">
          Register <span className="grad-text">New Candidate</span>
        </h1>
        <p className="text-gray-500 text-lg font-medium">Inject a new node into the decentralized electoral process.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Image Upload - Glass Card */}
        <div className="lg:col-span-4">
          <div className="glass-card rounded-[48px] p-8 text-center sticky top-24">
            <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-8">Protocol Image</h3>
            <div className="relative group mx-auto">
              <div className={`w-full aspect-[4/5] bg-[#0a0b14] rounded-[40px] border-2 border-dashed flex flex-col items-center justify-center overflow-hidden transition-all duration-500 ${isRegistrationClosed ? "opacity-50 grayscale border-white/5" : "border-white/10 group-hover:border-blue-500/50 group-hover:bg-blue-500/5"}`}>
                {fileUrl ? (
                  <img src={fileUrl} alt="Candidate" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700" />
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-[24px] bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Upload size={32} className="text-gray-600 group-hover:text-blue-500" />
                    </div>
                    <span className="text-xs font-black text-gray-500 uppercase tracking-widest group-hover:text-blue-400">
                      {loading ? "UPLOADING..." : isRegistrationClosed ? "LOCKED" : "SELECT MEDIA"}
                    </span>
                  </>
                )}
                {!isRegistrationClosed && (
                  <input
                    type="file"
                    onChange={handleImageChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                )}
              </div>
            </div>
            <div className="mt-8 space-y-2">
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-600">
                <span>Maximum size</span>
                <span className="text-white">5.0 MB</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-blue-500"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Form - Glass Card */}
        <div className="lg:col-span-8">
          <div className="glass-card rounded-[48px] p-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">
                  Candidate Identity
                </label>
                <div className="relative h-16">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
                  <input
                    type="text"
                    placeholder="ENTER FULL NAME"
                    className="w-full h-full bg-white/5 border border-white/5 rounded-2xl pl-14 pr-6 text-white text-sm font-bold placeholder:text-gray-700 focus:bg-white/10 focus:border-blue-500/30 outline-none transition-all"
                    onChange={(e) => setFormInput({ ...formInput, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">
                  Electoral Age
                </label>
                <div className="relative h-16">
                  <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
                  <input
                    type="number"
                    placeholder="ENTER AGE (18+)"
                    className="w-full h-full bg-white/5 border border-white/5 rounded-2xl pl-14 pr-6 text-white text-sm font-bold placeholder:text-gray-700 focus:bg-white/10 focus:border-blue-500/30 outline-none transition-all"
                    onChange={(e) => setFormInput({ ...formInput, age: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">
                Wallet Authentication Hash (OX...)
              </label>
              <div className="relative h-16">
                <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
                <input
                  type="text"
                  placeholder="CONTRACT ADDRESS OR WALLET ID"
                  className="w-full h-full bg-white/5 border border-white/5 rounded-2xl pl-14 pr-6 text-white text-sm font-bold placeholder:text-gray-700 focus:bg-white/10 focus:border-blue-500/30 outline-none transition-all"
                  onChange={(e) => setFormInput({ ...formInput, address: e.target.value })}
                />
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleSubmit}
                disabled={loading || isRegistrationClosed}
                className={`w-full h-20 rounded-[32px] text-white font-black uppercase tracking-[0.3em] text-sm shadow-2xl transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:grayscale transition-all duration-500 ${isRegistrationClosed ? "bg-white/5 border border-white/10 text-gray-500 cursor-not-allowed" : "grad-blue shadow-blue-500/20 hover:scale-[1.02]"}`}
              >
                {loading ? (
                  <>Initializing Protocol...</>
                ) : isRegistrationClosed ? (
                  <>Phase Restricted <MapPin size={20} /></>
                ) : (
                  <>
                    Confirm Registration <CheckCircle size={20} />
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-4 p-6 rounded-3xl bg-blue-500/[0.03] border border-blue-500/10">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                <CheckCircle size={20} />
              </div>
              <p className="text-xs font-medium text-gray-500 leading-relaxed">
                By submitting, you represent that this candidate is legitimate and has undergone basic verification processes as per DAO guidelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateRegistration;
