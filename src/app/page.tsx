"use client";

import { useState } from "react";
import { graph, locations } from "@/utils/graphData";
import { dijkstra } from "@/utils/dijkstra";
import { nodeCoordinates } from "@/utils/nodeCoordinates";

// ==========================================
// 1. KOMPONEN VISUALISASI PETA GRAF
// ==========================================
const GraphMap = ({ currentPath = [] }: { currentPath?: string[] }) => {
  const edges: { from: string; to: string; distance: number }[] = [];
  const processedEdges = new Set<string>();

  for (const from in graph) {
    for (const to in graph[from]) {
      const edgeId = [from, to].sort().join('-');
      if (!processedEdges.has(edgeId)) {
        edges.push({ from, to, distance: graph[from][to] });
        processedEdges.add(edgeId);
      }
    }
  }

  const isEdgeOnPath = (from: string, to: string) => {
    // Pengaman ekstra: Jika rute kosong atau kurang dari 2 titik, kembalikan false
    if (!currentPath || currentPath.length < 2) return false;
    
    for (let i = 0; i < currentPath.length - 1; i++) {
      if (
        (currentPath[i] === from && currentPath[i + 1] === to) ||
        (currentPath[i] === to && currentPath[i + 1] === from)
      ) {
        return true;
      }
    }
    return false;
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-center text-gray-800">Visualisasi Peta Graf</h2>
      
      <div className="flex-1 flex items-center justify-center">
        <svg viewBox="0 0 100 105" className="w-full h-auto bg-white rounded border shadow-sm">
          {/* Menggambar Garis (Edges) */}
          {edges.map(({ from, to, distance }, index) => {
            const start = nodeCoordinates[from];
            const end = nodeCoordinates[to];
            const active = isEdgeOnPath(from, to);
            
            if (!start || !end) return null;

            return (
              <g key={`edge-${index}`}>
                <line 
                  x1={start.x} y1={start.y} 
                  x2={end.x} y2={end.y} 
                  className={`transition-all duration-500 ${active ? 'stroke-blue-600 stroke-[1.5]' : 'stroke-gray-300 stroke-[0.5]'}`}
                  strokeLinecap="round"
                />
                <text 
                  x={(start.x + end.x) / 2} 
                  y={(start.y + end.y) / 2 - 1.5} 
                  className={`text-[2.8px] font-bold ${active ? 'fill-blue-800' : 'fill-gray-500'}`}
                  textAnchor="middle"
                  style={{ paintOrder: 'stroke', stroke: 'white', strokeWidth: '0.8px' }}
                >
                  {distance} km
                </text>
              </g>
            );
          })}

          {/* Menggambar Titik (Nodes) */}
          {Object.keys(nodeCoordinates).map(nodeName => {
            const { x, y } = nodeCoordinates[nodeName];
            
            const safePath = currentPath || [];
            const isActive = safePath.includes(nodeName);
            const isStart = safePath[0] === nodeName;
            const isEnd = safePath[safePath.length - 1] === nodeName && safePath.length > 1;

            let circleClass = "stroke-gray-400 stroke-[0.5] fill-white";
            if (isActive) circleClass = "stroke-blue-700 stroke-[1] fill-blue-100";
            if (isStart) circleClass = "stroke-green-700 stroke-[1] fill-green-100";
            if (isEnd) circleClass = "stroke-red-700 stroke-[1] fill-red-100";

            return (
              <g key={`node-${nodeName}`}>
                <circle cx={x} cy={y} r="2.5" className={`transition-all duration-500 z-10 ${circleClass}`} />
                <text 
                  x={x} y={y + 6} 
                  className={`text-[3.2px] font-bold text-center ${isActive ? 'fill-gray-900' : 'fill-gray-600'}`}
                  textAnchor="middle"
                  style={{ paintOrder: 'stroke', stroke: 'white', strokeWidth: '0.8px' }}
                >
                  {nodeName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      
      <div className="flex gap-4 text-xs mt-4 justify-center text-gray-700 border-t pt-4">
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-green-100 border border-green-700 rounded-full"></div> Titik Awal</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-blue-100 border border-blue-700 rounded-full"></div> Rute Dilewati</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-red-100 border border-red-700 rounded-full"></div> Titik Tujuan</div>
      </div>
    </div>
  );
};

// ==========================================
// 2. KOMPONEN HALAMAN UTAMA (FORM & LAYOUT)
// ==========================================
export default function Home() {
  const [startNode, setStartNode] = useState<string>(locations[0]);
  const [endNode, setEndNode] = useState<string>(locations[locations.length - 1]);
  const [result, setResult] = useState<{ distance: number; path: string[] } | null>(null);

  const handleCalculate = () => {
    if (startNode === endNode) {
      setResult({ distance: 0, path: [startNode] });
      return;
    }
    const res = dijkstra(graph, startNode, endNode);
    setResult(res);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-12 flex justify-center items-start">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Kolom Peta */}
        <div className="w-full lg:flex-1 bg-white p-6 rounded-xl shadow-md border border-gray-200">
          <GraphMap currentPath={result ? result.path : []} />
        </div>

        {/* Kolom Form Pencarian */}
        <div className="w-full lg:w-[400px] bg-white p-6 rounded-xl shadow-md border border-gray-200 lg:sticky lg:top-12">
          <h1 className="text-2xl font-bold mb-6 text-center text-gray-800 border-b pb-4">
            Route Finder
          </h1>
          
          <div className="space-y-5">
            <div>
              <label className="block mb-1.5 text-sm font-semibold text-gray-700">Asal (Titik Awal):</label>
              <select 
                value={startNode} 
                onChange={(e) => setStartNode(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              >
                {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
              </select>
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-semibold text-gray-700">Tujuan (Titik Akhir):</label>
              <select 
                value={endNode} 
                onChange={(e) => setEndNode(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              >
                {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
              </select>
            </div>

            <button 
              onClick={handleCalculate}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 active:scale-95 transition-all shadow-sm"
            >
              Cari Rute Terpendek
            </button>
          </div>

          {result && (
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h2 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-wider">Ringkasan Rute</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-blue-50 text-blue-900 p-3 rounded-lg border border-blue-100 font-medium">
                  <span>Total Jarak:</span>
                  <span className="text-lg font-bold">{result.distance === Infinity ? "Terputus" : `${result.distance} km`}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold mb-2 block">JALUR YANG DILEWATI:</span>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 leading-relaxed">
                    {result.path.join(" ➔ ")}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}