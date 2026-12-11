import type { Rank } from "awaken-ui";

export const player = {
  name: "Kael Varrow",
  title: "The One Who Walks Alone",
  job: "Shadow Conductor",
  level: 87,
  rank: "S" as Rank,
  hp: { value: 18_420, max: 21_300 },
  mp: { value: 6_150, max: 9_800 },
  xp: { value: 742_300, max: 1_000_000 },
  fatigue: { value: 12, max: 100 },
  points: 15,
  attributes: [
    { code: "STR", value: 312, delta: 6 },
    { code: "AGI", value: 344, delta: 9 },
    { code: "VIT", value: 251, delta: 3 },
    { code: "INT", value: 198, delta: 0 },
    { code: "PER", value: 287, delta: 4 },
    { code: "SEN", value: 223, delta: -2 },
  ],
};

export type QuestStatus = "active" | "done" | "failed";
export type QuestType = "daily" | "main" | "hidden";

export interface Quest {
  id: string;
  title: string;
  type: QuestType;
  status: QuestStatus;
  reward: string;
  expires?: string;
  objectives: { label: string; current: number; target: number; unit?: string }[];
}

export const quests: Quest[] = [
  {
    id: "dq-0412",
    title: "Morning Drill",
    type: "daily",
    status: "active",
    reward: "+3 stat points · Recovery",
    expires: "06:12:44",
    objectives: [
      { label: "Push-ups", current: 80, target: 80 },
      { label: "Plank", current: 3, target: 5, unit: "min" },
      { label: "Sprints", current: 10, target: 10 },
      { label: "Meditation", current: 12, target: 20, unit: "min" },
    ],
  },
  {
    id: "mq-07",
    title: "The Ninth Gate Beneath the Harbor",
    type: "main",
    status: "active",
    reward: "Rank-up trial key · 40,000 XP",
    expires: "2d 11h",
    objectives: [
      { label: "Clear the outer chambers", current: 3, target: 3 },
      { label: "Defeat the warden", current: 0, target: 1 },
      { label: "Recover the sealed tablet", current: 0, target: 1 },
    ],
  },
  {
    id: "hq-x",
    title: "??? — Hidden Requirement Met",
    type: "hidden",
    status: "active",
    reward: "Unknown",
    objectives: [{ label: "Survive until dawn", current: 4, target: 6, unit: "h" }],
  },
  {
    id: "mq-06",
    title: "Echoes in the Old Subway",
    type: "main",
    status: "done",
    reward: "Job change unlocked",
    objectives: [
      { label: "Seal the rift", current: 1, target: 1 },
      { label: "Rescue stranded raiders", current: 4, target: 4 },
    ],
  },
  {
    id: "dq-0411",
    title: "Morning Drill",
    type: "daily",
    status: "done",
    reward: "+3 stat points",
    objectives: [{ label: "All drills", current: 4, target: 4 }],
  },
  {
    id: "dq-0398",
    title: "Morning Drill",
    type: "daily",
    status: "failed",
    reward: "Penalty · −10% XP for 4h",
    objectives: [{ label: "Sprints", current: 3, target: 10 }],
  },
];

export interface Raider {
  pos: number;
  name: string;
  guild: string;
  rank: Rank;
  level: number;
  clears: number;
  power: number;
  trend: number;
}

const guilds = ["Ironveil", "Pale Crown", "Ninth Lantern", "Ashfall", "Blue Meridian", "Solitaire"];
const names = [
  "Kael Varrow", "Mira Okonkwo", "Daichi Sorel", "Yuna Brandt", "Ilias Ferro", "Sun-Ah Lindqvist",
  "Teodor Vance", "Aiko Marchetti", "Rafe Calloway", "Noor Haddad", "Emil Stroud", "Lin Kowalczyk",
  "Ophelia Rask", "Joon Ferreira", "Hana Vos", "Petra Achebe", "Cyrus Ortega", "Ines Takahara",
];
const rankFor = (lvl: number): Rank => (lvl >= 80 ? "S" : lvl >= 65 ? "A" : lvl >= 50 ? "B" : lvl >= 35 ? "C" : lvl >= 20 ? "D" : "E");

export const raiders: Raider[] = names.map((name, i) => {
  const level = Math.max(8, 87 - i * 4 - (i % 3) * 2);
  return {
    pos: i + 1,
    name,
    guild: name === "Kael Varrow" ? "Solitaire" : guilds[i % guilds.length],
    rank: rankFor(level),
    level,
    clears: 420 - i * 19 + (i % 4) * 7,
    power: Math.round(98_000 - i * 4_700 - (i % 5) * 900),
    trend: [3, 0, -1, 2, 1, -2, 0, 4, -1, 1, 0, -3, 2, 0, 1, -1, 2, 0][i],
  };
});

export type GateStatus = "open" | "raiding" | "breaking" | "sealed";
export interface Gate {
  id: string;
  district: string;
  rank: Rank;
  status: GateStatus;
  stability: number; // 0–100, low = about to break
  mana: number; // readings in kMU
  opened: string;
  assigned?: string;
}

export const gates: Gate[] = [
  { id: "G-1187", district: "Harbor Ward", rank: "S", status: "breaking", stability: 11, mana: 9_840, opened: "71h ago", assigned: "Solitaire" },
  { id: "G-1203", district: "Old Subway Line 4", rank: "A", status: "raiding", stability: 46, mana: 5_310, opened: "19h ago", assigned: "Ironveil" },
  { id: "G-1209", district: "Northgate Market", rank: "B", status: "open", stability: 63, mana: 2_980, opened: "8h ago" },
  { id: "G-1211", district: "University Hill", rank: "C", status: "raiding", stability: 72, mana: 1_420, opened: "5h ago", assigned: "Blue Meridian" },
  { id: "G-1212", district: "Riverside Park", rank: "D", status: "open", stability: 88, mana: 640, opened: "3h ago" },
  { id: "G-1214", district: "Cathedral Steps", rank: "B", status: "breaking", stability: 18, mana: 3_120, opened: "52h ago" },
  { id: "G-1215", district: "Airport Cargo 2", rank: "E", status: "open", stability: 94, mana: 210, opened: "1h ago" },
  { id: "G-1179", district: "Eastern Docks", rank: "A", status: "sealed", stability: 100, mana: 0, opened: "4d ago", assigned: "Pale Crown" },
];

export const notifications = [
  { tone: "gate" as const, title: "Warning", body: "Gate G-1187 is below 15% stability.", time: "06:41" },
  { tone: "gold" as const, title: "Level up", body: "You reached level 87. 5 points awarded.", time: "05:12" },
  { tone: "umbra" as const, title: "Summon bound", body: "A Knight-class familiar joined your legion.", time: "Yesterday" },
  { tone: "system" as const, title: "Daily quest", body: "2 of 4 objectives left, 06:12:44 remaining.", time: "Yesterday" },
];

export const weeklyXp = [
  { day: "Mon", xp: 18_200 },
  { day: "Tue", xp: 22_900 },
  { day: "Wed", xp: 9_400 },
  { day: "Thu", xp: 31_700 },
  { day: "Fri", xp: 27_300 },
  { day: "Sat", xp: 44_100 },
  { day: "Sun", xp: 12_600 },
];
