import { Suspense } from "react";
import VerifyForm from "./VerifyForm";

export const dynamic = "force-dynamic";

export default function VerifyPage() {
  return (
    <main className="flex items-center justify-center min-h-screen px-6 bg-gray-50">
      <Suspense fallback={<div>Loading...</div>}>
        <VerifyForm />
      </Suspense>
    </main>
  );
}
