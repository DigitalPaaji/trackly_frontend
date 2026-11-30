"use client"
import { all_permissions, base_url } from '@/components/utils'
import axios from 'axios'
import React, { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import {
  FiX,
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiShield,
  FiCheck,
  FiPlus,
  FiEye,
  FiEyeOff,
   FiUsers,
  FiSearch,FiRefreshCw,
} from "react-icons/fi";
import { FaDeleteLeft } from 'react-icons/fa6'


const page = () => {
  const [allSubusers, setAllSubusers] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");


  const getAllUser = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${base_url}/subuser/auth/get`,
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setAllSubusers(response.data.user || []);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch subusers"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllUser();
  }, []);

  // Search filter
  const filteredUsers = useMemo(() => {
    return allSubusers.filter((user) => {
      const query = search.toLowerCase();

      return (
        user.name?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query) ||
        user.phone?.toLowerCase().includes(query) ||
        user.permissions?.some((permission) =>
          permission.toLowerCase().includes(query)
        )
      );
    });
  }, [allSubusers, search]);



  const handelDeleteButton = async(userID)=>{
    try {
        const response = await axios.delete(`${base_url}/subuser/auth/delete/${userID}`)
        const data = await response.data;
        if(data.success){
            const filterData = allSubusers.filter((itm)=>itm._id !==userID)
            setAllSubusers(filterData)
            toast.success(data.message)
        }else{
            toast.error(data.message)
            
        }
    } catch (error) {
        toast.error(error?.response?.data.message)
        
    }
  }




  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Subuser Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your team members and their permissions.
          </p>
        </div>

        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <FiPlus size={18} />
          Create Subuser
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Subusers
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {allSubusers.length}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FiUsers size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Available Permissions Assigned
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {allSubusers.reduce(
                  (total, user) =>
                    total + (user.permissions?.length || 0),
                  0
                )}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <FiShield size={23} />
            </div>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        {/* Table Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-bold text-gray-900">
              All Subusers
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {filteredUsers.length} members found
            </p>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1 sm:w-72">
              <FiSearch className="absolute left-3 top-3.5 text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search subusers..."
                className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <button
              onClick={getAllUser}
              disabled={loading}
              title="Refresh"
              className="rounded-xl border border-gray-200 px-3 text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              <FiRefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
            </button>
          </div>
        </div>


        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Permissions</th>
                <th className="px-6 py-4 text-center">Total</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {loading ? (
                <tr>
                  <td colSpan="4" className="py-16 text-center text-sm text-gray-500">
                    Loading subusers...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-16 text-center">
                    <div className="flex flex-col items-center">
                      <FiUsers size={35} className="mb-3 text-gray-300" />

                      <p className="font-semibold text-gray-700">
                        No subusers found
                      </p>

                      <p className="mt-1 text-sm text-gray-400">
                        Create a new subuser to get started.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="transition hover:bg-gray-50"
                  >
                    {/* User */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-bold text-indigo-600">
                          {user.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {user.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            ID: {user._id.slice(-8)}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="px-6 py-5">
                      <div className="space-y-2">
                        <p className="flex items-center gap-2 text-sm text-gray-600">
                          <FiMail className="text-gray-400" />
                          {user.email}
                        </p>

                        <p className="flex items-center gap-2 text-xs text-gray-500">
                          <FiPhone className="text-gray-400" />
                          {user.phone || "Not provided"}
                        </p>
                      </div>
                    </td>

                    {/* Permissions */}
                    <td className="px-6 py-5">
                      <div className="flex max-w-md flex-wrap gap-2">
                        {user.permissions?.length > 0 ? (
                          user.permissions.map((permission, index) => (
                            <span
                              key={`${permission}-${index}`}
                              className="rounded-lg border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700"
                            >
                              {permission}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-gray-400">
                            No permissions
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Total */}
                    <td className="px-6 py-5 text-center">
                      <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-gray-100 px-2 text-sm font-semibold text-gray-700">
                        {user.permissions?.length || 0}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center">
                        <button onClick={()=>handelDeleteButton(user._id)} className=" cursor-pointer inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-gray-100 px-2 text-sm font-semibold text-red-700 hover:bg-red-200">

                                <FaDeleteLeft  />        
                                   </button>
                      {/* <span >
                        {user.permissions?.length || 0}
                      </span> */}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        {!loading && allSubusers.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-4">
            <p className="text-xs text-gray-500">
              Showing {filteredUsers.length} of {allSubusers.length} subusers
            </p>
          </div>
        )}
      </div>

      {/* Create Popup */}
      {showCreate && (
        <CreateSubuser
          setAllSubusers={setAllSubusers}
          setShowCreate={setShowCreate}
        />
      )}
    </div>
  );
};


const CreateSubuser = ({ setAllSubusers, setShowCreate }) => {
  const [subUserData, setSubUserData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    permissions: [],
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSubUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const togglePermission = (permission) => {
    setSubUserData((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter((item) => item !== permission)
        : [...prev.permissions, permission],
    }));
  };

  const toggleAllPermissions = () => {
    setSubUserData((prev) => ({
      ...prev,
      permissions:
        prev.permissions.length === all_permissions.length
          ? []
          : [...all_permissions],
    }));
  };

  const addSubUser = async (e) => {
    e.preventDefault();

    if (
      !subUserData.name.trim() ||
      !subUserData.email.trim() ||
      !subUserData.password.trim()
    ) {
      return toast.error("Please fill all required fields");
    }

    if (subUserData.permissions.length === 0) {
      return toast.error("Please select at least one permission");
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${base_url}/subuser/auth/create`,
        subUserData,
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        toast.success("Subuser created successfully");

        // Update subuser list
        if (setAllSubusers) {
          setAllSubusers((prev) => [
            response.data.data,
            ...prev,
          ]);
        }

        setShowCreate(false);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to create subuser"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={() => !loading && setShowCreate(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <FiUser size={20} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Create Subuser
                </h2>
                <p className="text-xs text-gray-500">
                  Add a new team member to your account
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => setShowCreate(false)}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <FiX size={21} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={addSubUser}>
          <div className="max-h-[70vh] space-y-5 overflow-y-auto px-6 py-5">

            {/* Basic Details */}
            <div>
              <h3 className="mb-3 text-sm font-semibold text-gray-800">
                Basic Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Full Name *
                  </label>

                  <div className="relative">
                    <FiUser className="absolute left-3 top-3.5 text-gray-400" />

                    <input
                      name="name"
                      value={subUserData.name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Email Address *
                  </label>

                  <div className="relative">
                    <FiMail className="absolute left-3 top-3.5 text-gray-400" />

                    <input
                      type="email"
                      name="email"
                      value={subUserData.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>

                  <div className="relative">
                    <FiPhone className="absolute left-3 top-3.5 text-gray-400" />

                    <input
                      type="tel"
                      name="phone"
                      value={subUserData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Password *
                  </label>

                  <div className="relative">
                    <FiLock className="absolute left-3 top-3.5 text-gray-400" />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={subUserData.password}
                      onChange={handleChange}
                      placeholder="Create password"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-11 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Permissions */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                    <FiShield className="text-indigo-600" />
                    Permissions
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Choose what this user can access
                  </p>
                </div>

                <button
                  type="button"
                  onClick={toggleAllPermissions}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  {subUserData.permissions.length === all_permissions.length
                    ? "Deselect All"
                    : "Select All"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {all_permissions.map((item) => {
                  const selected =
                    subUserData.permissions.includes(item);

                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => togglePermission(item)}
                      className={`flex items-center gap-2 rounded-xl border p-3 text-left text-sm font-medium capitalize transition ${
                        selected
                          ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                          : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          selected
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-gray-300"
                        }`}
                      >
                        {selected && <FiCheck size={11} />}
                      </span>

                      {item}
                    </button>
                  );
                })}
              </div>

              <p className="mt-2 text-xs text-gray-400">
                {subUserData.permissions.length} of{" "}
                {all_permissions.length} permissions selected
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 border-t border-gray-100 bg-gray-50 px-6 py-4">
            <button
              type="button"
              disabled={loading}
              onClick={() => setShowCreate(false)}
              className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiPlus size={17} />
              {loading ? "Creating..." : "Create Subuser"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};



export default page