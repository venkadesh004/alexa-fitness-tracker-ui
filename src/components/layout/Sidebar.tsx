
import { NavLink } from "react-router-dom";
import {
  Activity,
  Dumbbell,
  Footprints,
  LayoutDashboard,
  Scale,
  TrendingUp,
  Settings,
  BookOpen,
  Hand,
} from "lucide-react";

const navigation = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Workouts", href: "/workouts", icon: Dumbbell },
  { label: "Cardio", href: "/cardio", icon: Footprints },
  { label: "Body metrics", href: "/metrics", icon: Scale },
  { label: "Reports", href: "/reports", icon: TrendingUp },
  { label: "Grip", href: "/grip", icon: Hand },
  { label: "Guide", href: "/guide", icon: BookOpen },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Activity size={22} />
        </div>
        <span>ATHENA</span>
      </div>

      <div className="nav-label">WORKSPACE</div>

      <nav>
        {navigation.map(({ label, href, icon: Icon }) => (
          <NavLink
            key={href}
            to={href}
            end={href === "/"}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <a className="nav-item" href="#settings">
          <Settings size={18} />
          Settings
        </a>

        <div className="local-status">
          <span className="status-dot" />
          Local environment
        </div>
      </div>
    </aside>
  );
}
