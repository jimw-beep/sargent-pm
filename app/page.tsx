const agents = [
  { name: "GCE", status: "live", desc: "VM Host", icon: "01" },
  { name: "GitHub", status: "live", desc: "Code & CI/CD", icon: "02" },
  { name: "Supabase", status: "live", desc: "Database", icon: "03" },
  { name: "Vercel", status: "live", desc: "Frontend", icon: "04" },
  { name: "Gmail", status: "live", desc: "Email", icon: "05" },
  { name: "Dropbox", status: "live", desc: "File Sync", icon: "07" },
  { name: "Smartsheet", status: "live", desc: "Schedules", icon: "08" },
  { name: "Replicate", status: "live", desc: "OCR / ML", icon: "12" },
  { name: "Outlook", status: "pending", desc: "Owner Comms", icon: "06" },
  { name: "QuickBooks", status: "pending", desc: "Cost Tracking", icon: "11" },
];

const workflows = [
  { name: "RFIs", path: "/rfis", count: "—", color: "bg-amber-500" },
  { name: "Submittals", path: "/submittals", count: "—", color: "bg-blue-500" },
  { name: "Change Orders", path: "/change-orders", count: "—", color: "bg-emerald-500" },
  { name: "Billings", path: "/billings", count: "—", color: "bg-purple-500" },
  { name: "Punchlist", path: "/punchlist", count: "—", color: "bg-red-500" },
  { name: "Purchasing", path: "/purchasing", count: "—", color: "bg-cyan-500" },
];

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-zinc-400">Sargent Construction — Glazing PM Assistant</p>
      </div>

      {/* Workflow Cards */}
      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-4 text-zinc-300">PM Workflows</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {workflows.map((w) => (
            <a
              key={w.name}
              href={w.path}
              className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-600 transition group"
            >
              <div className={`w-3 h-3 rounded-full ${w.color} mb-3`} />
              <div className="font-medium group-hover:text-white transition">{w.name}</div>
              <div className="text-2xl font-bold mt-1 text-zinc-500">{w.count}</div>
            </a>
          ))}
        </div>
      </section>

      {/* Agent Status */}
      <section>
        <h2 className="text-lg font-semibold mb-4 text-zinc-300">Agent Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {agents.map((a) => (
            <div
              key={a.name}
              className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 flex items-start gap-3"
            >
              <div className="text-xs font-mono text-zinc-600 mt-0.5">{a.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{a.name}</span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      a.status === "live" ? "bg-emerald-500" : "bg-zinc-600"
                    }`}
                  />
                </div>
                <div className="text-xs text-zinc-500 mt-0.5">{a.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Active Projects */}
      <section className="mt-12">
        <h2 className="text-lg font-semibold mb-4 text-zinc-300">Active Projects</h2>
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400 text-left">
                <th className="px-4 py-3 font-medium">Project #</th>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">GC</th>
                <th className="px-4 py-3 font-medium">Contract Value</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-800/50 hover:bg-zinc-800/30">
                <td className="px-4 py-3 font-mono text-zinc-400">26-0072</td>
                <td className="px-4 py-3">Woodin Creek Village</td>
                <td className="px-4 py-3 text-zinc-400">Compass</td>
                <td className="px-4 py-3">$892,000</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 rounded text-xs">
                    Sell Back
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
