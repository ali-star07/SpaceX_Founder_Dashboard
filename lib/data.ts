
export type Financial = {
  year: number;
  revenue: number;
  space: number;
  connectivity: number;
  ai: number;
  ebitda: number;
  spaceEbitda: number;
  connectivityEbitda: number;
  aiEbitda: number;
  operatingIncome: number | null;
  netIncome: number | null;
  revenueGrowth: number | null;
};

export const financials: Financial[] = [
  {
    year: 2023,
    revenue: 10387,
    space: 3557,
    connectivity: 3869,
    ai: 2961,
    ebitda: 3821,
    spaceEbitda: 997,
    connectivityEbitda: 1602,
    aiEbitda: 1222,
    operatingIncome: -3505,
    netIncome: -4628,
    revenueGrowth: null
  },
  {
    year: 2024,
    revenue: 14015,
    space: 3796,
    connectivity: 7599,
    ai: 2620,
    ebitda: 5350,
    spaceEbitda: 1154,
    connectivityEbitda: 3849,
    aiEbitda: 347,
    operatingIncome: 466,
    netIncome: 791,
    revenueGrowth: 34.9
  },
  {
    year: 2025,
    revenue: 18674,
    space: 4086,
    connectivity: 11387,
    ai: 3201,
    ebitda: 6584,
    spaceEbitda: 653,
    connectivityEbitda: 7168,
    aiEbitda: -1237,
    operatingIncome: -2589,
    netIncome: -4937,
    revenueGrowth: 33.2
  }
];

export const milestones = [
  { year: 1995, title: "Zip2 founded", type: "company", detail: "Musk co-founded a city-guide software company with his brother Kimbal." },
  { year: 1999, title: "Zip2 acquired", type: "success", detail: "Compaq acquired Zip2; a major early entrepreneurial outcome." },
  { year: 1999, title: "X.com launched", type: "company", detail: "Online financial services venture that later became part of PayPal." },
  { year: 2000, title: "CEO role change at X.com", type: "setback", detail: "Musk was replaced as CEO during a period of internal disagreement." },
  { year: 2002, title: "PayPal acquired by eBay", type: "success", detail: "eBay announced its acquisition of PayPal." },
  { year: 2002, title: "SpaceX founded", type: "company", detail: "Founded to reduce space transportation costs and increase access to space." },
  { year: 2006, title: "Falcon 1 first flight", type: "setback", detail: "The first Falcon 1 flight did not reach orbit." },
  { year: 2007, title: "Second Falcon 1 failure", type: "setback", detail: "A second unsuccessful launch increased pressure on the young company." },
  { year: 2008, title: "Falcon 1 reaches orbit", type: "success", detail: "Fourth flight became the first privately developed liquid-fueled rocket to reach orbit." },
  { year: 2008, title: "NASA cargo contract", type: "milestone", detail: "NASA awarded SpaceX a $1.6 billion Commercial Resupply Services contract." },
  { year: 2010, title: "Falcon 9 reaches orbit", type: "success", detail: "Falcon 9 completed its first successful orbital flight." },
  { year: 2012, title: "Dragon reaches the ISS", type: "success", detail: "Dragon became the first commercial spacecraft to deliver cargo to and return from the ISS." },
  { year: 2015, title: "First successful booster landing", type: "success", detail: "Falcon 9 first stage landed after an orbital launch." },
  { year: 2017, title: "First reflight of an orbital-class booster", type: "success", detail: "A previously flown Falcon 9 first stage was reused." },
  { year: 2020, title: "Crew Dragon Demo-2", type: "success", detail: "First crewed orbital flight of a commercially developed spacecraft for NASA." }
];

export const competitors = [
  { company: "SpaceX", focus: "Launch + satellite connectivity", model: "Reusable launch services, Starlink", note: "Private; 2025 figures from company prospectus" },
  { company: "Blue Origin", focus: "Launch + lunar systems", model: "Launch services, engines, lunar lander", note: "Private; comparable financials not publicly disclosed" },
  { company: "ULA", focus: "Government & commercial launch", model: "Launch services", note: "Private JV; public comparable financials limited" },
  { company: "Arianespace", focus: "Commercial & institutional launch", model: "Launch services", note: "Financial comparability depends on reporting entity" }
];

export const risks = [
  { risk: "Starship execution", category: "Technology", impact: "High", likelihood: "Medium", rationale: "Development schedule, test outcomes and certification affect future capacity." },
  { risk: "Regulatory approvals", category: "Regulatory", impact: "High", likelihood: "Medium", rationale: "Launch cadence and expansion depend on permits and environmental reviews." },
  { risk: "Capital intensity", category: "Financial", impact: "High", likelihood: "Medium", rationale: "Launch infrastructure, satellites and next-generation systems require substantial investment." },
  { risk: "Customer / contract concentration", category: "Commercial", impact: "Medium", likelihood: "Medium", rationale: "Government and large institutional contracts can be material; verify mix and renewal exposure." },
  { risk: "Competitive pressure", category: "Market", impact: "Medium", likelihood: "High", rationale: "Launch and satellite connectivity markets are evolving and attracting competitors." }
];

export const sources = [
  { name: "SpaceX 2026 S-1 registration statement", url: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026052535/spcx-20260630.htm", note: "Company-filed financial and business disclosures; check the latest amended filing." },
  { name: "SpaceX prospectus financial overview", url: "https://docs.publicnow.com/viewDoc?filename=28442%5CEXT%5C21EE356B79A9A9DFFD9305830C54960CDC2CF545_5CDC694A67D31A911F6D44DB7D3620E83F881AC2.PDF", note: "2023–2025 segment revenue and adjusted EBITDA table." },
  { name: "NASA SpaceX CRS-4 press kit", url: "https://www.nasa.gov/wp-content/uploads/2018/07/spacex_nasa_crs-4_presskit.pdf", note: "Company overview and historical milestones." },
  { name: "NASA Commercial Crew overview", url: "https://www.nasa.gov/humans-in-space/commercial-space/commercial-crew-program/", note: "NASA program context and commercial crew milestones." },
  { name: "SpaceX official website", url: "https://www.spacex.com/", note: "Company products, services and announcements." }
];
