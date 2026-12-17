"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import {
  FiGrid,
  FiUser,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiChevronRight,
} from "react-icons/fi";
import { IoIosPricetags } from "react-icons/io";

// Check these two imports/names against your project

import { base_url } from "../utils";
import { RemoveUser } from "../Store/userStor/UserSlice";
import { FaFileWaveform } from "react-icons/fa6";
import { RiChatFollowUpFill } from "react-icons/ri";
import { MdLeaderboard } from "react-icons/md";
import { SiGoogleadsense, SiProtodotio } from "react-icons/si";

// Change names and paths to match your user pages
const menuGroups = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", icon: FiGrid, path: "/user" },
      { name: "My Form", icon: FaFileWaveform , path: "/user/form" },
      { name: "Create Leads", icon: IoIosPricetags, path: "/user/create_leads" },
      { name: "All Leads", icon: SiGoogleadsense, path: "/user/All_leads" },
      { name: "Follow ups ", icon: MdLeaderboard, path: "/user/followups" },
      { name: "My Task", icon: SiProtodotio, path: "/user/task" },
    ],
  },
];

const UserSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const {User} = useSelector((state) => state.user);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      // Change this to your user logout route
      await axios.get(`${base_url}/user/auth/logout`, {
        withCredentials: true,
      });
      dispatch(RemoveUser());
      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-[76px] items-center gap-3 border-b border-gray-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 text-white">
          <FiUser size={21} />
        </div>
        <div>
          <h2 className="text-[17px] font-bold tracking-tight text-gray-900">
            UserPanel
          </h2>
          <p className="text-[11px] font-medium tracking-wide text-green-700">
           ₹{Number(User?.wallet || 0).toFixed(2)}
          </p>
        </div>
        <button
          onClick={closeMobile}
          aria-label="Close menu"
          className="ml-auto rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
        >
          <FiX size={20} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6">
        {menuGroups.map((group) => (
          <div key={group.title} className="mb-7">
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-gray-400">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map(({ name, icon: Icon, path }) => {
                const active = pathname === path;
                return (
                  <Link
                    key={path}
                    href={path}
                    onClick={closeMobile}
                    className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                      active
                        ? "bg-gray-900 text-white shadow-sm"
                        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Icon
                      size={17}
                      className={
                        active
                          ? "text-white"
                          : "text-gray-400 group-hover:text-gray-700"
                      }
                    />
                    <span className="flex-1">{name}</span>
                    {active && (
                      <FiChevronRight size={15} className="text-gray-300" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-gray-100 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-gray-50 p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-bold uppercase text-gray-700">
            {User?.name?.charAt(0) || "U"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-gray-800">
              {User?.name || "User"}
            </p>
            <p className="truncate text-[11px] text-gray-400">
              {User?.email || ""}
            </p>
          </div>
          {/* <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              User?.active ? "bg-green-500" : "bg-gray-300"
            }`}
          /> */}
        </div>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-500 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FiLogOut size={17} />
          {loggingOut ? "Signing out..." : "Sign Out"}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile header */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-gray-100 bg-white px-5 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-900 text-white">
            <FiUser size={19} />
          </div>
          <span className="font-bold text-gray-900">UserPanel</span>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
        >
          <FiMenu size={22} />
        </button>
      </div>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 border-r border-gray-100 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div onClick={closeMobile} className="absolute inset-0 bg-black/30" />
          <aside className="absolute bottom-0 left-0 top-0 w-[280px] shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export default UserSidebar;