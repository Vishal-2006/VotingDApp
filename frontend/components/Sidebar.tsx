"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, UserPlus, FileText } from "lucide-react";

const Sidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={18} /> },
    { name: "Registration", path: "/candidate-registration", icon: <UserPlus size={18} /> },
    { name: "Voters", path: "/voter-registration", icon: <Users size={18} /> },
  ];

  return (
    <aside className="w-72 bg-[#0a0b14] min-h-screen border-r border-white/5 p-8 sticky top-0 h-screen">
      <div className="flex flex-col h-full">
        <div className="space-y-3 mb-12">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] px-4">Management</p>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group hover:bg-white/5 ${
                  pathname === item.path
                    ? "bg-blue-600/10 text-white border border-blue-500/20 shadow-[0_0_20px_rgba(37,99,235,0.05)]"
                    : "text-gray-500"
                }`}
              >
                <div className={`transition-colors duration-300 ${pathname === item.path ? "text-blue-400" : "group-hover:text-gray-300"}`}>
                  {item.icon}
                </div>
                <span className="font-bold text-sm tracking-tight">{item.name}</span>
                {pathname === item.path && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,1)]"></div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
