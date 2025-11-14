import { createUploadthing, type FileRouter } from "uploadthing/server";

const f = createUploadthing();

export const ourFileRouter = {
  profileImage: f({
    image: {}   // ← v7 requires empty config
  }).onUploadComplete(async ({ file }) => {
    return { url: file.url }; // client needs this
  }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
