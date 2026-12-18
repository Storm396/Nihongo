import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import DashboardPage from "./pages/DashboardPage";
import KanaPage from "./pages/KanaPage";
import VocabularyPage from "./pages/VocabularyPage";
import KanjiPage from "./pages/kanjiPage";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [active, setActive] = useState("Overview");

  return (
    <div className={`app ${theme}`}>
      <Sidebar active={active} setActive={setActive} />

      <main className="main">
        <Topbar active={active} setTheme={setTheme} theme={theme} />

        <div className="content">
          {active === "Kana" ? (
            <KanaPage />
          ) : active === "Vocabulary" ? (
            <VocabularyPage />
          ) : active === "Kanji" ? (
            <KanjiPage />
          ) : active === "Overview" ? (
            <DashboardPage setActive={setActive} />
          ) : (
            <section className="welcome">
              <div>
                <div className="eyebrow">COMING SOON</div>
                <h2>{active}</h2>
                <p>This section is currently being developed.</p>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
