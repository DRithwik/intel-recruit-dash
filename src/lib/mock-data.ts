export const kpis = {
  jd: { total: 48, active: 22 },
  candidates: { total: 1284, hired: 96 },
  vendors: { total: 14, sourced: 612 },
  matches: { count: 318, avg: 71 },
};

export const jdStatus = [
  { label: "Active", count: 22, pct: 46, color: "bg-[oklch(0.7_0.17_155)]" },
  { label: "In Review", count: 12, pct: 25, color: "bg-[oklch(0.8_0.16_85)]" },
  { label: "Draft", count: 9, pct: 19, color: "bg-[oklch(0.7_0.03_260)]" },
  { label: "Archived", count: 5, pct: 10, color: "bg-[oklch(0.55_0.03_260)]" },
];

export const pipeline = [
  { stage: "New", count: 420, pct: 100 },
  { stage: "Applied", count: 312, pct: 74 },
  { stage: "Screening", count: 198, pct: 47 },
  { stage: "Internal Interview", count: 128, pct: 30 },
  { stage: "Client Interview", count: 72, pct: 17 },
  { stage: "Offer", count: 28, pct: 7 },
  { stage: "Hired", count: 18, pct: 4 },
];

export const sourcing = {
  internal: 672,
  vendor: 612,
  vendors: [
    { name: "TalentBridge Staffing", count: 198 },
    { name: "HireRight Solutions", count: 162 },
    { name: "NexGen Recruitment", count: 142 },
    { name: "EliteSource Partners", count: 110 },
  ],
};

export const topVendors = [
  { name: "TalentBridge Staffing", count: 198 },
  { name: "HireRight Solutions", count: 162 },
  { name: "NexGen Recruitment", count: 142 },
  { name: "EliteSource Partners", count: 110 },
  { name: "PrimeHire Group", count: 84 },
];

export const recentCandidates = [
  { name: "Aarav Sharma", role: "Senior Frontend Engineer", vendor: "TalentBridge", date: "2h ago", status: "Screening" },
  { name: "Priya Patel", role: "Product Designer", vendor: "Internal", date: "4h ago", status: "Applied" },
  { name: "Marcus Lee", role: "Data Engineer", vendor: "NexGen", date: "Yesterday", status: "Interview" },
  { name: "Sara Khan", role: "DevOps Lead", vendor: "HireRight", date: "Yesterday", status: "Offer" },
  { name: "John Doe", role: "Backend Engineer", vendor: "EliteSource", date: "2d ago", status: "New" },
];

export const recentMatches = [
  { score: 87, resume: "marcus_lee_resume.pdf", jd: "Senior Data Engineer", date: "Today" },
  { score: 72, resume: "priya_patel_cv.pdf", jd: "Product Designer", date: "Today" },
  { score: 55, resume: "john_doe.pdf", jd: "Backend Engineer", date: "Yesterday" },
  { score: 91, resume: "aarav_sharma.pdf", jd: "Frontend Engineer", date: "Yesterday" },
];

export const jobDescriptions = Array.from({ length: 14 }).map((_, i) => ({
  id: i + 1,
  role: ["Senior Frontend Engineer", "Backend Engineer", "Data Engineer", "Product Designer", "DevOps Lead", "QA Engineer"][i % 6],
  client: ["Acme Corp", "Globex", "Initech", "Umbrella", "Stark Industries"][i % 5],
  experience: ["3-5 yrs", "5-8 yrs", "2-4 yrs", "8+ yrs"][i % 4],
  budget: ["$80k-$110k", "$120k-$160k", "$60k-$90k", "$150k-$200k"][i % 4],
  notice: ["Immediate", "15 days", "30 days", "60 days"][i % 4],
  score: [82, 64, 41, 73, 58, 90][i % 6],
  status: ["Active", "In Review", "Draft", "Archived"][i % 4],
}));

export const candidates = Array.from({ length: 18 }).map((_, i) => {
  const names = ["Aarav Sharma", "Priya Patel", "Marcus Lee", "Sara Khan", "John Doe", "Emily Chen", "Liam O'Brien", "Noah Kim", "Olivia Park"];
  const n = names[i % names.length];
  return {
    id: i + 1,
    name: n,
    email: n.toLowerCase().replace(/[^a-z]/g, ".") + "@mail.com",
    role: ["Frontend Engineer", "Designer", "Data Engineer", "DevOps Lead", "Backend Engineer"][i % 5],
    experience: ["3 yrs", "5 yrs", "7 yrs", "2 yrs", "9 yrs"][i % 5],
    notice: ["Immediate", "30 days", "60 days"][i % 3],
    skills: [["React", "TypeScript", "Tailwind"], ["Figma", "Design Systems"], ["Python", "Spark", "SQL"], ["AWS", "K8s", "Terraform"], ["Node.js", "Postgres"]][i % 5],
  };
});

export const vendors = [
  { name: "TalentBridge Staffing", contact: "Rita Mohan", email: "rita@talentbridge.com", phone: "+1 415 555 0188", website: "talentbridge.com" },
  { name: "HireRight Solutions", contact: "Daniel Cruz", email: "daniel@hireright.com", phone: "+1 212 555 0144", website: "hireright.com" },
  { name: "NexGen Recruitment", contact: "Ayesha Iqbal", email: "ayesha@nexgen.com", phone: "+44 20 7946 0987", website: "nexgen.com" },
  { name: "EliteSource Partners", contact: "Kenji Tanaka", email: "kenji@elitesource.com", phone: "+81 3 1234 5678", website: "elitesource.com" },
  { name: "PrimeHire Group", contact: "Maya Singh", email: "maya@primehire.com", phone: "+1 646 555 0199", website: "primehire.com" },
];

export const initials = (name: string) =>
  name.split(" ").map(p => p[0]).slice(0, 2).join("").toUpperCase();
