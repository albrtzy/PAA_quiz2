"use client";

import React from 'react';
import { graph } from '@/utils/graphData';
import { nodeCoordinates } from '@/utils/nodeCoordinates';

interface GraphMapProps {
  currentPath: string[];
}

const GraphMap: React.FC<GraphMapProps> = ({ currentPath }) => {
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
    if (currentPath.length < 2) return false;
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
          
          {/* Garis (Edges) */}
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
                {/* Teks Jarak dengan Outline Putih agar tidak menabrak garis */}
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

          {/* Titik dan Label (Nodes) */}
          {Object.keys(nodeCoordinates).map(nodeName => {
            const { x, y } = nodeCoordinates[nodeName];
            const isActive = currentPath.includes(nodeName);
            const isStart = currentPath[0] === nodeName;
            const isEnd = currentPath[currentPath.length-1] === nodeName && currentPath.length > 1;

            let circleClass = "stroke-gray-400 stroke-[0.5] fill-white";
            if (isActive) circleClass = "stroke-blue-700 stroke-[1] fill-blue-100";
            if (isStart) circleClass = "stroke-green-700 stroke-[1] fill-green-100";
            if (isEnd) circleClass = "stroke-red-700 stroke-[1] fill-red-100";

            return (
              <g key={`node-${nodeName}`}>
                <circle 
                  cx={x} cy={y} r="2.5" 
                  className={`transition-all duration-500 z-10 ${circleClass}`}
                />
                {/* Nama Tempat dengan Outline Putih */}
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

export default GraphMap;