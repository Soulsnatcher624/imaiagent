"use client";

import { useState } from "react";
import { UploadButton } from "@/components/utils/uploadthing";
import type { OurFileRouter } from "@/app/api/uploadthing/core";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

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

      <div className="mb-6">
        <p className="font-medium mb-2">Profile Picture</p>

        {image && (
          <img
            src={image}
            alt="profile"
            className="w-24 h-24 rounded-full border object-cover mb-3"
          />
        )}

        <UploadButton<OurFileRouter, "profileImage">
          endpoint="profileImage"
          onClientUploadComplete={(res) => {
            const file = res?.[0];
            if (file?.url) {
              setImage(file.url);
              toast.success("Uploaded!");
            }
          }}
          onUploadError={(err) => toast.error(err.message)}
        />
      </div>

      <button
        className="px-6 py-3 bg-indigo-600 text-white rounded-lg"
        onClick={saveProfile}
      >
        Save Changes
      </button>
    </main>
  );
}
