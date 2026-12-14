
"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";

import {
  RiChatFollowUpFill,
  RiCloseLine,
  RiSendPlaneFill,
  RiUserLine,
  RiCalendarLine,
  RiDeleteBin6Line,
  RiLoader4Line,
  RiRefreshLine,
} from "react-icons/ri";

import { base_url } from "../utils";
import { toast } from "react-toastify";

const FollowUpSubUser = ({ leadId }) => {
  const [showFollow, setShowFollow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [followups, setFollowups] = useState([]);

  const [noteData, setNoteData] = useState({
    note: "",
    nextFollowupsData: "",
  });

  // Fetch all followups
  const fetchLead = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${base_url}/sub_user/followups/get/${leadId}`
      );

      if (response.data.success) {
        setFollowups(response.data.followups || []);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to fetch followups"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (leadId) {
      fetchLead();
    }
  }, [leadId]);

  // Add followup
  const handelAdd = async (e) => {
    e.preventDefault();

    if (!noteData.note.trim()) {
      toast.error("Please enter a followup note");
      return;
    }

    try {
      setSubmitting(true);

      const response = await axios.post(
        `${base_url}/sub_user/followups/add`,
        {
          ...noteData,
          leadId,
        }
      );

      if (response.data.success) {
        toast.success(
          response.data.message || "Followup added successfully"
        );

        setNoteData({
          note: "",
          nextFollowupsData: "",
        });

        await fetchLead();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to add followup"
      );
    } finally {
      setSubmitting(false);
    }
  };

 
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this followup?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const response = await axios.delete(
        `${base_url}/sub_user/followups/delete/${id}`
      );

      if (response.data.success) {
        toast.success(
          response.data.message || "Followup deleted successfully"
        );

        setFollowups((prev) =>
          prev.filter((item) => item._id !== id)
        );
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete followup"
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      {/* Floating Button */}
      <button
        type="button"
        onClick={() => {
          setShowFollow((prev) => !prev);
          if (!showFollow) fetchLead();
        }}
        className="fixed bottom-10 right-10 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400 text-2xl text-gray-900 shadow-xl transition hover:scale-105 hover:bg-yellow-500"
        title="Followups"
      >
        <RiChatFollowUpFill />
      </button>

      {/* Followup Panel */}
      {showFollow && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[75vh] max-h-[850px] min-h-[550px] w-[480px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-gray-900 px-5 py-4 text-white">

            <div>
              <h2 className="text-lg font-semibold">
                Follow-up History
              </h2>

              <p className="mt-1 text-xs text-gray-300">
                {followups.length} followups recorded
              </p>
            </div>

            <div className="flex items-center gap-2">

              <button
                type="button"
                onClick={fetchLead}
                disabled={loading}
                className="rounded-lg p-2 text-xl transition hover:bg-gray-700 disabled:opacity-50"
                title="Refresh"
              >
                <RiRefreshLine
                  className={loading ? "animate-spin" : ""}
                />
              </button>

              <button
                type="button"
                onClick={() => setShowFollow(false)}
                className="rounded-full p-2 text-xl transition hover:bg-gray-700"
                title="Close"
              >
                <RiCloseLine />
              </button>

            </div>
          </div>

          {/* Timeline */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-5">

            {loading ? (
              <div className="flex h-full flex-col items-center justify-center text-gray-500">
                <RiLoader4Line className="mb-3 animate-spin text-3xl" />
                <p className="text-sm">
                  Loading followups...
                </p>
              </div>
            ) : followups.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">

                <RiChatFollowUpFill className="mb-3 text-5xl text-gray-300" />

                <p className="font-semibold text-gray-600">
                  No followups yet
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Add your first followup below.
                </p>

              </div>
            ) : (
              followups.map((item) => (
                <div
                  key={item._id}
                  className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                >

                  {/* User Details */}
                  <div className="mb-3 flex items-center justify-between gap-3">

                    <div className="flex min-w-0 items-center gap-2">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-lg text-blue-600">
                        <RiUserLine />
                      </div>

                      <div className="min-w-0">

                        <p className="truncate text-sm font-semibold text-gray-800">
                          {item.createby?.name || "Unknown User"}
                        </p>

                        <p className="text-xs capitalize text-gray-400">
                          {item.createbyModel || "User"}
                        </p>

                      </div>
                    </div>

                    {/* Date and Delete */}
                    <div className="flex shrink-0 items-center gap-2">

                      <span className="text-right text-[11px] text-gray-400">
                        {formatDate(item.createdAt)}
                      </span>

                      <button
                        type="button"
                        disabled={deletingId === item._id}
                        onClick={() => handleDelete(item._id)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-red-500 transition hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
                        title="Delete followup"
                      >
                        {deletingId === item._id ? (
                          <RiLoader4Line className="animate-spin" />
                        ) : (
                          <RiDeleteBin6Line />
                        )}
                      </button>

                    </div>
                  </div>

                  {/* Note */}
                  <div className="rounded-lg bg-gray-50 p-3">

                    <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-700">
                      {item.note}
                    </p>

                  </div>

                </div>
              ))
            )}

          </div>

          {/* Add Followup Form */}
      <form
  onSubmit={handelAdd}
  className="grid grid-cols-4 items-end gap-3 border-t border-gray-200 bg-white p-5"
>
  {/* Note - 2 columns */}
  <div className="col-span-2">
    <label className="mb-2 block text-xs font-semibold text-gray-600">
      Follow-up Note *
    </label>

    <textarea
      value={noteData.note}
      onChange={(e) =>
        setNoteData((prev) => ({
          ...prev,
          note: e.target.value,
        }))
      }
      placeholder="Write note..."
      rows={2}
      className="h-12 w-full resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
    />
  </div>

  {/* Date - 1 column */}
  <div className="col-span-1">
    <label className="mb-2 block text-xs font-semibold text-gray-600">
      <RiCalendarLine className="inline text-blue-600" /> Date
    </label>

    <input
      type="datetime-local"
      value={noteData.nextFollowupsData}
      onChange={(e) =>
        setNoteData((prev) => ({
          ...prev,
          nextFollowupsData: e.target.value,
        }))
      }
      className="h-12 w-full min-w-0 rounded-xl border border-gray-200 px-1 text-[10px] outline-none focus:border-blue-500"
    />
  </div>

  {/* Button - 1 column */}
  <button
    type="submit"
    disabled={submitting || !noteData.note.trim()}
    className="col-span-1 flex h-12 items-center justify-center gap-1 rounded-xl bg-blue-600 px-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
  >
    {submitting ? (
      <RiLoader4Line className="animate-spin" />
    ) : (
      <RiSendPlaneFill />
    )}
    Add
  </button>
</form>
        </div>
      )}
    </>
  );
};

export default FollowUpSubUser;
