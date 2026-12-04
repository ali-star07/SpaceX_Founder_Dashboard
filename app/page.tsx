
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell,
  ComposedChart, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine
} from "recharts";
import {
  Activity, ArrowDownRight, ArrowUpRight, BarChart3,
  Building2, ChevronRight, CircleDollarSign, ExternalLink,
  Gauge, Globe2, Menu, Rocket, ShieldAlert, Target,
  TrendingUp, X, CheckCircle2
} from "lucide-react";
import Papa from "papaparse";
import {
  competitors,
  financials as seedFinancials,
  milestones,
  risks,
  sources,
  type Financial
} from "@/lib/data";

const fmt = (v: number) => `$${(v / 1000).toFixed(2)}B`;
const moneyM = (v: number) => `$${v.toLocaleString("en-US")}M`;

const nav = [
  ["Overview", "overview"],
  ["Financials", "financials"],
  ["Founder journey", "journey"],
  ["Market & peers", "peers"],
  ["Risk intelligence", "risks"],
  ["Sources", "sources"]
] as const;

const palette = ["#53d6bd", "#8da9ff", "#f2b66d"];

const tipStyle = {
  background: "#111827",
  border: "1px solid #344054",
  borderRadius: 12,
  color: "#f8fafc"
};

function parseNumber(value: unknown): number | null {
  if (value === "" || value === null || value === undefined) return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export default function Home() {
  const [active, setActive] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [period, setPeriod] = useState("All years");
  const [data, setData] = useState<Financial[]>(seedFinancials);
  const [dataMode, setDataMode] = useState("Embedded dataset");
  const [lastUpdated, setLastUpdated] = useState("Sample data");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SHEETS_CSV_URL;
    if (!url) return;

    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error("Google Sheets fetch failed");
        return response.text();
      })
      .then(csv => {
        const parsed = Papa.parse<Record<string, unknown>>(csv, {
          header: true,
          skipEmptyLines: true,
          dynamicTyping: true
        });

        const rows: Financial[] = parsed.data.map(r => ({
          year: Number(r.year),
          revenue: Number(r.revenue),
          space: Number(r.space),
          connectivity: Number(r.connectivity),
          ai: Number(r.ai),
          ebitda: Number(r.ebitda),
          spaceEbitda: Number(r.spaceEbitda),
          connectivityEbitda: Number(r.connectivityEbitda),
          aiEbitda: Number(r.aiEbitda),
          operatingIncome: parseNumber(r.operatingIncome),
          netIncome: parseNumber(r.netIncome),
          revenueGrowth: parseNumber(r.revenueGrowth)
        })).filter(r =>
          Number.isFinite(r.year) &&
          Number.isFinite(r.revenue) &&
          Number.isFinite(r.ebitda)
        );

        if (rows.length > 0) {
          setData(rows.sort((a, b) => a.year - b.year));
          setDataMode("Live Google Sheets CSV");
          setLastUpdated(new Date().toLocaleString());
        }
      })
      .catch(() => {
        setDataMode("Embedded dataset — Sheets unavailable");
      });
  }, []);

  const filtered = useMemo(
    () => period === "All years"
      ? data
      : data.filter(d => String(d.year) === period),
    [data, period]
  );

  const latest = filtered[filtered.length - 1] || data[data.length - 1];
  const prior = data[data.length - 2];

  const growth = latest?.revenueGrowth ??
    (latest && prior
      ? (latest.revenue / prior.revenue - 1) * 100
      : null);

  const segments = latest ? [
    { name: "Connectivity", value: latest.connectivity },
    { name: "Space", value: latest.space },
    { name: "AI", value: latest.ai }
  ] : [];

  const navTo = (id: string) => {
    setActive(id);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredMilestones = milestones.filter(m =>
    `${m.year} ${m.title} ${m.detail}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  const connectivityShare = latest
    ? latest.connectivity / latest.revenue * 100
    : 0;

  const netIncomeLabel = latest?.netIncome == null
    ? "Not available"
    : moneyM(latest.netIncome);

  return (
    <main className="min-h-screen text-slate-100">
      <div className="fixed inset-0 -z-10 grid-bg opacity-70" />
      <div className="fixed -z-10 left-1/3 top-[-220px] h-[480px] w-[480px] rounded-full bg-blue-500/10 blur-[130px]" />
      <div className="fixed -z-10 right-[-120px] top-[30%] h-[420px] w-[420px] rounded-full bg-cyan-400/5 blur-[130px]" />

      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[250px] border-r border-white/10 bg-[#090e18]/90 px-5 py-6 backdrop-blur-xl lg:block">
        <Brand />
        <div className="mt-12 text-[10px] font-semibold uppercase tracking-[.22em] text-slate-500">
          Workspace
        </div>
        <nav className="mt-4 space-y-1">
          {nav.map(([label, id], i) => (
            <button
              key={id}
              onClick={() => navTo(id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                active === id
                  ? "bg-blue-400/12 text-blue-200 ring-1 ring-blue-300/15"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="w-5 text-center text-xs text-slate-600">
                0{i + 1}
              </span>
              {label}
              {active === id && <ChevronRight size={15} className="ml-auto" />}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-5 right-5 rounded-2xl border border-white/10 bg-white/[.035] p-4">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Research workspace
          </div>
          <p className="mt-2 text-[11px] leading-5 text-slate-500">
            Public-source analysis. Figures carry source and reporting-period context.
          </p>
        </div>
      </aside>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080b12]/80 backdrop-blur-2xl lg:ml-[250px]">
        <div className="flex h-[68px] items-center justify-between px-4 sm:px-7">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Open navigation"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <div>
              <div className="text-xs text-slate-500">
                INTELLIGENCE / FOUNDER & COMPANY
              </div>
              <div className="text-sm font-medium text-slate-200">
                SpaceX strategic profile
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 sm:inline-flex">
              Research preview
            </span>
            <span className="text-xs text-slate-500">2026</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs text-slate-200">
              MI
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0b111d] p-3 lg:hidden">
            {nav.map(([label, id]) => (
              <button
                key={id}
                onClick={() => navTo(id)}
                className="block w-full rounded-lg px-3 py-3 text-left text-sm text-slate-300 hover:bg-white/5"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      <div className="lg:ml-[250px]">
        <section id="overview" className="scroll-mt-24 px-4 pb-8 pt-8 sm:px-7 lg:px-10 lg:pt-12">
          <div className="mx-auto max-w-[1500px]">

            <div className="grid items-center gap-7 xl:grid-cols-[1fr_1.4fr]">
              <div className="panel flex w-full items-center gap-5 rounded-2xl p-5 sm:p-6">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/0/00/Elon_Musk_%2854816836217%29_%28cropped%29.jpg"
                  alt="Elon Musk portrait"
                  className="h-32 w-32 shrink-0 rounded-2xl border border-white/10 object-cover object-top shadow-2xl shadow-blue-500/10 sm:h-36 sm:w-36"
                />
                <div className="min-w-0">
                  <div className="text-xl font-semibold text-white">Elon Musk</div>
                  <div className="mt-1 text-sm text-slate-400">Founder • SpaceX</div>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a href="https://www.spacex.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-300 hover:text-blue-200">
                      SpaceX <ExternalLink size={12} />
                    </a>
                    <a href="https://www.tesla.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-300 hover:text-blue-200">
                      Tesla <ExternalLink size={12} />
                    </a>
                  </div>
                  <div className="mt-3 text-[10px] text-slate-500">
                    Entrepreneur • Technology • Space
                  </div>
                </div>
              </div>

              <div className="max-w-3xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/[.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.2em] text-blue-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
                  Founder intelligence brief
                </div>
                <h1 className="text-4xl font-semibold tracking-[-.055em] text-white sm:text-6xl">
                  The mind behind<br />
                  <span className="bg-gradient-to-r from-blue-200 via-slate-100 to-cyan-200 bg-clip-text text-transparent">
                    SpaceX.
                  </span>
                </h1>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                  A decision-support view of Elon Musk’s entrepreneurial track record and SpaceX’s financial performance, operating model, competitive position and key risks.
                </p>
              </div>
            </div>

            <div className="mt-2 text-right text-[9px] text-slate-600">
              Portrait: Gage Skidmore / Wikimedia Commons. Check license terms before external reuse.
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className={`h-2 w-2 rounded-full ${dataMode.includes("Live") ? "bg-emerald-400" : "bg-amber-400"}`} />
                {dataMode}
                <span className="text-slate-700">•</span>
                Updated {lastUpdated}
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-slate-500" htmlFor="period">Period</label>
                <select
                  id="period"
                  value={period}
                  onChange={e => setPeriod(e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#111827] px-3 py-2 text-xs text-slate-200 outline-none focus:border-blue-300/40"
                >
                  <option>All years</option>
                  {data.map(d => <option key={d.year}>{d.year}</option>)}
                </select>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              <Kpi icon={<CircleDollarSign size={17} />} label="FY revenue" value={latest ? fmt(latest.revenue) : "—"} note="Reported revenue • USD" tone="blue" />
              <Kpi icon={<TrendingUp size={17} />} label="Revenue growth" value={growth == null ? "—" : `${growth.toFixed(1)}%`} note="Year-over-year" tone="green" />
              <Kpi icon={<Activity size={17} />} label="Adjusted EBITDA" value={latest ? fmt(latest.ebitda) : "—"} note="Non-GAAP measure" tone="violet" />
              <Kpi icon={<Gauge size={17} />} label="Operating income" value={latest?.operatingIncome == null ? "Not available" : moneyM(latest.operatingIncome)} note="Operating result" tone="amber" />
              <Kpi icon={<CircleDollarSign size={17} />} label="Net income" value={netIncomeLabel} note="Reported net profit / loss" tone="red" />
            </div>

            <div className="mt-4 grid gap-4 xl:grid-cols-[1.55fr_1fr]">
              <div className="panel rounded-2xl p-5 sm:p-6">
                <SectionTitle
                  eyebrow="Performance trend"
                  title="Revenue is scaling."
                  desc="Annual consolidated revenue, USD billions. Select a period above to focus the dashboard."
                />
                <div className="mt-6 h-[270px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                      <defs>
                        <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8da9ff" stopOpacity={0.35} />
                          <stop offset="100%" stopColor="#8da9ff" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="#ffffff0d" vertical={false} />
                      <XAxis dataKey="year" tick={{ fill: "#8390a5", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tickFormatter={v => `$${v / 1000}B`} tick={{ fill: "#8390a5", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={tipStyle} formatter={(v: any) => [fmt(Number(v)), "Revenue"]} />
                      <Area type="monotone" dataKey="revenue" stroke="#9bb3ff" strokeWidth={2.5} fill="url(#revFill)" activeDot={{ r: 5, fill: "#dbeafe" }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-blue-300" />
                  Reported annual revenue
                </div>
              </div>

              <div className="panel rounded-2xl p-5 sm:p-6">
                <SectionTitle
                  eyebrow="Revenue mix"
                  title="Where revenue comes from."
                  desc={`Segment mix for ${latest?.year ?? "latest"} (USD millions).`}
                />
                <div className="relative mt-3 h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={segments} dataKey="value" nameKey="name" innerRadius={62} outerRadius={88} paddingAngle={4} stroke="none">
                        {segments.map((s, i) => <Cell key={s.name} fill={palette[i]} />)}
                      </Pie>
                      <Tooltip contentStyle={tipStyle} formatter={(v: any) => [moneyM(Number(v)), "Revenue"]} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-2xl font-semibold text-white">{latest ? fmt(latest.revenue) : "—"}</div>
                    <div className="text-[10px] uppercase tracking-widest text-slate-500">Total revenue</div>
                  </div>
                </div>
                <div className="mt-1 space-y-3">
                  {segments.map((s, i) => (
                    <div key={s.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 text-slate-400">
                        <span className="h-2 w-2 rounded-full" style={{ background: palette[i] }} />
                        {s.name}
                      </div>
                      <div className="font-medium text-slate-200">
                        {moneyM(s.value)}
                        <span className="ml-1 text-slate-500">
                          {(s.value / (latest?.revenue || 1) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                <Target size={17} className="text-blue-200" />
                Executive decision insights
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                <Insight
                  icon={<ArrowUpRight size={17} />}
                  label="Growth opportunity"
                  title="Connectivity is the largest segment"
                  text={`Connectivity contributes ${connectivityShare.toFixed(1)}% of reported revenue. Evaluate recurring revenue, subscriber growth, retention and service economics.`}
                />
                <Insight
                  icon={<ArrowDownRight size={17} />}
                  label="Profitability alert"
                  title="Revenue growth does not guarantee profit"
                  text={`FY${latest?.year ?? ""} operating result: ${latest?.operatingIncome == null ? "Not available" : moneyM(latest.operatingIncome)}. Review operating costs and investment intensity.`}
                />
                <Insight
                  icon={<ShieldAlert size={17} />}
                  label="Partnership diligence"
                  title="Validate execution before commitment"
                  text="Review Starship milestones, regulatory approvals, capital requirements, customer concentration and contractual dependencies before making a partnership decision."
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="panel rounded-2xl p-5">
                <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">Profitability snapshot</div>
                <div className="mt-4 space-y-4">
                  {[
                    ["Adjusted EBITDA", latest?.ebitda],
                    ["Operating income", latest?.operatingIncome],
                    ["Net income", latest?.netIncome]
                  ].map(([label, value]) => (
                    <div key={String(label)} className="flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-400">{label}</span>
                      <span className={`text-sm font-semibold ${value == null ? "text-slate-500" : Number(value) < 0 ? "text-rose-300" : "text-emerald-300"}`}>
                        {value == null ? "Not available" : moneyM(Number(value))}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[10px] leading-5 text-slate-500">
                  These are different financial measures. Adjusted EBITDA is not net profit.
                </p>
              </div>
              <div className="panel rounded-2xl p-5">
                <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">Decision takeaway</div>
                <div className="mt-3 text-lg font-semibold text-white">
                  Growth is strong. Profitability needs deeper review.
                </div>
                <p className="mt-2 text-xs leading-6 text-slate-400">
                  Connectivity is the largest reported segment, while consolidated operating and net results should be reviewed separately. A partnership decision requires transaction-specific diligence.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="financials" className="scroll-mt-24 px-4 py-8 sm:px-7 lg:px-10">
          <div className="mx-auto max-w-[1500px]">
            <SectionTitle
              eyebrow="01 / Financial intelligence"
              title="Growth, profitability & mix."
              desc="Read growth and profitability together. Adjusted EBITDA is a non-GAAP measure and should be assessed alongside operating income and net income."
            />

            <div className="mt-5 grid gap-4 xl:grid-cols-2">
              <ChartPanel title="Revenue vs adjusted EBITDA" subtitle="USD millions • annual">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data}>
                      <CartesianGrid stroke="#ffffff0d" vertical={false} />
                      <XAxis dataKey="year" tick={{ fill: "#8390a5", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tickFormatter={v => `${v / 1000}B`} tick={{ fill: "#8390a5", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={tipStyle} formatter={(v: any, n: any) => [moneyM(Number(v)), n]} />
                      <Legend />
                      <Bar dataKey="revenue" name="Revenue" fill="#829eff" radius={[5, 5, 0, 0]} />
                      <Bar dataKey="ebitda" name="Adjusted EBITDA" fill="#52d6bd" radius={[5, 5, 0, 0]} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </ChartPanel>

              <ChartPanel title="Segment revenue over time" subtitle="USD millions • stacked">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                      <CartesianGrid stroke="#ffffff0d" vertical={false} />
                      <XAxis dataKey="year" tick={{ fill: "#8390a5", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tickFormatter={v => `${v / 1000}B`} tick={{ fill: "#8390a5", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={tipStyle} formatter={(v: any) => [moneyM(Number(v))]} />
                      <Legend />
                      <Bar dataKey="space" name="Space" stackId="a" fill="#8da9ff" />
                      <Bar dataKey="connectivity" name="Connectivity" stackId="a" fill="#53d6bd" />
                      <Bar dataKey="ai" name="AI" stackId="a" fill="#f2b66d" radius={[5, 5, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ChartPanel>

              <ChartPanel title="Adjusted EBITDA by segment" subtitle="USD millions • negative values below baseline">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                      <CartesianGrid stroke="#ffffff0d" vertical={false} />
                      <XAxis dataKey="year" tick={{ fill: "#8390a5", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tickFormatter={v => `${v / 1000}B`} tick={{ fill: "#8390a5", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <ReferenceLine y={0} stroke="#64748b" />
                      <Tooltip contentStyle={tipStyle} formatter={(v: any) => [moneyM(Number(v))]} />
                      <Legend />
                      <Bar dataKey="spaceEbitda" name="Space" stackId="b" fill="#8da9ff" />
                      <Bar dataKey="connectivityEbitda" name="Connectivity" stackId="b" fill="#53d6bd" />
                      <Bar dataKey="aiEbitda" name="AI" stackId="b" fill="#f2b66d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ChartPanel>

              <ChartPanel title="Operating income vs net income" subtitle="USD millions • where available">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid stroke="#ffffff0d" vertical={false} />
                      <XAxis dataKey="year" tick={{ fill: "#8390a5", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tickFormatter={v => `${v / 1000}B`} tick={{ fill: "#8390a5", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <ReferenceLine y={0} stroke="#64748b" />
                      <Tooltip contentStyle={tipStyle} formatter={(v: any) => [v == null ? "Not available" : moneyM(Number(v))]} />
                      <Legend />
                      <Line connectNulls={false} type="monotone" dataKey="operatingIncome" name="Operating income" stroke="#f2b66d" strokeWidth={2.5} dot={{ r: 5 }} />
                      <Line connectNulls={false} type="monotone" dataKey="netIncome" name="Net income" stroke="#bd9cff" strokeWidth={2.5} dot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </ChartPanel>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <div className="border-b border-white/10 px-5 py-4">
                <div className="text-sm font-semibold text-white">Financial data table</div>
                <div className="mt-1 text-xs text-slate-500">USD millions • blank means unavailable</div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-left text-xs">
                  <thead className="bg-white/[.035] text-slate-500">
                    <tr>
                      {["Year", "Revenue", "Growth", "Adj. EBITDA", "Operating income", "Net income", "Connectivity revenue"].map(h => (
                        <th key={h} className="px-5 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map(d => (
                      <tr key={d.year} className="border-t border-white/[.06] text-slate-300">
                        <td className="px-5 py-4 font-semibold text-white">{d.year}</td>
                        <td className="px-5 py-4">{moneyM(d.revenue)}</td>
                        <td className="px-5 py-4">{d.revenueGrowth == null ? "—" : `${d.revenueGrowth}%`}</td>
                        <td className="px-5 py-4">{moneyM(d.ebitda)}</td>
                        <td className="px-5 py-4">{d.operatingIncome == null ? "—" : moneyM(d.operatingIncome)}</td>
                        <td className="px-5 py-4">{d.netIncome == null ? "—" : moneyM(d.netIncome)}</td>
                        <td className="px-5 py-4">{moneyM(d.connectivity)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-3 text-[11px] leading-5 text-slate-500">
              Methodology: segment figures follow the recast presentation in the cited prospectus. Adjusted EBITDA is non-GAAP. Confirm all reported values against the source documents before presenting.
            </p>
          </div>
        </section>

        <section id="journey" className="scroll-mt-24 px-4 py-8 sm:px-7 lg:px-10">
          <div className="mx-auto max-w-[1500px]">
            <SectionTitle eyebrow="02 / Founder intelligence" title="A career built through iteration." desc="A selected timeline of company-building, setbacks and milestones. It is not a complete biography." />
            <div className="panel mt-5 rounded-2xl p-5 sm:p-7">
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="text-xs text-slate-500">{filteredMilestones.length} milestones shown</div>
                <input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search milestone, year or event..."
                  className="w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-2.5 text-xs text-white outline-none placeholder:text-slate-600 focus:border-blue-300/40 sm:max-w-xs"
                />
              </div>
              <div className="relative ml-2 border-l border-white/10 pl-6 sm:ml-5 sm:pl-9">
                {filteredMilestones.map(m => (
                  <div key={`${m.year}-${m.title}`} className="relative pb-7 last:pb-0">
                    <span className={`absolute -left-[31px] top-1 h-3 w-3 rounded-full ring-4 ring-[#121a29] ${m.type === "setback" ? "bg-rose-400" : m.type === "success" ? "bg-emerald-400" : "bg-blue-300"}`} />
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-blue-200">{m.year}</span>
                      <span className={`rounded-full px-2 py-1 text-[9px] uppercase tracking-wider ${m.type === "setback" ? "bg-rose-400/10 text-rose-300" : m.type === "success" ? "bg-emerald-400/10 text-emerald-300" : "bg-blue-400/10 text-blue-200"}`}>{m.type}</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white">{m.title}</div>
                    <p className="mt-1 max-w-3xl text-xs leading-6 text-slate-400">{m.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="peers" className="scroll-mt-24 px-4 py-8 sm:px-7 lg:px-10">
          <div className="mx-auto max-w-[1500px]">
            <SectionTitle eyebrow="03 / Market intelligence" title="Competitive context matters." desc="A qualitative peer map. Avoid false precision where competitors do not publish comparable financials." />
            <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {competitors.map((c, i) => (
                <div key={c.company} className={`panel rounded-2xl p-5 ${i === 0 ? "border-blue-300/25 bg-blue-400/[.045]" : ""}`}>
                  <div className="flex items-center justify-between">
                    <Building2 size={18} className="text-blue-200" />
                    {i === 0 && <span className="text-[9px] uppercase tracking-widest text-blue-200">Subject</span>}
                  </div>
                  <div className="mt-5 text-base font-semibold text-white">{c.company}</div>
                  <div className="mt-2 text-xs text-slate-300">{c.focus}</div>
                  <div className="mt-4 text-xs leading-5 text-slate-500">{c.model}</div>
                  <div className="mt-4 border-t border-white/10 pt-3 text-[10px] leading-5 text-slate-500">{c.note}</div>
                </div>
              ))}
            </div>
            <div className="panel mt-4 rounded-2xl p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Globe2 size={16} className="text-blue-200" />
                Competitive assessment checklist
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {["Launch price & reliability", "Reusability / cadence", "Government contract access", "Satellite network economics"].map(x => (
                  <div key={x} className="rounded-xl border border-white/10 bg-white/[.025] p-3 text-xs text-slate-300">{x}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="risks" className="scroll-mt-24 px-4 py-8 sm:px-7 lg:px-10">
          <div className="mx-auto max-w-[1500px]">
            <SectionTitle eyebrow="04 / Decision intelligence" title="Risk before recommendation." desc="Qualitative analyst hypotheses to validate—not a formal credit rating or investment recommendation." />
            <div className="mt-5 grid gap-4 xl:grid-cols-[1.2fr_.8fr]">
              <div className="panel overflow-hidden rounded-2xl">
                <div className="border-b border-white/10 px-5 py-4 text-sm font-semibold text-white">Risk register</div>
                <div className="divide-y divide-white/[.06]">
                  {risks.map(r => (
                    <div key={r.risk} className="grid gap-2 px-5 py-4 sm:grid-cols-[1.2fr_.7fr_.6fr_.6fr] sm:items-center">
                      <div>
                        <div className="text-xs font-semibold text-slate-200">{r.risk}</div>
                        <div className="mt-1 text-[10px] text-slate-500">{r.category}</div>
                      </div>
                      <div className="text-xs text-slate-400">
                        Impact: <span className={r.impact === "High" ? "text-rose-300" : "text-amber-200"}>{r.impact}</span>
                      </div>
                      <div className="text-xs text-slate-400">Likelihood: {r.likelihood}</div>
                      <div className="text-[11px] leading-5 text-slate-500 sm:col-span-4">{r.rationale}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel rounded-2xl p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Target size={16} className="text-blue-200" />
                  Partnership decision framework
                </div>
                <p className="mt-2 text-xs leading-6 text-slate-400">
                  Do not issue a blanket yes/no based on founder reputation. Define the proposed partnership and test the relevant evidence.
                </p>
                <div className="mt-5 space-y-4">
                  {[
                    ["Strategic fit", "Does the product, capability and roadmap match the partner's need?"],
                    ["Financial resilience", "Can the company fund delivery and sustain the relationship?"],
                    ["Execution evidence", "Are milestones, delivery reliability and service levels documented?"],
                    ["Legal & regulatory", "Are licences, liability, export controls and contract terms acceptable?"],
                    ["Commercial terms", "Are pricing, dependencies, exit rights and support obligations clear?"]
                  ].map(([a, b], i) => (
                    <div key={a} className="flex gap-3">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-300/10 text-xs text-blue-200">0{i + 1}</div>
                      <div>
                        <div className="text-xs font-semibold text-slate-200">{a}</div>
                        <div className="mt-1 text-[11px] leading-5 text-slate-500">{b}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-xl border border-amber-300/15 bg-amber-300/[.045] p-4 text-[11px] leading-5 text-amber-100/80">
                  Preliminary view: SpaceX shows substantial scale and execution achievements, alongside material investment, regulatory and technology risks. A real partnership decision requires transaction-specific diligence.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sources" className="scroll-mt-24 px-4 py-8 sm:px-7 lg:px-10">
          <div className="mx-auto max-w-[1500px]">
            <SectionTitle eyebrow="05 / Evidence & methodology" title="Every important number needs a trail." desc="Source links, data definitions and limitations make the dashboard auditable." />
            <div className="panel mt-5 divide-y divide-white/[.06] rounded-2xl">
              {sources.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="flex items-start justify-between gap-4 px-5 py-4 transition hover:bg-white/[.025]">
                  <div>
                    <div className="text-xs font-semibold text-slate-200">{s.name}</div>
                    <div className="mt-1 text-[11px] leading-5 text-slate-500">{s.note}</div>
                  </div>
                  <ExternalLink size={15} className="mt-1 shrink-0 text-slate-500" />
                </a>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[.025] p-5">
              <div className="text-xs font-semibold text-slate-200">Data limitations</div>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-[11px] leading-5 text-slate-500">
                <li>SpaceX is a private company; use filed/prospectus data where available and label earlier estimates clearly.</li>
                <li>Adjusted EBITDA is a non-GAAP measure and is not the same as operating income, net income or cash flow.</li>
                <li>Competitor financial data is not directly comparable across private companies and reporting periods.</li>
                <li>Risk ratings are qualitative hypotheses for diligence, not externally audited ratings.</li>
                <li>Net income should only be displayed when verified against the cited financial statements.</li>
              </ul>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 px-4 py-7 text-center text-[10px] text-slate-600 sm:px-7 lg:px-10">
          FOUNDER INTELLIGENCE • SPACEX • PUBLIC-SOURCE RESEARCH • PREPARED FOR ANALYTICAL DEMONSTRATION
        </footer>
      </div>
    </main>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-300/10 text-blue-200">
        <Rocket size={19} />
      </div>
      <div>
        <div className="text-sm font-semibold tracking-wide text-white">NORTHSTAR</div>
        <div className="text-[9px] uppercase tracking-[.22em] text-slate-500">Intelligence studio</div>
      </div>
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  desc
}: {
  eyebrow: string;
  title: string;
  desc: string;
}) {
  return (
    <div>
      <div className="text-[10px] font-semibold uppercase tracking-[.2em] text-blue-200">{eyebrow}</div>
      <h2 className="mt-2 text-2xl font-semibold tracking-[-.035em] text-white sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-3xl text-xs leading-6 text-slate-500 sm:text-sm">{desc}</p>
    </div>
  );
}

function Kpi({
  icon,
  label,
  value,
  note,
  tone
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note: string;
  tone: string;
}) {
  const colors: Record<string, string> = {
    blue: "text-blue-200 bg-blue-300/10",
    green: "text-emerald-200 bg-emerald-300/10",
    violet: "text-violet-200 bg-violet-300/10",
    amber: "text-amber-200 bg-amber-300/10",
    red: "text-rose-200 bg-rose-300/10"
  };

  return (
    <div className="panel rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">{label}</span>
        <span className={`rounded-lg p-2 ${colors[tone] || colors.blue}`}>{icon}</span>
      </div>
      <div className="mt-4 break-words text-2xl font-semibold tracking-tight text-white">{value}</div>
      <div className="mt-2 text-[10px] leading-5 text-slate-500">{note}</div>
    </div>
  );
}

function Insight({
  icon,
  label,
  title,
  text
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  text: string;
}) {
  return (
    <div className="panel rounded-2xl border border-white/10 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300/25 hover:bg-white/[.045]">
      <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
        <span className="text-blue-200">{icon}</span>
        {label}
      </div>
      <div className="mt-3 text-sm font-semibold text-white">{title}</div>
      <p className="mt-2 text-xs leading-6 text-slate-400">{text}</p>
    </div>
  );
}

function ChartPanel({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="panel rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="text-sm font-semibold text-white">{title}</div>
        <div className="text-[10px] text-slate-500">{subtitle}</div>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}
