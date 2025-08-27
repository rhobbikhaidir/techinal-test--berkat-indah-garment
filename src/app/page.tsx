'use client'

import { useState } from "react";
import useHome from "./home.hook";
import DesktopQuarter from "@/components/Desktop";
import MobileQuarter from "@/components/Mobile";

export default function Home() {
  const { listRoadMap } = useHome()
  return (

    <div className="min-h-screen flex justify-center bg-white p-4">
      <div className="hidden md:block">
        <DesktopQuarter list={listRoadMap} />
      </div>
      <div className="block md:hidden mt-4">
        <MobileQuarter list={listRoadMap} />
      </div>
    </div>
  );
}
