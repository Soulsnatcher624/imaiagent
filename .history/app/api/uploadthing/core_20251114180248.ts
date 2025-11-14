import { createUploadthing, type FileRouter } from "uploadthing/server";

const f = createUploadthing();

export const ourFileRouter = {
  profileImage: f({
    image: { maxFileSize: "4MB" }
  })
    .onUploadComplete(async ({ file }) => {

      // This is all UploadThing v7 needs
      return { uploadedBy: "profile-image" };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
