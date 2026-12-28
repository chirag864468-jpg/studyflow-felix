import type { LucideIcon } from "lucide-react";

export default function StatusCard({ icon: Icon, label, value, detail }: {
  icon: LucideIcon; label: string; value: string; detail: string;
}) {
  return (
    <article className="status-card">
      <div className="status-icon"><Icon size={19} /></div>
      <div className="status-label">{label}</div>
      <div className="status-value">{value}</div>
      <div className="status-detail">{detail}</div>
    </article>
  );
}
