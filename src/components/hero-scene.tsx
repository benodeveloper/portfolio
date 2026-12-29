"use client";

import dynamic from "next/dynamic";

// three.js only runs in the browser, and it is heavy: load it after the page, never on the server.
const StackScene = dynamic(() => import("@/components/stack-scene"), { ssr: false, loading: () => null });

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <StackScene />
    </div>
  );
}
