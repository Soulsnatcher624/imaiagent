import { createUploadthing, type FileRouter } from "uploadthing/server";

const f = createUploadthing();

export const ourFileRouter = {
  profileImage: f({ image: {} })
    .onUploadComplete(async ({ file }) => {

      return {
        url: file.url,          // client needs this
        name: file.name,        // useful but optional
        key: file.key           // optional
      };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
