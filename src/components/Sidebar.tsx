import type { Dispatch, SetStateAction } from "react";
import { navigation } from "../data/navigation";

type SidebarProps = {
  active: string;
  setActive: Dispatch<SetStateAction<string>>;
};

export default function Sidebar({ active, setActive }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-symbol">日</span>
        <div>
          <h1>
            nihongo<span>.</span>
          </h1>
          <small>JAPANESE LEARNING</small>
        </div>
      </div>

      <div className="side-label">LEARNING SPACE</div>

      <nav>
        {navigation.map((item) => (
          <button
            key={item.label}
            className={`nav-item ${active === item.label ? "active" : ""}`}
            onClick={() => setActive(item.label)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
            {active === item.label && <span className="active-dot" />}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="side-label">YOUR JOURNEY</div>
        <div className="journey-card">
          <span className="journey-icon">日</span>
          <p>Every day is a new beginning.</p>
          <small>日本語を学ぼう</small>
        </div>
        <button className="nav-item" onClick={() => setActive("Settings")}>
          <span className="nav-icon">⚙</span>
          Settings
        </button>
      </div>

      <div className="profile">
        <div className="avatar">S</div>
        <div>
          <strong>Student</strong>
          <small>Japanese learner</small>
        </div>
        <span className="profile-more">···</span>
      </div>
    </aside>
  );
}
