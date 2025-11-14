"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import ProfileImageUploader from "@/components/ProfileImageUploader";

export default function SettingsPage() {
  const { data: session, update } = useSession();

  const [image, setImage] = useState(session?.user?.image || "");

  async function saveProfile() {
    const res = await fetch("/api/update-profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image }),
    });

    const data = await res.json();

    if (data.error) toast.error(data.error);
    else {
      toast.success("Profile updated");
      update(); // refresh session
    }
  }

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      {/* Profile Picture Section */}
      <div className="mb-6">
        <p className="font-medium mb-3">Profile Picture</p>

        <ProfileImageUploader
          image={image}
          onChange={(url) => setImage(url)}
        />
      </div>

      {/* Save Button */}
      <button
        className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        onClick={saveProfile}
      >
        Save Changes
      </button>
    </main>
  );
}
