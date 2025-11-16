"use client";

import dynamic from "next/dynamic";

export function lazy(componentPath: string) {
  return dynamic(() => import(componentPath), {
    ssr: false,
    loading: () => (
      <div className="w-full h-40 animate-pulse bg-gray-100/60 rounded-xl" />
    ),
  });
}
