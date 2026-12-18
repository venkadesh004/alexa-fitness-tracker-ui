
import type { LucideIcon } from "lucide-react";

interface Props {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
}

export default function StatCard({
  label,
  value,
  detail,
  icon: Icon,
}: Props) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <Icon size={19} />
      </div>

      <div className="stat-value">{value}</div>
      <div className="stat-detail">{detail}</div>
    </article>
  );
}
