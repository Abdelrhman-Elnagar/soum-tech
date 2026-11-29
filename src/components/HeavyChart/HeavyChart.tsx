"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const HeavyChart = dynamic(
  () => import("./HeavyChart"),
  {
    loading: () => <p>Loading...</p>,
  }
);

export default function Dashboard() {
  const [showChart, setShowChart] = useState(false);

  return (
    <div>
      <button onClick={() => setShowChart(true)}>
        Show Chart
      </button>

      {showChart && <HeavyChart />}
    </div>
  );
}