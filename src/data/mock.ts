export interface Territory {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  pop: number;
  outreaches: number;
  category: string;
  color: string;
}

export const Territory: Territory[] = [
  { id: "TZ-01", name: "Dar es Salaam", country: "Tanzania", lat: -6.7924, lng: 39.2083, pop: 4364540, outreaches: 214, category: "Coastal", color: "#f59e0b" },
  { id: "KE-02", name: "Nairobi", country: "Kenya", lat: -1.2921, lng: 36.8219, pop: 4397073, outreaches: 388, category: "Central", color: "#10b981" },
  { id: "UG-03", name: "Kampala", country: "Uganda", lat: 0.3476, lng: 32.5825, pop: 1725300, outreaches: 142, category: "Central", color: "#f59e0b" },
  { id: "TZ-04", name: "Zanzibar", country: "Tanzania", lat: -6.1667, lng: 39.1667, pop: 2200000, outreaches: 96, category: "Island", color: "#8b5cf6" },
  { id: "UG-05", name: "Kibaale", country: "Uganda", lat: 1.4997, lng: 30.6283, pop: 970000, outreaches: 64, category: "Rural", color: "#ef4444" },
  { id: "KE-06", name: "Mombasa", country: "Kenya", lat: -4.0435, lng: 39.6682, pop: 1208000, outreaches: 178, category: "Coastal", color: "#f59e0b" }
];

export interface Member {
  name: string;
  role: string;
  contributions: number;
}

export const Member: Member[] = [
  { name: "Elder David Kim", role: "Lead", contributions: 24 },
  { name: "Sister Amina", role: "Worship", contributions: 18 },
  { name: "Brother Jonah", role: "Music", contributions: 12 },
  { name: "Sister Leila", role: "Praise", contributions: 9 },
  { name: "Brother Ezekiel", role: "Song leader", contributions: 7 },
];

export interface Worship {
  song: string;
  leader: string;
  tempo: number;
}

export const Worship: Worship[] = [
  { song: "Awesome God", leader: "Elder David Kim", tempo: 120 },
  { song: "Great Are You Lord", leader: "Sister Amina", tempo: 95 },
  { song: "Holy Holy Holy", leader: "Brother Jonah", tempo: 80 },
  { song: "Draw Me Close", leader: "Sister Leila", tempo: 110 },
  { song: "10,000 Reasons", leader: "Brother Ezekiel", tempo: 72 },
];

export interface SongQueue {
  song: string;
  church: string;
}

export const SongQueue: SongQueue[] = [
  { song: "Come Now Is The Time To Worship", church: "Home Church" },
  { song: "King of Kings", church: "Home Church" },
  { song: "Revelation Song", church: "Home Church" },
  { song: "Open The Eyes Of My Heart", church: "Home Church" },
  { song: "Blessed Assurance", church: "Home Church" },
];
