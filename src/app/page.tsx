'use client'

import { useState } from "react";
import useHome from "./home.hook";
import DesktopQuarter from "@/components/Desktop";
import MobileQuarter from "@/components/Mobile";

export default function Home() {
  const { active, setActive, listRoadMap } = useHome()
  const [year, setYear] = useState('2025')
  return (
    // <div className="min-h-screen bg-slate-50 p-6">
    //   <div className="min-h-screen mx-auto">
    //     <h1 className="text-3xl font-semibold mb-6">DRX Roadmaps </h1>
    //     <div className="hidden md:block bg-white p-8 rounded-lg shadow">
    //       <Desktop items={listRoadMap} active={active} onClick={(id) => setActive(id)} />
    //       <div className="mt-6">
    //         <ListBox item={listRoadMap.find((i) => i.id === active) ?? listRoadMap[0]} />
    //       </div>
    //     </div>
    //     <div className="md:hidden mt-4">
    //       <Mobile items={listRoadMap} active={active} onChange={(id) => setActive(id)} />
    //       <div className="mt-4">
    //         <ListBox item={listRoadMap.find((i) => i.id === active) ?? listRoadMap[0]} />
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div className="min-h-screen flex justify-center bg-white p-4">
      <div className="hidden sm:block">
        <DesktopQuarter list={listRoadMap} />
      </div>


      <div className="md:hidden mt-4">  
        <MobileQuarter list={listRoadMap}  />
      </div>



    </div>
  );
}
