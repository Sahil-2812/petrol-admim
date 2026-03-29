"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type AdminTab =
  | "dashboard"
  | "citizens"
  | "stations"
  | "verification"
  | "quotas"
  | "transactions"
  | "inventory"
  | "integrity"
  | "settings";

type NavItem = {
  id: AdminTab;
  label: string;
  icon: IconName;
};

type IconName =
  | "grid"
  | "citizen"
  | "station"
  | "shield"
  | "quota"
  | "ledger"
  | "inventory"
  | "alert"
  | "settings";

type SummaryCard = {
  label: string;
  value: string;
  helper: string;
  accent: "green" | "gold" | "emerald" | "red";
};

type InventoryCard = {
  title: string;
  reserve: string;
  stations: string;
  transit: string;
};

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "citizens", label: "Citizens", icon: "citizen" },
  { id: "stations", label: "Stations", icon: "station" },
  { id: "verification", label: "Verification", icon: "shield" },
  { id: "quotas", label: "Quota Control", icon: "quota" },
  { id: "transactions", label: "Transactions", icon: "ledger" },
  { id: "inventory", label: "Inventory", icon: "inventory" },
  { id: "integrity", label: "Integrity", icon: "alert" },
  { id: "settings", label: "Settings", icon: "settings" },
];

const dashboardSummary: SummaryCard[] = [
  {
    label: "Total Verified Citizens",
    value: "121,402",
    helper: "Profiles linked with CNIC and vehicle",
    accent: "green",
  },
  {
    label: "Pending Customer Approval",
    value: "204",
    helper: "Manual review and NADRA retry cases",
    accent: "gold",
  },
  {
    label: "Active Pump Stations",
    value: "318",
    helper: "Authenticated and online right now",
    accent: "emerald",
  },
  {
    label: "Redemptions Today",
    value: "14,982",
    helper: "Successful quota transactions today",
    accent: "red",
  },
  {
    label: "Quota Increase Requests",
    value: "130",
    helper: "Medical and emergency uplift requests",
    accent: "gold",
  },
  {
    label: "Completed Verifications",
    value: "9,844",
    helper: "Citizens cleared in the last 24 hours",
    accent: "emerald",
  },
];

const inventoryCards: InventoryCard[] = [
  {
    title: "Motor Spirit (Petrol) Reserve",
    reserve: "18.4M liters",
    stations: "6.8M liters",
    transit: "1.2M liters",
  },
  {
    title: "High-Speed Diesel Allocation",
    reserve: "12.1M liters",
    stations: "4.3M liters",
    transit: "920K liters",
  },
];

const recentActivity = [
  {
    title: "Quota uplift approved for emergency travel",
    meta: "Rawalpindi District Officer | 10 minutes ago",
    badge: "Approved",
  },
  {
    title: "Station device re-authenticated after shift change",
    meta: "PSO Blue Area Branch | 18 minutes ago",
    badge: "Station",
  },
  {
    title: "Duplicate QR attempt blocked by integrity layer",
    meta: "Karachi Central | 24 minutes ago",
    badge: "Alert",
  },
  {
    title: "Vehicle registration synced from Excise batch",
    meta: "Lahore Region | 31 minutes ago",
    badge: "Sync",
  },
];

const citizenRows = [
  ["Ahmed Khan", "42101-*******-7", "LEA-1234", "Verified", "20 / 40 L"],
  ["Sana Tariq", "35202-*******-1", "ICT-9021", "Pending vehicle sync", "32 / 40 L"],
  ["Bilal Mehmood", "61101-*******-5", "KHI-4488", "Review required", "08 / 40 L"],
  ["Hira Saeed", "37405-*******-2", "RWP-7740", "Verified", "27 / 40 L"],
];

const stationRows = [
  ["PSO Blue Area Branch", "Islamabad", "99.2%", "14 pending", "Operational"],
  ["Shell F-7", "Islamabad", "97.8%", "06 pending", "Operational"],
  ["Total Parco Expressway", "Lahore", "88.4%", "Inspection hold", "Attention"],
  ["Attock Gulberg", "Lahore", "96.1%", "11 pending", "Operational"],
];

const verificationCards = [
  {
    title: "NADRA verification backlog",
    detail: "864 identity checks need a controlled retry after upstream response delay.",
    action: "Retry verification batch",
  },
  {
    title: "Vehicle mismatch queue",
    detail: "1,284 citizen records need manual cross-check against Excise data.",
    action: "Open mismatch queue",
  },
  {
    title: "Emergency request review",
    detail: "126 uplift requests are waiting for district approval and supporting documents.",
    action: "Review requests",
  },
];

const transactionRows = [
  ["TXN-20481", "PSO Blue Area", "8.50 L", "Ahmed Khan", "Settled"],
  ["TXN-20479", "Shell F-7", "5.20 L", "Sana Tariq", "Settled"],
  ["TXN-20473", "Total Parco Expressway", "4.00 L", "Bilal Mehmood", "Flagged"],
  ["TXN-20468", "Attock Gulberg", "9.20 L", "Hira Saeed", "Settled"],
];

const integrityFeed = [
  {
    title: "Duplicate QR redemption blocked",
    detail: "A second scan attempt was rejected within 41 seconds of the approved transaction.",
    severity: "High",
  },
  {
    title: "Unusual station dispense pattern",
    detail: "Average uplift is 18% above district norm across the last 12 hours.",
    severity: "Medium",
  },
  {
    title: "Repeated CNIC relink attempts",
    detail: "Seven relink attempts were observed from the same cluster within one hour.",
    severity: "High",
  },
];

const settingsItems = [
  "Multi-factor authentication for all administrators",
  "Role-based access for federal, provincial, and district operators",
  "Citizen notification templates for resets, delays, and approvals",
  "Station compliance rules and audit retention policy",
];

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [clock, setClock] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const updateClock = () => {
      const formatted = formatter.format(new Date());
      setClock(formatted.replace(",", " -"));
    };

    updateClock();
    const interval = window.setInterval(updateClock, 60000);
    return () => window.clearInterval(interval);
  }, []);

  const activeLabel = useMemo(
    () => navItems.find((item) => item.id === activeTab)?.label ?? "Dashboard",
    [activeTab],
  );

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f3f7f2_0%,#ecf4ee_100%)] text-slate-900">
      <aside className="border-b border-[#d8e5d8] bg-white/95 lg:fixed lg:left-0 lg:top-0 lg:h-screen lg:w-[255px] lg:overflow-y-auto lg:border-b-0 lg:border-r">
          <div className="border-b border-[#d8e5d8] px-5 py-5 lg:px-6">
            <div className="flex items-center gap-3">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-[#cfe6d5] bg-[#eff8f0] shadow-sm">
                <Image src="/pm.jpg" alt="Prime Minister portrait" fill className="object-cover" sizes="64px" priority />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#13814a]">
                  Sovereign Fuel
                </p>
                <p className="text-sm text-slate-600">Admin Authority</p>
              </div>
            </div>
            {/* <div className="mt-3 inline-flex rounded-full bg-[#13814a] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(19,129,74,0.24)]">
              Live
            </div> */}
          </div>

          <div className="overflow-x-auto px-3 py-4 lg:px-4 lg:py-5">
            <nav className="flex gap-2 lg:flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition lg:w-full ${
                    activeTab === item.id
                      ? "bg-[linear-gradient(135deg,#13814a_0%,#1b9f5d_100%)] text-white shadow-[0_14px_28px_rgba(19,129,74,0.28)]"
                      : "text-slate-600 hover:bg-[#f3fbf5] hover:text-[#106f41]"
                  }`}
                >
                  <ModuleIcon name={item.icon} className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <main className="flex-1 lg:pl-[255px]">
          <div className="mx-auto w-full max-w-[1600px]">
          <header className="border-b border-[#d8e5d8] bg-white/95 px-5 py-5 lg:px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-lg font-medium text-slate-900">{clock}</p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">{activeLabel}</h1>
              </div>
              <div className="flex items-center gap-4 self-start md:self-auto">
                <div className="rounded-full border border-[#d8e5d8] bg-[#f4faf5] px-4 py-2 text-sm text-[#106f41]">
                  National command view
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#13814a] text-sm font-semibold text-white">
                  A
                </div>
              </div>
            </div>
          </header>

          <div className="px-5 py-5 lg:px-6 lg:py-6">
            {activeTab === "dashboard" ? <DashboardScreen /> : null}
            {activeTab === "citizens" ? <CitizensScreen /> : null}
            {activeTab === "stations" ? <StationsScreen /> : null}
            {activeTab === "verification" ? <VerificationScreen /> : null}
            {activeTab === "quotas" ? <QuotasScreen /> : null}
            {activeTab === "transactions" ? <TransactionsScreen /> : null}
            {activeTab === "inventory" ? <InventoryScreen /> : null}
            {activeTab === "integrity" ? <IntegrityScreen /> : null}
            {activeTab === "settings" ? <SettingsScreen /> : null}
          </div>
        </div>
        </main>
    </div>
  );
}

function DashboardScreen() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.85fr_0.9fr]">
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {dashboardSummary.map((card) => (
            <SummaryTile key={card.label} card={card} />
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <PrimaryButton label="Assign Deliveries" tone="green" />
          <PrimaryButton label="Approve New Customers" tone="gold" />
          <PrimaryButton label="View Inventory" tone="red" />
        </div>

        <SectionCard
          title="Today's Activity"
          actionLabel="view all"
          subtitle="Live operational events from the citizen and pump applications."
        >
          <div className="space-y-3">
            {recentActivity.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-3 rounded-2xl border border-[#d8e5d8] bg-[#fbfefb] p-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf8ef] text-[#13814a]">
                    <ModuleIcon name="ledger" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.meta}</p>
                  </div>
                </div>
                <span className="inline-flex rounded-full bg-[#eef8f0] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#13814a]">
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="space-y-6">
        <SectionCard title="Inventory" actionLabel="view all" subtitle="Fuel reserve visibility across depots, stations, and active tanker movement.">
          <div className="space-y-5">
            {inventoryCards.map((card) => (
              <div key={card.title} className="rounded-3xl border border-[#d8e5d8] bg-white p-5 shadow-sm">
                <h3 className="text-center text-[1.75rem] font-semibold tracking-tight text-slate-950 sm:text-2xl">
                  {card.title}
                </h3>
                <div className="mt-5 rounded-2xl border border-[#d8e5d8] bg-[#f7fbf7] p-4 text-sm text-slate-600">
                  <DataPoint label="National reserve" value={card.reserve} />
                  <DataPoint label="At stations" value={card.stations} />
                  <DataPoint label="In transit" value={card.transit} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Needed For This System" subtitle="Core administration capabilities connected to both the citizen and petrol pump applications.">
          <div className="space-y-3 text-sm text-slate-600">
            <ChecklistItem text="Approve or reject citizen identity and vehicle verification cases" />
            <ChecklistItem text="Monitor station uptime and operator compliance from pump-side devices" />
            <ChecklistItem text="Adjust national quota policy and emergency uplift rules" />
            <ChecklistItem text="Track fuel redemption ledger and suspicious transaction patterns" />
            <ChecklistItem text="Manage depot reserve, station stock, and tanker dispatch visibility" />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function CitizensScreen() {
  return (
    <ScreenFrame
      title="Citizen Accounts"
      subtitle="Manage the people side of the rationing system, from CNIC verification to linked vehicles and weekly quota balance."
    >
      <TwoColumnLayout
        main={
          <DataTable
            columns={["Citizen", "CNIC", "Vehicle", "Status", "Quota"]}
            rows={citizenRows}
          />
        }
        side={
          <InfoPanel
            title="Registry controls"
            items={[
              "Search citizens by CNIC, plate, district, or verification status",
              "Review blocked accounts and identity mismatch flags",
              "Issue temporary support notes for field escalation",
            ]}
          />
        }
      />
    </ScreenFrame>
  );
}

function StationsScreen() {
  return (
    <ScreenFrame
      title="Petrol Pump Network"
      subtitle="Oversee station performance, queue pressure, and device authentication across the dispensing network."
    >
      <TwoColumnLayout
        main={
          <DataTable
            columns={["Station", "City", "Uptime", "Queue", "Status"]}
            rows={stationRows}
          />
        }
        side={
          <InfoPanel
            title="Station actions"
            items={[
              "Suspend compromised operator devices",
              "Push shift re-attestation to pump-side app",
              "Redirect citizens to nearby operational stations",
            ]}
          />
        }
      />
    </ScreenFrame>
  );
}

function VerificationScreen() {
  return (
    <ScreenFrame
      title="Verification Queue"
      subtitle="Coordinate NADRA, Excise, and officer-led checks before citizens become eligible for quota redemption."
    >
      <div className="grid gap-4 xl:grid-cols-3">
        {verificationCards.map((item) => (
          <div key={item.title} className="rounded-3xl border border-[#d8e5d8] bg-white p-5 shadow-sm">
            <p className="text-lg font-semibold text-slate-950">{item.title}</p>
            <p className="mt-3 text-sm leading-6 text-slate-500">{item.detail}</p>
            <button
              type="button"
              className="mt-5 rounded-xl bg-[#13814a] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#106f41]"
            >
              {item.action}
            </button>
          </div>
        ))}
      </div>
    </ScreenFrame>
  );
}

function QuotasScreen() {
  return (
    <ScreenFrame
      title="Quota Control"
      subtitle="Use policy levers to control weekly liters, emergency uplift, and district-level balancing based on supply health."
    >
      <TwoColumnLayout
        main={
          <div className="grid gap-4 md:grid-cols-3">
            <PolicyCard title="Private vehicles" value="40 liters / week" helper="National baseline allocation" />
            <PolicyCard title="Medical uplift" value="+10 liters" helper="Officer-approved exception pool" />
            <PolicyCard title="Stress multiplier" value="0.92 active" helper="Applied in constrained supply regions" />
          </div>
        }
        side={
          <InfoPanel
            title="Quota workflow"
            items={[
              "Publish next reset cycle policy",
              "Authorize district emergency uplift",
              "Review supply-sensitive reductions before release",
            ]}
          />
        }
      />
    </ScreenFrame>
  );
}

function TransactionsScreen() {
  return (
    <ScreenFrame
      title="Transaction Ledger"
      subtitle="Review all fuel redemptions from scanned QR approvals through final settlement and exception handling."
    >
      <TwoColumnLayout
        main={
          <DataTable
            columns={["Transaction", "Station", "Liters", "Citizen", "Status"]}
            rows={transactionRows}
          />
        }
        side={
          <InfoPanel
            title="Ledger capabilities"
            items={[
              "Trace each transaction from scan to dispense",
              "Mark disputes and reversal candidates",
              "Export district statements for audit teams",
            ]}
          />
        }
      />
    </ScreenFrame>
  );
}

function InventoryScreen() {
  return (
    <ScreenFrame
      title="Inventory Management"
      subtitle="Track petrol and diesel reserve, station-held stock, and active tanker movement across the national network."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {inventoryCards.map((card) => (
          <div key={card.title} className="rounded-3xl border border-[#d8e5d8] bg-white p-5 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-950">{card.title}</h3>
            <div className="mt-5 rounded-2xl bg-[#f7fbf7] p-4">
              <DataPoint label="National reserve" value={card.reserve} />
              <DataPoint label="At stations" value={card.stations} />
              <DataPoint label="In transit" value={card.transit} />
            </div>
          </div>
        ))}
      </div>
    </ScreenFrame>
  );
}

function IntegrityScreen() {
  return (
    <ScreenFrame
      title="Integrity Watch"
      subtitle="Watch for fraud, duplicate scans, impossible dispensing, and account manipulation attempts across the system."
    >
      <div className="grid gap-4 xl:grid-cols-3">
        {integrityFeed.map((item) => (
          <div key={item.title} className="rounded-3xl border border-[#ffd9dd] bg-[#fff7f7] p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <p className="text-lg font-semibold text-slate-950">{item.title}</p>
              <span className="rounded-full bg-[#ffe6e8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#d14f61]">
                {item.severity}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-500">{item.detail}</p>
          </div>
        ))}
      </div>
    </ScreenFrame>
  );
}

function SettingsScreen() {
  return (
    <ScreenFrame
      title="System Settings"
      subtitle="Manage permissions, alerts, and governance defaults for all operators using the platform."
    >
      <div className="rounded-3xl border border-[#d8e5d8] bg-white p-5 shadow-sm">
        <div className="space-y-3 text-sm text-slate-600">
          {settingsItems.map((item) => (
            <ChecklistItem key={item} text={item} />
          ))}
        </div>
      </div>
    </ScreenFrame>
  );
}

function ScreenFrame({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">{title}</h2>
        <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-500">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function TwoColumnLayout({
  main,
  side,
}: {
  main: React.ReactNode;
  side: React.ReactNode;
}) {
  return <div className="grid gap-4 xl:grid-cols-[1.7fr_0.8fr]">{main}{side}</div>;
}

function SectionCard({
  title,
  subtitle,
  actionLabel,
  children,
}: {
  title: string;
  subtitle: string;
  actionLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-[#d8e5d8] bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{title}</h2>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
        </div>
        {actionLabel ? (
          <button type="button" className="text-sm font-medium text-[#13814a] underline-offset-4 hover:underline">
            {actionLabel}
          </button>
        ) : null}
      </div>
      {children}
    </section>
  );
}

function SummaryTile({ card }: { card: SummaryCard }) {
  const accentClasses = {
    green: "border-[#cde6d2] text-[#13814a]",
    gold: "border-[#f6d5a8] text-[#c37917]",
    emerald: "border-[#bde7cf] text-[#0f9b5d]",
    red: "border-[#ffc9d0] text-[#e44f5f]",
  };

  return (
    <div className={`rounded-3xl border bg-white p-5 shadow-sm ${accentClasses[card.accent]}`}>
      <p className="text-sm font-medium text-slate-600">{card.label}</p>
      <p className="mt-3 text-4xl font-semibold tracking-tight">{card.value}</p>
      <p className="mt-2 text-sm text-slate-500">{card.helper}</p>
    </div>
  );
}

function PrimaryButton({ label, tone }: { label: string; tone: "green" | "gold" | "red" }) {
  const tones = {
    green: "bg-[#13814a] hover:bg-[#106f41]",
    gold: "bg-[#d48a21] hover:bg-[#bf7a18]",
    red: "bg-[#ef5b62] hover:bg-[#e04d55]",
  };

  return (
    <button type="button" className={`rounded-2xl px-5 py-3 text-sm font-semibold text-white transition ${tones[tone]}`}>
      {label}
    </button>
  );
}

function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#d8e5d8] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-[#f7fbf7]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={`${row[0]}-${rowIndex}`} className="border-t border-slate-100">
                {row.map((cell, cellIndex) => (
                  <td
                    key={`${cell}-${cellIndex}`}
                    className="px-4 py-4 text-sm text-slate-600 first:font-semibold first:text-slate-950"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InfoPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-[#d8e5d8] bg-white p-5 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
      <div className="mt-4 space-y-3 text-sm text-slate-600">
        {items.map((item) => (
          <ChecklistItem key={item} text={item} />
        ))}
      </div>
    </div>
  );
}

function PolicyCard({ title, value, helper }: { title: string; value: string; helper: string }) {
  return (
    <div className="rounded-3xl border border-[#d8e5d8] bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-3 text-2xl font-semibold text-slate-950">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{helper}</p>
    </div>
  );
}

function DataPoint({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 text-sm text-slate-600">
      <span>{label}</span>
      <span className="font-semibold text-slate-950">{value}</span>
    </div>
  );
}

function ChecklistItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-[#f4faf5] px-3 py-3">
      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#13814a]" />
      <span>{text}</span>
    </div>
  );
}

function ShieldMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3.25 18.75 6v5.2c0 4.16-2.67 8.01-6.75 9.55-4.08-1.54-6.75-5.39-6.75-9.55V6L12 3.25Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m9.15 12.15 1.85 1.85 3.85-4.1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ModuleIcon({ name, className }: { name: IconName; className?: string }) {
  const commonProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    className,
    "aria-hidden": true,
  } as const;

  switch (name) {
    case "grid":
      return (
        <svg {...commonProps}>
          <rect x="4" y="4" width="6" height="6" rx="1.4" stroke="currentColor" strokeWidth="1.8" />
          <rect x="14" y="4" width="6" height="6" rx="1.4" stroke="currentColor" strokeWidth="1.8" />
          <rect x="4" y="14" width="6" height="6" rx="1.4" stroke="currentColor" strokeWidth="1.8" />
          <rect x="14" y="14" width="6" height="6" rx="1.4" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "citizen":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5.5 19c1.55-3.2 4.02-4.8 6.5-4.8s4.95 1.6 6.5 4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "station":
      return (
        <svg {...commonProps}>
          <path d="M8 4.5h6a2 2 0 0 1 2 2v13H8v-15Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 8h8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 10.5h1.8a1.7 1.7 0 0 1 1.7 1.7v2.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10.5 15.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "shield":
      return <ShieldMark className={className} />;
    case "quota":
      return (
        <svg {...commonProps}>
          <path d="M12 4v16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M7 8.5C7 6.84 8.57 5.5 10.5 5.5h2c1.93 0 3.5 1.34 3.5 3 0 1.8-1.42 2.65-3.33 3.18l-1.34.36C9.42 12.57 8 13.42 8 15.2c0 1.82 1.57 3.3 3.5 3.3h2c1.93 0 3.5-1.48 3.5-3.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "ledger":
      return (
        <svg {...commonProps}>
          <rect x="5" y="4" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "inventory":
      return (
        <svg {...commonProps}>
          <path d="M4.75 8.25 12 4l7.25 4.25V16L12 20l-7.25-4V8.25Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 12 19.25 8.25M12 12 4.75 8.25M12 12v8" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "alert":
      return (
        <svg {...commonProps}>
          <path d="M12 4.5c3.88 0 7 3.12 7 7v4l1.25 1.25V18H3.75v-1.25L5 15.5v-4c0-3.88 3.12-7 7-7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9.5 20a2.5 2.5 0 0 0 5 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "settings":
      return (
        <svg {...commonProps}>
          <path d="M12 8.5A3.5 3.5 0 1 1 8.5 12 3.5 3.5 0 0 1 12 8.5Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M19 12a7.23 7.23 0 0 0-.1-1.12l2-1.56-2-3.46-2.44.84a7.53 7.53 0 0 0-1.94-1.12L14.1 3h-4.2l-.42 2.58c-.68.24-1.33.61-1.93 1.09l-2.46-.81-2 3.46 2.01 1.58A7.8 7.8 0 0 0 5 12c0 .38.03.75.1 1.12l-2 1.56 2 3.46 2.44-.84c.6.49 1.25.87 1.94 1.12L9.9 21h4.2l.42-2.58c.69-.24 1.34-.62 1.94-1.11l2.44.83 2-3.46-2-1.56c.06-.37.1-.74.1-1.12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
  }
}





