'use client'

import useHome from "./home.hook";

export default function Home() {
  const { active, setActive, listRoadMap } = useHome()
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="min-h-screen mx-auto bg-red-700">
        <h1 className="text-3xl font-semibold mb-6">DRX Roadmaps </h1>


      </div>
    </div>
  );
}
