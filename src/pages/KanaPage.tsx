import { useState } from "react";
import { combinedKanaData, combinedRomajiData } from "../data/combinedKanaData";
import { dakutenData, dakutenRomajiData } from "../data/dakutenData";
import { kanaData, romajiData } from "../data/kanaData";

export default function KanaPage() {
  const [selectedScript, setSelectedScript] = useState<
    "Hiragana" | "Katakana" | null
  >(null);
  const [selectedCategory, setSelectedCategory] = useState<
    "Basic" | "Dakuten" | "Combined"
  >("Basic");
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(
    null,
  );

  const currentKanaData =
    selectedCategory === "Basic"
      ? kanaData
      : selectedCategory === "Dakuten"
        ? dakutenData
        : combinedKanaData;

  const currentRomajiData =
    selectedCategory === "Basic"
      ? romajiData
      : selectedCategory === "Dakuten"
        ? dakutenRomajiData
        : combinedRomajiData;

  const selectedRowIndex =
    selectedScript && selectedCharacter
      ? currentKanaData[selectedScript].findIndex((row) =>
          row.includes(selectedCharacter),
        )
      : -1;

  const selectedColumnIndex =
    selectedRowIndex !== -1 && selectedScript && selectedCharacter
      ? currentKanaData[selectedScript][selectedRowIndex].indexOf(
          selectedCharacter,
        )
      : -1;

  const selectedRomaji =
    selectedRowIndex !== -1 && selectedColumnIndex !== -1
      ? currentRomajiData[selectedRowIndex][selectedColumnIndex]
      : "";

  if (selectedScript) {
    return (
      <section className="kana-page">
        <div className="page-heading">
          <button
            className="back-button"
            onClick={() => setSelectedScript(null)}
          >
            ← Back to Kana
          </button>

          <p className="eyebrow">JAPANESE FOUNDATIONS</p>
          <h2>{selectedScript}</h2>
          <p>
            Explore the {selectedScript} characters and their pronunciations.
          </p>
        </div>

        <div
          className={`kana-chart ${selectedCategory === "Combined" ? "combined" : ""}`}
        >
          {currentKanaData[selectedScript].map((row, rowIndex) => (
            <div className="kana-row" key={rowIndex}>
              {row.map((character, characterIndex) =>
                character ? (
                  <button
                    className="kana-character"
                    key={characterIndex}
                    onClick={() => setSelectedCharacter(character)}
                  >
                    {character}
                  </button>
                ) : (
                  <div className="kana-character empty" key={characterIndex} />
                ),
              )}
            </div>
          ))}
        </div>
        {selectedCharacter && (
          <div className="kana-detail">
            <span className="kana-detail-symbol">{selectedCharacter}</span>
            <div>
              <p className="eyebrow">PRONUNCIATION</p>
              <h3>{selectedRomaji}</h3>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="kana-page">
      <div className="page-heading">
        <p className="eyebrow">JAPANESE FOUNDATIONS</p>
        <h2>Kana</h2>
        <p>Learn, practice, and master the Japanese writing systems.</p>
      </div>

      <div className="kana-categories">
        {(["Basic", "Dakuten", "Combined"] as const).map((category) => (
          <button
            key={category}
            className={`kana-category ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => {
              setSelectedCategory(category);
              setSelectedCharacter(null);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="kana-options">
        <button
          className="kana-card"
          onClick={() => setSelectedScript("Hiragana")}
        >
          <span className="kana-symbol">あ</span>
          <span className="eyebrow">HIRAGANA</span>
          <h3>ひらがな</h3>
          <p>Learn the basic characters used throughout Japanese.</p>
          <span className="kana-count">46 BASIC CHARACTERS ↗</span>
        </button>

        <button
          className="kana-card"
          onClick={() => setSelectedScript("Katakana")}
        >
          <span className="kana-symbol">ア</span>
          <span className="eyebrow">KATAKANA</span>
          <h3>カタカナ</h3>
          <p>Learn the characters commonly used for foreign words.</p>
          <span className="kana-count">46 BASIC CHARACTERS ↗</span>
        </button>
      </div>
    </section>
  );
}
