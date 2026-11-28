"use client";

import React from "react";
import { User, MapPin, Package, Lock, LogOut } from "lucide-react";

const Sidebar = ({ activeSection, setActiveSection, handleLogout }) => {
  const menuItems = [
    { id: "profile", label: "Profile", icon: User },
    { id: "address", label: "Addresses", icon: MapPin },
    { id: "orders", label: "Orders", icon: Package },
    { id: "password", label: "Password", icon: Lock },
  ];

  return (
    <div className="w-full lg:w-60 lg:sticky lg:top-28 lg:self-start flex-shrink-0">
      <div className="bg-white border border-[#0D0D0D]/12 rounded-[2px] p-3.5 sm:p-4 lg:p-5">
        <div className="flex items-center justify-between gap-3 mb-3 lg:mb-4 pb-3 lg:pb-3.5 border-b border-[#0D0D0D]/10">
          <h2 className="font-mono-tech text-[10px] font-semibold text-[#64625C] uppercase tracking-[0.26em]">
            Navigation
          </h2>
          <button
            type="button"
            onClick={handleLogout}
            className="lg:hidden inline-flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-[2px] text-[#991B1B] hover:bg-[#991B1B]/6 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em]">
              Sign Out
            </span>
          </button>
        </div>

        <ul className="flex lg:flex-col gap-1.5 lg:gap-1 overflow-x-auto lg:overflow-visible hide-scrollbar pb-0.5 lg:pb-0">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <li key={item.id} className="flex-shrink-0 lg:flex-shrink">
                <button
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`min-h-[44px] lg:w-full text-left px-3.5 py-2.5 lg:py-3 rounded-[2px] transition-colors flex items-center gap-2.5 lg:gap-3 whitespace-nowrap ${
                    active
                      ? "bg-[#0D0D0D] text-[#F6F5F1]"
                      : "text-[#64625C] bg-[#F6F5F1]/60 lg:bg-transparent border border-[#0D0D0D]/10 lg:border-0 hover:bg-[#EAE8E2] hover:text-[#0D0D0D]"
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] lg:tracking-[0.2em]">
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block mt-4 pt-4 border-t border-[#0D0D0D]/10">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full min-h-[44px] text-left px-3.5 py-3 rounded-[2px] text-[#991B1B] hover:bg-[#991B1B]/6 transition-colors flex items-center gap-3"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em]">
              Sign Out
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
