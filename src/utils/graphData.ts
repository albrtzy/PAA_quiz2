export type GraphType = {
  [key: string]: {
    [key: string]: number;
  };
};

export const graph: GraphType = {
  "ITS": { "KONI": 2, "Galaxy Mall": 3, "Rungkut": 5 },
  "KONI": { "ITS": 2, "Galaxy Mall": 2, "Pakuwon City": 4 },
  "Galaxy Mall": { "ITS": 3, "KONI": 2, "Unair": 3 },
  "Pakuwon City": { "KONI": 4, "Kenjeran": 3 },
  "Unair": { "Galaxy Mall": 3, "Tunjungan Plaza": 4, "Gubeng": 2 },
  "Kenjeran": { "Pakuwon City": 3, "Suramadu": 5 },
  "Tunjungan Plaza": { "Unair": 4, "Gubeng": 3, "Tanjung Perak": 6 },
  "Suramadu": { "Kenjeran": 5, "Tanjung Perak": 8 },
  // Lokasi Baru:
  "Rungkut": { "ITS": 5 },
  "Gubeng": { "Unair": 2, "Tunjungan Plaza": 3 },
  "Tanjung Perak": { "Tunjungan Plaza": 6, "Suramadu": 8 }
};

export const locations = Object.keys(graph);