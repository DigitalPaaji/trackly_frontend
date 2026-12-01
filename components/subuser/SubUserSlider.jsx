
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import {
  FiGrid,
  FiUsers,
  FiUserPlus,
  FiShield,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiChevronRight,
  FiActivity,
  FiFileText,
  FiBell,
  FiLock,
} from "react-icons/fi";
import { RemoveSuperAdmin } from "../Store/superAdmin/SuperadminSlice";
import { base_url } from "../utils";
import { FaUserFriends } from "react-icons/fa";
import { IoIosPricetags } from "react-icons/io";
import { GrTableAdd } from "react-icons/gr";
import { AiOutlineFolderView } from "react-icons/ai";
import { MdUpcoming } from "react-icons/md";



const SubUserSlider = () => {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();


  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
   const { subUser } = useSelector((state) => state.subUser);



  const menuGroups = [
    {
      title: "OVERVIEW",
      items: [
        {
          name: "Dashboard",
          icon: FiGrid,
          path: "/user-admin",
        },
        
        subUser?.permissions?.includes("Create Lead")? 
        {
          name: "Create Leads",
          icon: GrTableAdd ,
          path: "/user-admin/create-leads",
        }: null,
         subUser?.permissions?.includes("View Lead")?  {
          name: "View Leads",
          icon: AiOutlineFolderView,
          path: "/user-admin/viewleads",
        }: null,
         subUser?.permissions?.includes("FollowUp")?  {
          name: "Follow ups",
          icon: MdUpcoming,
          path: "/user-admin/followups",
        }: null,


        //  {
        //   name: "All Clinets",
        //   icon: FaUserFriends,
        //   path: "/super-admin/clients",
        // },
        //  {
        //   name: "Manage Package",
        //   icon: IoIosPricetags,
        //   path: "/super-admin/allpackages",
        // },
        // {
        //   name: "Analytics",
        //   icon: FiActivity,
        //   path: "/super-admin/analytics",
        // },
    
      ].filter(Boolean),
    },
    // {
    //   title: "MANAGEMENT",
    //   items: [
    //     {
    //       name: "Admins",
    //       icon: FiUsers,
    //       path: "/super-admin/admins",
    //     },
    //     {
    //       name: "Create Admin",
    //       icon: FiUserPlus,
    //       path: "/super-admin/admins/create",
    //     },
    //     {
    //       name: "User Admins",
    //       icon: FiUsers,
    //       path: "/super-admin/user-admins",
    //     },
    //   ],
    // },
    // {
    //   title: "SYSTEM",
    //   items: [
    //     {
    //       name: "Roles & Permissions",
    //       icon: FiShield,
    //       path: "/super-admin/permissions",
    //     },
    //     {
    //       name: "Activity Logs",
    //       icon: FiFileText,
    //       path: "/super-admin/activity-logs",
    //     },
    //     {
    //       name: "Notifications",
    //       icon: FiBell,
    //       path: "/super-admin/notifications",
    //     },
    //   ],
    // },
    // {
    //   title: "PREFERENCES",
    //   items: [
    //     {
    //       name: "Settings",
    //       icon: FiSettings,
    //       path: "/super-admin/settings",
    //     },
    //     {
    //       name: "Security",
    //       icon: FiLock,
    //       path: "/super-admin/security",
    //     },
    //   ],
    // },
  ];

  const isActive = (path) => pathname === path;

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await axios.get(
        `${base_url}/subuser/auth/logout`,
        { withCredentials: true }
      );

      dispatch(RemoveSuperAdmin());
      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const closeMobile = () => setMobileOpen(false);

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-white">
      {/* Logo */}
      <div className="flex h-[76px] items-center gap-3 border-b border-gray-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 text-white">
          <FiShield size={21} />
        </div>

        <div>
          <h2 className="text-[17px] font-bold tracking-tight text-gray-900">
            AdminPanel
          </h2>
          <p className="text-[11px] font-medium tracking-wide text-gray-400">
            SUPER ADMIN
          </p>
        </div>

        <button
          onClick={closeMobile}
          className="ml-auto rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
        >
          <FiX size={20} />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {menuGroups.map((group) => (
          <div key={group.title} className="mb-7">
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-gray-400">
              {group.title}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);

                return (
                  <Link
                    key={item.path}
                    href={item.path}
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

                    <span className="flex-1">{item.name}</span>

                    {active && (
                      <FiChevronRight size={15} className="text-gray-300" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Profile */}
      <div className="border-t border-gray-100 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-gray-50 p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-bold uppercase text-gray-700">
            {subUser?.name?.charAt(0) || "S"}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-gray-800">
              {subUser?.name || "Super Admin"}
            </p>
            <p className="truncate text-[11px] text-gray-400">
              {subUser?.email || "Administrator"}
            </p>
          </div>

          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              subUser?.active ? "bg-green-500" : "bg-gray-300"
            }`}
          />
        </div>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-500 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FiLogOut size={17} />
          {loggingOut ? "Signing out..." : "Sign Out"}
        </button>

        <p className="mt-4 text-center text-[10px] text-gray-300">
          AdminPanel © 2026
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-gray-100 bg-white px-5 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-900 text-white">
            <FiShield size={19} />
          </div>
          <span className="font-bold text-gray-900">AdminPanel</span>
        </div>

        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
        >
          <FiMenu size={22} />
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="fixed lg:hidden  bottom-0 left-0 top-0 z-40  w-[260px] border-r border-gray-100 lg:block">
        <SidebarContent />
      </aside>

<aside className="hidden  bottom-0 left-0 top-0 z-40  w-[260px] border-r border-gray-100 lg:block">
        <SidebarContent />
      </aside>
      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={closeMobile}
            className="absolute inset-0 bg-black/30"
          />

          <aside className="absolute bottom-0 left-0 top-0 w-[280px] shadow-xl">
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
};

export default SubUserSlider;
