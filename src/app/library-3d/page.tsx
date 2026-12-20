"use client";

import dynamic from "next/dynamic";

const SacredLibrary3D = dynamic(
  () => import("@/components/library3d/SacredLibrary3D").then((m) => m.SacredLibrary3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[100dvh] w-screen items-center justify-center bg-[#0E0E0D] font-mono text-[12px] uppercase tracking-[0.18em] text-[#C9A962]">
        ROTUNDA I · 3D SACRED LIBRARY...
      </div>
    ),
  }
);

export default function Library3DPage() {
  return <SacredLibrary3D />;
}
