import { GraphType } from "./graphData";

type DijkstraResult = {
  distance: number;
  path: string[];
};

export const dijkstra = (graph: GraphType, start: string, end: string): DijkstraResult => {
  const distances: { [key: string]: number } = {};
  const visited: Set<string> = new Set();
  const previous: { [key: string]: string | null } = {};
  
  // Menggunakan array sederhana sebagai Priority Queue
  const queue: { node: string; distance: number }[] = [];

  // Inisialisasi node
  for (const node in graph) {
    distances[node] = Infinity;
    previous[node] = null;
  }
  
  distances[start] = 0;
  queue.push({ node: start, distance: 0 });

  while (queue.length > 0) {
    queue.sort((a, b) => a.distance - b.distance);
    const { node: currentNode } = queue.shift()!;

    if (currentNode === end) break;
    if (visited.has(currentNode)) continue;
    
    visited.add(currentNode);

    for (const neighbor in graph[currentNode]) {
      const distance = graph[currentNode][neighbor];
      const totalDistance = distances[currentNode] + distance;

      if (totalDistance < distances[neighbor]) {
        distances[neighbor] = totalDistance;
        previous[neighbor] = currentNode;
        queue.push({ node: neighbor, distance: totalDistance });
      }
    }
  }

  // Backtracking rute
  const path: string[] = [];
  let current: string | null = end;
  
  while (current !== null) {
    path.unshift(current);
    current = previous[current];
  }

  if (distances[end] === Infinity) {
     return { distance: Infinity, path: [] };
  }

  return { distance: distances[end], path };
};