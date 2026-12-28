import { Activity, Bot, CalendarDays, Folder, LayoutDashboard, Settings, ShieldCheck, Sparkles } from "lucide-react";

const items = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Bot, label: "Assistant" },
  { icon: Folder, label: "Workspace" },
  { icon: CalendarDays, label: "Tasks" },
  { icon: Activity, label: "Activity" },
  { icon: ShieldCheck, label: "Permissions" },
  { icon: Settings, label: "Settings" }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Sparkles size={20} /></div>
        <div><strong>FELIX</strong><span>PERSONAL INTELLIGENCE</span></div>
      </div>
      <div className="nav-caption">WORKSPACE</div>
      <nav>
        {items.map(({ icon: Icon, label, active }) => (
          <button className={`nav-item ${active ? "active" : ""}`} key={label} type="button">
            <Icon size={17} /><span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="online-dot" />
        <div><b>Core systems</b><span>Foundation ready</span></div>
      </div>
    </aside>
  );
}
