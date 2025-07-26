/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

export default function Settings() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [status, setStatus] = useState("");

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/auth/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update password");
      setStatus("Password updated successfully.");
    } catch (err: any) {
      setStatus(` ${err.message}`);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">⚙️ Settings</h1>

      <div className="bg-white shadow-md rounded p-6 max-w-xl">
        <h2 className="text-xl font-semibold mb-4">Change Password</h2>
        <form onSubmit={handleChangePassword}>
          <input
            className="w-full mb-4 p-3 border rounded"
            type="password"
            placeholder="Current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
          <input
            className="w-full mb-4 p-3 border rounded"
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Update Password
          </button>
        </form>
        {status && <p className="mt-4 text-sm">{status}</p>}
      </div>
    </DashboardLayout>
  );
}
