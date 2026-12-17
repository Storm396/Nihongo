import { useState } from "react";
import { vocabularyData } from "../data/vocabularyData";

function VocabularyPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedEntry, setSelectedEntry] = useState<
    (typeof vocabularyData)[number] | null
  >(null);
  const categories = [
    "All",
    ...new Set(vocabularyData.map((entry) => entry.category)),
  ];
  const filteredVocabulary = vocabularyData.filter((entry) => {
    const matchesSearch =
      entry.japanese.includes(searchTerm) ||
      entry.romaji.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.meaning.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || entry.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });
  return (
    <div className="vocabulary-page">
      <div className="page-heading">
        <h2>Vocabulary</h2>
        <p>Build your Japanese vocabulary.</p>
      </div>

      <input
        className="vocabulary-search"
        type="text"
        placeholder="Search Japanese, romaji, or meaning..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />

      <div className="vocabulary-categories">
        {categories.map((category) => (
          <button
            key={category}
            className={`vocabulary-category ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="vocabulary-table-container">
        <table className="vocabulary-table">
          <thead>
            <tr>
              <th>Japanese</th>
              <th>Romaji</th>
              <th>Meaning</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {filteredVocabulary.map((entry) => (
              <tr
                key={entry.japanese}
                className={
                  selectedEntry?.japanese === entry.japanese ? "selected" : ""
                }
                onClick={() => setSelectedEntry(entry)}
              >
                <td>{entry.japanese}</td>
                <td>{entry.romaji}</td>
                <td>{entry.meaning}</td>
                <td>{entry.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredVocabulary.length === 0 && (
        <p className="vocabulary-empty">
          No vocabulary found. Try another search.
        </p>
      )}
      {selectedEntry && (
        <div className="vocabulary-details">
          <h2>{selectedEntry.japanese}</h2>
          <p>Reading: {selectedEntry.reading}</p>
          <p>Romaji: {selectedEntry.romaji}</p>
          <p>Meaning: {selectedEntry.meaning}</p>

          <h3>Example</h3>
          <p>{selectedEntry.example}</p>
          <p>{selectedEntry.exampleMeaning}</p>
        </div>
      )}
    </div>
  );
}

export default VocabularyPage;
