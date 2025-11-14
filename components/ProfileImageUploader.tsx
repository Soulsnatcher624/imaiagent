"use client";

import { useState } from "react";
import { UploadButton } from "@/components/utils/uploadthing";
import type { OurFileRouter } from "@/app/api/uploadthing/core";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

export default function ProfileImageUploader({ image, onChange }: { image: string; onChange: (url: string) => void }) {
  const [isUploading, setIsUploading] = useState(false);

  return (
    <div className="flex flex-col items-start gap-4">

      {/* Preview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative"
      >
        <img
          src={image || "/default-avatar.png"}
          className="w-24 h-24 rounded-full object-cover shadow"
        />

        {isUploading && (
          <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center text-white text-sm">
            Uploading...
          </div>
        )}
      </motion.div>

      {/* Upload Area */}
      <div className="w-full">
        <UploadButton<OurFileRouter, "profileImage">
          endpoint="profileImage"
          onUploadBegin={() => setIsUploading(true)}
          onClientUploadComplete={(res) => {
            setIsUploading(false);

            const file = res?.[0];
            if (!file?.url) {
              toast.error("Upload failed.");
              return;
            }

            onChange(file.url);
            toast.success("Profile picture updated!");
          }}
          onUploadError={(err) => {
            setIsUploading(false);
            toast.error(err.message);
          }}
          appearance={{
            button:
              "bg-transparent border border-dashed border-indigo-500 px-4 py-2 rounded-lg text-indigo-500 hover:bg-indigo-500 hover:text-white transition font-medium",
          }}
        />
      </div>
    </div>
  );
}
