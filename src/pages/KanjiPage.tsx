import { useState } from "react";
import { kanjiData } from "../data/kanjiData";

function KanjiPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedKanji, setSelectedKanji] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState("All");
  const levels = ["All", "N5", "N4"];

  const filteredKanji = kanjiData.filter((kanji) => {
    const matchesSearch =
      kanji.character.includes(searchTerm) ||
      kanji.meaning.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLevel =
      selectedLevel === "All" || kanji.jlpt === selectedLevel;

    return matchesSearch && matchesLevel;
  });
  const selectedEntry = filteredKanji.find(
    (kanji) => kanji.character === selectedKanji,
  );
  return (
    <div className="kanji-page">
      <div className="page-heading">
        <h2>Kanji</h2>
        <p>Explore Japanese characters, readings, and meanings.</p>
      </div>

      <input
        className="kanji-search"
        type="text"
        placeholder="Search kanji or meaning..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="kanji-levels">
        {levels.map((level) => (
          <button
            key={level}
            className={`kanji-level ${selectedLevel === level ? "active" : ""}`}
            onClick={() => setSelectedLevel(level)}
          >
            {level}
          </button>
        ))}
      </div>
      <p>{filteredKanji.length} kanji available</p>

      {filteredKanji.length > 0 ? (
        <div className="kanji-grid">
          {filteredKanji.map((kanji) => (
            <div
              className={`kanji-card ${selectedKanji === kanji.character ? "selected" : ""}`}
              key={kanji.character}
              onClick={() => setSelectedKanji(kanji.character)}
            >
              <h3>{kanji.character}</h3>
              <p>{kanji.meaning}</p>
              <span>{kanji.jlpt}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="kanji-empty">
          <p>No kanji found. Try another search or JLPT level.</p>
        </div>
      )}

      {selectedEntry && (
        <div className="kanji-details">
          <h2>{selectedEntry.character}</h2>
          <p>{selectedEntry.meaning}</p>
          <p>{selectedEntry.strokes} strokes</p>

          <div className="kanji-readings">
            <p>On'yomi: {selectedEntry.onyomi.join(", ")}</p>
            <p>Kun'yomi: {selectedEntry.kunyomi.join(", ")}</p>
          </div>

          <div className="kanji-examples">
            <h3>Examples</h3>
            {selectedEntry.examples.map((example) => (
              <div key={example.japanese}>
                <strong>{example.japanese}</strong>
                <p>{example.reading}</p>
                <span>{example.meaning}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default KanjiPage;
