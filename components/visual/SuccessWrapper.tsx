"use client";

export default function SuccessWrapper({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex items-center justify-center min-h-screen px-6 bg-gray-50 relative">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute blur-3xl bg-indigo-500/30 w-[45rem] h-[45rem] -top-40 -left-40 rounded-full"></div>
        <div className="absolute blur-3xl bg-purple-500/30 w-[40rem] h-[40rem] bottom-0 -right-20 rounded-full"></div>
      </div>

      {/* Content */}
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100 backdrop-blur-sm text-center">
        {children}
      </div>
    </main>
  );
}
