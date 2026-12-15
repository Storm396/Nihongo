
import { useState } from 'react'
import './App.css'

const navigation = [
  { icon: '⌂', label: 'Overview' },
  { icon: 'あ', label: 'Kana' },
  { icon: '文', label: 'Vocabulary' },
  { icon: '漢', label: 'Kanji' },
  { icon: '▤', label: 'Grammar' },
  { icon: '✧', label: 'Flashcards' },
]

const kanaData = {
  Hiragana: [
    ['あ', 'い', 'う', 'え', 'お'],
    ['か', 'き', 'く', 'け', 'こ'],
    ['さ', 'し', 'す', 'せ', 'そ'],
    ['た', 'ち', 'つ', 'て', 'と'],
    ['な', 'に', 'ぬ', 'ね', 'の'],
    ['は', 'ひ', 'ふ', 'へ', 'ほ'],
    ['ま', 'み', 'む', 'め', 'も'],
    ['や', '', 'ゆ', '', 'よ'],
    ['ら', 'り', 'る', 'れ', 'ろ'],
    ['わ', '', '', '', 'を'],
    ['', '', 'ん', '', ''],
  ],
  Katakana: [
    ['ア', 'イ', 'ウ', 'エ', 'オ'],
    ['カ', 'キ', 'ク', 'ケ', 'コ'],
    ['サ', 'シ', 'ス', 'セ', 'ソ'],
    ['タ', 'チ', 'ツ', 'テ', 'ト'],
    ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'],
    ['ハ', 'ヒ', 'フ', 'ヘ', 'ホ'],
    ['マ', 'ミ', 'ム', 'メ', 'モ'],
    ['ヤ', '', 'ユ', '', 'ヨ'],
    ['ラ', 'リ', 'ル', 'レ', 'ロ'],
    ['ワ', '', '', '', 'ヲ'],
    ['', '', 'ン', '', ''],
  ],
}

const romajiData = [
  ['a', 'i', 'u', 'e', 'o'],
  ['ka', 'ki', 'ku', 'ke', 'ko'],
  ['sa', 'shi', 'su', 'se', 'so'],
  ['ta', 'chi', 'tsu', 'te', 'to'],
  ['na', 'ni', 'nu', 'ne', 'no'],
  ['ha', 'hi', 'fu', 'he', 'ho'],
  ['ma', 'mi', 'mu', 'me', 'mo'],
  ['ya', '', 'yu', '', 'yo'],
  ['ra', 'ri', 'ru', 're', 'ro'],
  ['wa', '', '', '', 'wo'],
  ['', '', 'n', '', ''],
]

function KanaPage() {
  const [selectedScript, setSelectedScript] = useState<'Hiragana' | 'Katakana' | null>(null)
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null)
  const selectedRowIndex =
  selectedScript && selectedCharacter
    ? kanaData[selectedScript].findIndex(row => row.includes(selectedCharacter))
    : -1

const selectedColumnIndex =
  selectedRowIndex !== -1 && selectedScript && selectedCharacter
    ? kanaData[selectedScript][selectedRowIndex].indexOf(selectedCharacter)
    : -1

const selectedRomaji =
  selectedRowIndex !== -1 && selectedColumnIndex !== -1
    ? romajiData[selectedRowIndex][selectedColumnIndex]
    : ''
  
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

        <div className="kana-chart">
  {kanaData[selectedScript].map((row, rowIndex) => (
    <div className="kana-row" key={rowIndex}>
      {row.map((character, characterIndex) => (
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
        )
      ))}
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
    )
  }

  return (
    <section className="kana-page">
      <div className="page-heading">
        <p className="eyebrow">JAPANESE FOUNDATIONS</p>
        <h2>Kana</h2>
        <p>Learn, practice, and master the Japanese writing systems.</p>
      </div>

      <div className="kana-options">
        <button
          className="kana-card"
          onClick={() => setSelectedScript('Hiragana')}
        >
          <span className="kana-symbol">あ</span>
          <span className="eyebrow">HIRAGANA</span>
          <h3>ひらがな</h3>
          <p>Learn the basic characters used throughout Japanese.</p>
          <span className="kana-count">46 BASIC CHARACTERS ↗</span>
        </button>

        <button
          className="kana-card"
          onClick={() => setSelectedScript('Katakana')}
        >
          <span className="kana-symbol">ア</span>
          <span className="eyebrow">KATAKANA</span>
          <h3>カタカナ</h3>
          <p>Learn the characters commonly used for foreign words.</p>
          <span className="kana-count">46 BASIC CHARACTERS ↗</span>
        </button>
      </div>
    </section>
  )
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [active, setActive] = useState('Overview')

  return (
    <div className={`app ${theme}`}>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-symbol">日</span>
          <div>
            <h1>nihongo<span>.</span></h1>
            <small>JAPANESE LEARNING</small>
          </div>
        </div>

        <div className="side-label">LEARNING SPACE</div>

        <nav>
          {navigation.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${active === item.label ? 'active' : ''}`}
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
          <button className="nav-item" onClick={() => setActive('Settings')}>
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

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            LEARNING SPACE <span>/</span> {active.toUpperCase()}
          </div>
          <div className="top-actions">
            <span className="date-label">MONDAY · YOUR LEARNING JOURNEY</span>
            <button
              className="theme-toggle"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label="Toggle appearance"
              title="Toggle appearance"
            >
              {theme === 'light' ? '☾' : '☀'}
            </button>
          </div>
        </header>

        <div className="content">
          {active === 'Kana' ? (
  <KanaPage />
  ) : active === 'Overview' ? (
  <>
          <section className="welcome">
            <div>
              <div className="eyebrow"><span /> YOUR PERSONAL LEARNING SPACE</div>
              <h2>おかえりなさい。</h2>
              <p>Welcome back. Every small step brings you closer to fluency.</p>
            </div>
            <div className="welcome-kanji" aria-hidden="true">日本語</div>
          </section>

          <section className="stats">
            <div className="stat-card">
              <span className="stat-label">CURRENT STREAK</span>
              <div className="stat-value">0 <span>days</span></div>
              <small>Start your first learning streak</small>
            </div>
            <div className="stat-card">
              <span className="stat-label">WORDS LEARNED</span>
              <div className="stat-value">0</div>
              <small>Your vocabulary will grow here</small>
            </div>
            <div className="stat-card">
              <span className="stat-label">TOTAL STUDY TIME</span>
              <div className="stat-value">0 <span>hrs</span></div>
              <small>Your learning time starts now</small>
            </div>
          </section>

          <section className="dashboard-grid">
            <div className="panel daily-panel">
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">YOUR ROUTINE</span>
                  <h3>Daily learning</h3>
                </div>
                <span className="today-tag">TODAY</span>
              </div>

              <p className="panel-description">
                Build a consistent habit, one lesson at a time.
              </p>

              <div className="progress-row">
                <span>Daily goal</span>
                <strong>0 / 20 min</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" />
              </div>

              <div className="daily-tasks">
                <div><span className="task-symbol">あ</span><span>Practice kana</span><small>5 min</small></div>
                <div><span className="task-symbol">文</span><span>Learn vocabulary</span><small>10 min</small></div>
                <div><span className="task-symbol">漢</span><span>Review kanji</span><small>5 min</small></div>
              </div>

              <button className="primary-button" onClick={() => setActive('Kana')}>
                Start learning <span>↗</span>
              </button>
            </div>

            <div className="panel quote-panel">
              <span className="eyebrow">A LITTLE INSPIRATION</span>
              <div className="quote-kanji">継続</div>
              <h3>Consistency<br />over perfection.</h3>
              <p>Small efforts, repeated every day, create remarkable progress.</p>
              <div className="quote-footer">YOUR JOURNEY · YOUR PACE</div>
            </div>
          </section>

          <section className="lessons-section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">EXPLORE & DISCOVER</span>
                <h3>Your learning path</h3>
              </div>
              <span className="section-note">CHOOSE WHERE TO BEGIN ↘</span>
            </div>

            <div className="learning-cards">
              <button className="learning-card" onClick={() => setActive('Kana')}>
                <span className="lesson-character">あ</span>
                <span className="lesson-level">01 · FOUNDATIONS</span>
                <strong>Kana</strong>
                <small>Master Hiragana and Katakana.</small>
                <span className="card-arrow">↗</span>
              </button>

              <button className="learning-card" onClick={() => setActive('Vocabulary')}>
                <span className="lesson-character">言</span>
                <span className="lesson-level">02 · WORDS</span>
                <strong>Vocabulary</strong>
                <small>Build your everyday Japanese.</small>
                <span className="card-arrow">↗</span>
              </button>

              <button className="learning-card" onClick={() => setActive('Kanji')}>
                <span className="lesson-character">漢</span>
                <span className="lesson-level">03 · CHARACTERS</span>
                <strong>Kanji</strong>
                <small>Discover meanings and readings.</small>
                <span className="card-arrow">↗</span>
              </button>

              <button className="learning-card" onClick={() => setActive('Grammar')}>
                <span className="lesson-character">文</span>
                <span className="lesson-level">04 · STRUCTURE</span>
                <strong>Grammar</strong>
                <small>Understand how Japanese works.</small>
                <span className="card-arrow">↗</span>
              </button>
            </div>
          </section>

          <footer className="footer">
            <span>日本語 · NIHONGO</span>
            <span>LEARN AT YOUR OWN PACE.</span>
          </footer>
            </>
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
  )
}

export default App
