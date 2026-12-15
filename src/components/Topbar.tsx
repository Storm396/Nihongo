import type { Dispatch, SetStateAction } from "react";

type TopbarProps = {
  active: string;
  theme: "light" | "dark";
  setTheme: Dispatch<SetStateAction<"light" | "dark">>;
};

export default function Topbar({ active, setTheme, theme }: TopbarProps) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        LEARNING SPACE <span>/</span> {active.toUpperCase()}
      </div>
      <div className="top-actions">
        <span className="date-label">MONDAY · YOUR LEARNING JOURNEY</span>
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          aria-label="Toggle appearance"
          title="Toggle appearance"
        >
          {theme === "light" ? "☾" : "☀"}
        </button>
      </div>
    </header>
  );
}
